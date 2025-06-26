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

    // Get platform breakdown
    const platformBreakdown = await sql`
      SELECT 
        platform,
        COUNT(*) as trader_count,
        AVG(total_return) as avg_return,
        AVG(win_rate) as avg_win_rate
      FROM social_traders 
      WHERE is_public = true
      GROUP BY platform
      ORDER BY trader_count DESC
    `

    // Get recent activity
    const recentActivity = await sql`
      SELECT 
        COUNT(*) as recent_trades
      FROM trader_trades 
      WHERE opened_at >= NOW() - INTERVAL '24 hours'
    `

    const formattedStats = {
      totalTraders: Number(platformStats.total_traders),
      verifiedTraders: Number(platformStats.verified_traders),
      totalFollowers: Number(platformStats.total_followers),
      totalCopiers: Number(platformStats.total_copiers),
      avgReturn: Number.parseFloat(platformStats.avg_return) || 0,
      avgWinRate: Number.parseFloat(platformStats.avg_win_rate) || 0,
      totalTrades: Number(platformStats.total_trades),
      recentTrades: Number(recentActivity[0].recent_trades),
      platformBreakdown: platformBreakdown.map((p: any) => ({
        platform: p.platform,
        traderCount: Number(p.trader_count),
        avgReturn: Number.parseFloat(p.avg_return) || 0,
        avgWinRate: Number.parseFloat(p.avg_win_rate) || 0,
      })),
    }

    return NextResponse.json({
      success: true,
      stats: formattedStats,
    })
  } catch (error) {
    console.error("Get stats error:", error)
    return NextResponse.json({ success: false, error: "Failed to get platform statistics" }, { status: 500 })
  }
}
