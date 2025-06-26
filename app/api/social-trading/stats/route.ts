import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    // Get platform statistics
    const stats = await sql`
      SELECT 
        COUNT(*) as total_traders,
        COUNT(*) FILTER (WHERE verified = true) as verified_traders,
        SUM(followers_count) as total_followers,
        SUM(copiers_count) as total_copiers,
        AVG(total_return) as avg_return,
        AVG(win_rate) as avg_win_rate,
        SUM(total_trades) as total_trades
      FROM social_traders 
      WHERE is_public = true
    `

    const platformStats = stats[0]

    return NextResponse.json({
      success: true,
      stats: {
        totalTraders: Number(platformStats.total_traders),
        verifiedTraders: Number(platformStats.verified_traders),
        totalFollowers: Number(platformStats.total_followers),
        totalCopiers: Number(platformStats.total_copiers),
        avgReturn: Number(platformStats.avg_return) || 0,
        avgWinRate: Number(platformStats.avg_win_rate) || 0,
        totalTrades: Number(platformStats.total_trades) || 0,
      },
    })
  } catch (error) {
    console.error("Get stats error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch statistics" }, { status: 500 })
  }
}
