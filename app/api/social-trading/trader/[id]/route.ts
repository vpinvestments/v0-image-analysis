import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const traderId = params.id

    // Get trader details
    const traders = await sql`
      SELECT 
        id,
        display_name,
        bio,
        badge,
        verified,
        platform,
        avatar_url,
        total_return,
        monthly_return,
        yearly_return,
        win_rate,
        max_drawdown,
        sharpe_ratio,
        total_trades,
        avg_hold_time_hours,
        risk_score,
        followers_count,
        copiers_count,
        min_copy_amount,
        max_copy_amount,
        copy_fee_percentage,
        allow_copying,
        created_at
      FROM social_traders 
      WHERE id = ${traderId} AND is_public = true
    `

    if (traders.length === 0) {
      return NextResponse.json({ success: false, error: "Trader not found" }, { status: 404 })
    }

    const trader = traders[0]

    // Get portfolio
    const portfolio = await sql`
      SELECT 
        asset_symbol,
        asset_name,
        percentage,
        color
      FROM trader_portfolios 
      WHERE trader_id = ${traderId}
      ORDER BY percentage DESC
    `

    // Get recent trades
    const recentTrades = await sql`
      SELECT 
        asset_symbol,
        trade_type,
        return_percentage,
        opened_at,
        closed_at,
        status
      FROM trader_trades 
      WHERE trader_id = ${traderId}
      ORDER BY opened_at DESC
      LIMIT 20
    `

    // Get strategies
    const strategies = await sql`
      SELECT 
        strategy_name,
        description,
        risk_level,
        is_primary
      FROM trader_strategies 
      WHERE trader_id = ${traderId}
      ORDER BY is_primary DESC
    `

    // Get performance history (mock data for now)
    const performanceHistory = [
      { date: "2024-01", return: 5.2 },
      { date: "2024-02", return: 8.7 },
      { date: "2024-03", return: -2.1 },
      { date: "2024-04", return: 12.3 },
      { date: "2024-05", return: 7.8 },
      { date: "2024-06", return: 15.6 },
    ]

    const formattedTrader = {
      id: trader.id,
      name: trader.display_name,
      avatar: trader.avatar_url || "/placeholder.svg?height=120&width=120",
      badge: trader.badge,
      verified: trader.verified,
      platform: trader.platform,
      followers: trader.followers_count,
      copiers: trader.copiers_count,
      totalReturn: Number.parseFloat(trader.total_return),
      monthlyReturn: Number.parseFloat(trader.monthly_return),
      yearlyReturn: Number.parseFloat(trader.yearly_return),
      winRate: Number.parseFloat(trader.win_rate),
      maxDrawdown: Number.parseFloat(trader.max_drawdown),
      sharpeRatio: Number.parseFloat(trader.sharpe_ratio),
      totalTrades: trader.total_trades,
      avgHoldTime: `${Math.round((trader.avg_hold_time_hours / 24) * 10) / 10} days`,
      riskScore: trader.risk_score,
      description: trader.bio,
      experience: calculateExperience(trader.created_at),
      minCopyAmount: Number.parseFloat(trader.min_copy_amount),
      maxCopyAmount: Number.parseFloat(trader.max_copy_amount),
      copyFee: Number.parseFloat(trader.copy_fee_percentage),
      allowCopying: trader.allow_copying,
      portfolio: portfolio.map((p: any) => ({
        asset: p.asset_symbol,
        name: p.asset_name,
        percentage: Number.parseFloat(p.percentage),
        color: p.color,
      })),
      recentTrades: recentTrades.map((t: any) => ({
        asset: t.asset_symbol,
        type: t.trade_type,
        return: Number.parseFloat(t.return_percentage) || 0,
        openedAt: t.opened_at,
        closedAt: t.closed_at,
        status: t.status,
      })),
      strategies: strategies.map((s: any) => ({
        name: s.strategy_name,
        description: s.description,
        riskLevel: s.risk_level,
        isPrimary: s.is_primary,
      })),
      performanceHistory,
    }

    return NextResponse.json({
      success: true,
      trader: formattedTrader,
    })
  } catch (error) {
    console.error("Get trader error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch trader details" }, { status: 500 })
  }
}

function calculateExperience(createdAt: string): string {
  const now = new Date()
  const startDate = new Date(createdAt)
  const diffInYears = Math.floor((now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 365))

  if (diffInYears < 1) return "< 1 year"
  return `${diffInYears}+ year${diffInYears > 1 ? "s" : ""}`
}
