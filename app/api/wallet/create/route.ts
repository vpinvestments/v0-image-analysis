import { type NextRequest, NextResponse } from "next/server"
import { walletStorage, generateWalletAddress } from "@/lib/wallet-storage"

export async function POST(request: NextRequest) {
  try {
    console.log("Wallet creation request received")
    const body = await request.json()
    console.log("Request body:", body)

    const { userId, name, type, network = "mainnet", owners, threshold } = body

    if (!userId || !name || !type) {
      console.log("Missing required fields:", { userId, name, type })
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    let walletData

    if (type === "single") {
      console.log("Creating single signature wallet")
      // Create single-signature wallet
      const { address } = generateWalletAddress()
      console.log("Generated address:", address)

      walletData = {
        userId,
        name,
        address,
        type: "single" as const,
        network,
        balance: {
          eth: "0",
          usd: "0",
        },
      }
      console.log("Wallet data prepared:", walletData)
    } else if (type === "multisig") {
      console.log("Creating multisig wallet")
      // Create multisig wallet using Safe
      if (!owners || !threshold || owners.length < threshold) {
        return NextResponse.json({ error: "Invalid multisig configuration" }, { status: 400 })
      }

      // For now, generate a mock Safe address since Safe API might not be available
      const { address } = generateWalletAddress()

      walletData = {
        userId,
        name,
        address,
        type: "multisig" as const,
        network,
        balance: {
          eth: "0",
          usd: "0",
        },
        owners,
        threshold,
        safeAddress: address,
        safeVersion: "1.3.0",
      }
    } else {
      return NextResponse.json({ error: "Invalid wallet type" }, { status: 400 })
    }

    console.log("Creating wallet with storage...")
    const wallet = walletStorage.createWallet(walletData)
    console.log("Wallet created successfully:", wallet)

    return NextResponse.json({
      success: true,
      wallet,
    })
  } catch (error) {
    console.error("Wallet creation error:", error)
    return NextResponse.json(
      {
        error: "Failed to create wallet",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
