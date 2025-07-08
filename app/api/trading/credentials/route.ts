import { type NextRequest, NextResponse } from "next/server"
import { tradingAPIStorage } from "@/lib/trading-api-storage"
import { getUserFromSession } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromSession()

    // For demo purposes, use demo-user if no user is logged in
    const userId = user?.id || "demo-user"

    const credentials = tradingAPIStorage.getCredentialsByUserId(userId)

    return NextResponse.json({
      credentials: credentials.map((cred) => ({
        ...cred,
        // Mask API keys for security
        apiKey: cred.apiKey.substring(0, 8) + "..." + cred.apiKey.substring(cred.apiKey.length - 4),
        apiSecret: "***HIDDEN***",
      })),
    })
  } catch (error) {
    console.error("Error fetching credentials:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
