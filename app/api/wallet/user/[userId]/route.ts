import { type NextRequest, NextResponse } from "next/server"
import { walletStorage } from "@/lib/wallet-storage"

export async function GET(request: NextRequest, { params }: { params: { userId: string } }) {
  try {
    const wallets = walletStorage.getWalletsByUserId(params.userId)

    return NextResponse.json({ wallets })
  } catch (error) {
    console.error("Get user wallets error:", error)
    return NextResponse.json({ error: "Failed to get wallets" }, { status: 500 })
  }
}
