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
        totalTraders: Number.parseInt(platformStats.total_traders) || 0,
        verifiedTraders: Number.parseInt(platformStats.verified_traders) || 0,
        totalFollowers: Number.parseInt(platformStats.total_followers) || 0,
        totalCopiers: Number.parseInt(platformStats.total_copiers) || 0,
        avgReturn: Number.parseFloat(platformStats.avg_return) || 0,
        avgWinRate: Number.parseFloat(platformStats.avg_win_rate) || 0,
        totalTrades: Number.parseInt(platformStats.total_trades) || 0,
      },
    })
  } catch (error) {
    console.error("Get stats error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch statistics" }, { status: 500 })
  }
}
