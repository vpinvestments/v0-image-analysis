import { type NextRequest, NextResponse } from "next/server"
import { walletStorage, generateWalletAddress } from "@/lib/wallet-storage"
import { SafeSDK, type SafeConfig } from "@/lib/safe-sdk"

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
        deploymentStatus: "deployed" as const,
      }
    } else if (type === "multisig") {
      console.log("Creating multisig wallet with Safe")

      if (!owners || !threshold || owners.length < threshold) {
        return NextResponse.json({ error: "Invalid multisig configuration" }, { status: 400 })
      }

      try {
        // Initialize Safe SDK
        const chainId = network === "mainnet" ? 1 : network === "goerli" ? 5 : network === "polygon" ? 137 : 1
        const safeSDK = new SafeSDK(chainId)

        const safeConfig: SafeConfig = {
          owners,
          threshold,
        }

        // Predict Safe address
        const predictedAddress = await safeSDK.predictSafeAddress(safeConfig)
        console.log("Predicted Safe address:", predictedAddress)

        walletData = {
          userId,
          name,
          address: predictedAddress,
          type: "multisig" as const,
          network,
          balance: {
            eth: "0",
            usd: "0",
          },
          owners,
          threshold,
          safeAddress: predictedAddress,
          safeVersion: "1.3.0",
          deploymentStatus: "pending" as const,
        }

        // Simulate deployment process
        setTimeout(async () => {
          try {
            const deployedAddress = await safeSDK.deploySafe(safeConfig)
            const wallet = walletStorage.getWalletById(walletData.id)
            if (wallet) {
              walletStorage.updateWallet(wallet.id, {
                deploymentStatus: "deployed",
                safeAddress: deployedAddress,
              })
              console.log("Safe deployed successfully:", deployedAddress)
            }
          } catch (error) {
            console.error("Safe deployment failed:", error)
            const wallet = walletStorage.getWalletById(walletData.id)
            if (wallet) {
              walletStorage.updateWallet(wallet.id, {
                deploymentStatus: "failed",
              })
            }
          }
        }, 3000)
      } catch (error) {
        console.error("Error setting up Safe:", error)
        return NextResponse.json({ error: "Failed to setup Safe wallet" }, { status: 500 })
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
