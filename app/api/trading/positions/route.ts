import { type NextRequest, NextResponse } from "next/server"
import { tradingAPIStorage } from "@/lib/trading-api-storage"
import { getUserFromSession } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromSession()

    // For demo purposes, use demo-user if no user is logged in
    const userId = user?.id || "demo-user"

    const positions = tradingAPIStorage.getPositionsByUserId(userId)

    return NextResponse.json({ positions })
  } catch (error) {
    console.error("Error fetching positions:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
