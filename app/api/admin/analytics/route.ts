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
    const days = Number.parseInt(searchParams.get("days") || "30")

    const [platformAnalytics, userGrowth, revenue, tradingVolume] = await Promise.all([
      db.getPlatformAnalytics(days),
      db.getUserGrowthData(days),
      db.getRevenueData(days),
      db.getTradingVolumeData(days),
    ])

    return NextResponse.json({
      platformAnalytics,
      userGrowth,
      revenue,
      tradingVolume,
    })
  } catch (error) {
    console.error("Analytics API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
