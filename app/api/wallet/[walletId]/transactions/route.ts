import { type NextRequest, NextResponse } from "next/server"
import { walletStorage } from "@/lib/wallet-storage"
import { SafeAPI } from "@/lib/safe-api"

export async function GET(request: NextRequest, { params }: { params: { walletId: string } }) {
  try {
    const wallet = walletStorage.getWalletById(params.walletId)

    if (!wallet) {
      return NextResponse.json({ error: "Wallet not found" }, { status: 404 })
    }

    let transactions = walletStorage.getTransactionsByWalletId(params.walletId)

    // If it's a multisig wallet, fetch from Safe API
    if (wallet.type === "multisig" && wallet.safeAddress) {
      try {
        const safeAPI = new SafeAPI(wallet.network)
        const safeTransactions = await safeAPI.getSafeTransactions(wallet.safeAddress)

        // Convert Safe transactions to our format
        const convertedTransactions = safeTransactions.map((tx) => ({
          id: tx.safeTxHash,
          walletId: params.walletId,
          hash: tx.transactionHash || tx.safeTxHash,
          from: tx.safe,
          to: tx.to,
          value: tx.value,
          status: tx.isExecuted ? "confirmed" : ("pending" as const),
          timestamp: tx.submissionDate,
          type: "multisig" as const,
          confirmations: tx.confirmations.length,
          requiredConfirmations: tx.confirmationsRequired,
        }))

        transactions = [...transactions, ...convertedTransactions]
      } catch (error) {
        console.error("Failed to fetch Safe transactions:", error)
      }
    }

    return NextResponse.json({ transactions })
  } catch (error) {
    console.error("Get transactions error:", error)
    return NextResponse.json({ error: "Failed to get transactions" }, { status: 500 })
  }
}

export async function POST(request: NextRequest, { params }: { params: { walletId: string } }) {
  try {
    const body = await request.json()
    const { to, value, data = "0x" } = body

    const wallet = walletStorage.getWalletById(params.walletId)

    if (!wallet) {
      return NextResponse.json({ error: "Wallet not found" }, { status: 404 })
    }

    let transactionHash: string

    if (wallet.type === "multisig" && wallet.safeAddress) {
      // Create multisig transaction
      const safeAPI = new SafeAPI(wallet.network)
      transactionHash = await safeAPI.proposeTransaction(wallet.safeAddress, to, value, data)
    } else {
      // Mock single wallet transaction
      transactionHash = `0x${Math.random().toString(16).substr(2, 64)}`
    }

    const transaction = walletStorage.addTransaction({
      walletId: params.walletId,
      hash: transactionHash,
      from: wallet.address,
      to,
      value,
      status: wallet.type === "multisig" ? "pending" : "confirmed",
      timestamp: new Date().toISOString(),
      type: wallet.type === "multisig" ? "multisig" : "send",
      confirmations: wallet.type === "multisig" ? 0 : 1,
      requiredConfirmations: wallet.threshold || 1,
    })

    return NextResponse.json({
      success: true,
      transaction,
    })
  } catch (error) {
    console.error("Create transaction error:", error)
    return NextResponse.json({ error: "Failed to create transaction" }, { status: 500 })
  }
}
