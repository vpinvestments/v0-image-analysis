import { type NextRequest, NextResponse } from "next/server"
import { walletStorage } from "@/lib/wallet-storage"
import { SafeAPI } from "@/lib/safe-api"

export async function GET(request: NextRequest, { params }: { params: { walletId: string } }) {
  try {
    const wallet = walletStorage.getWalletById(params.walletId)

    if (!wallet) {
      return NextResponse.json({ error: "Wallet not found" }, { status: 404 })
    }

    // Update balance if it's a multisig wallet
    if (wallet.type === "multisig" && wallet.safeAddress) {
      try {
        const safeAPI = new SafeAPI(wallet.network)
        const balances = await safeAPI.getSafeBalance(wallet.safeAddress)

        // Update wallet balance
        const ethBalance = balances.find((b: any) => b.tokenAddress === null)
        if (ethBalance) {
          const updatedWallet = walletStorage.updateWallet(wallet.id, {
            balance: {
              eth: (Number.parseFloat(ethBalance.balance) / 1e18).toFixed(6),
              usd: ((Number.parseFloat(ethBalance.balance) / 1e18) * 2000).toFixed(2), // Mock ETH price
            },
          })
          return NextResponse.json({ wallet: updatedWallet })
        }
      } catch (error) {
        console.error("Failed to update balance:", error)
      }
    }

    return NextResponse.json({ wallet })
  } catch (error) {
    console.error("Get wallet error:", error)
    return NextResponse.json({ error: "Failed to get wallet" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { walletId: string } }) {
  try {
    const success = walletStorage.deleteWallet(params.walletId)

    if (!success) {
      return NextResponse.json({ error: "Wallet not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete wallet error:", error)
    return NextResponse.json({ error: "Failed to delete wallet" }, { status: 500 })
  }
}
