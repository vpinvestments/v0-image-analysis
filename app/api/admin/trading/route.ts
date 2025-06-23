import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { verifyAuth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const limit = Number.parseInt(searchParams.get("limit") || "50")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    const [sessions, statistics] = await Promise.all([db.getTradingSessions(limit, offset), db.getTradingStatistics()])

    return NextResponse.json({
      sessions,
      statistics,
      pagination: {
        limit,
        offset,
        hasMore: sessions.length === limit,
      },
    })
  } catch (error) {
    console.error("Trading API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
