import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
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

    const topPerformers = await sql`
      SELECT display_name, total_return, followers_count
      FROM social_traders
      WHERE is_public = true
      ORDER BY total_return DESC
      LIMIT 5
    `

    const platformStats = await sql`
      SELECT 
        platform,
        COUNT(*) as trader_count,
        AVG(total_return) as avg_return
      FROM social_traders
      WHERE is_public = true
      GROUP BY platform
      ORDER BY trader_count DESC
    `

    return NextResponse.json({
      success: true,
      stats: {
        totalTraders: Number.parseInt(stats[0]?.total_traders || "0"),
        verifiedTraders: Number.parseInt(stats[0]?.verified_traders || "0"),
        totalFollowers: Number.parseInt(stats[0]?.total_followers || "0"),
        totalCopiers: Number.parseInt(stats[0]?.total_copiers || "0"),
        avgReturn: Number.parseFloat(stats[0]?.avg_return || "0"),
        avgWinRate: Number.parseFloat(stats[0]?.avg_win_rate || "0"),
        totalTrades: Number.parseInt(stats[0]?.total_trades || "0"),
      },
      topPerformers: topPerformers.map((trader: any) => ({
        name: trader.display_name,
        return: Number.parseFloat(trader.total_return),
        followers: trader.followers_count,
      })),
      platformStats: platformStats.map((platform: any) => ({
        platform: platform.platform,
        traderCount: platform.trader_count,
        avgReturn: Number.parseFloat(platform.avg_return),
      })),
    })
  } catch (error) {
    console.error("Get social trading stats error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch statistics" }, { status: 500 })
  }
}
