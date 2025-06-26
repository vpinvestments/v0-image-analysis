import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const traderId = params.id

    // Get trader details
    const trader = await sql`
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

    if (trader.length === 0) {
      return NextResponse.json({ success: false, error: "Trader not found" }, { status: 404 })
    }

    const traderData = trader[0]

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

    // Format response
    const formattedTrader = {
      id: traderData.id,
      name: traderData.display_name,
      avatar: traderData.avatar_url || "/placeholder.svg?height=120&width=120",
      badge: traderData.badge,
      verified: traderData.verified,
      platform: traderData.platform,
      followers: traderData.followers_count,
      copiers: traderData.copiers_count,
      totalReturn: Number.parseFloat(traderData.total_return),
      monthlyReturn: Number.parseFloat(traderData.monthly_return),
      yearlyReturn: Number.parseFloat(traderData.yearly_return),
      winRate: Number.parseFloat(traderData.win_rate),
      maxDrawdown: Number.parseFloat(traderData.max_drawdown),
      sharpeRatio: Number.parseFloat(traderData.sharpe_ratio),
      totalTrades: traderData.total_trades,
      avgHoldTime: `${Math.round((traderData.avg_hold_time_hours / 24) * 10) / 10} days`,
      riskScore: traderData.risk_score,
      description: traderData.bio,
      experience: calculateExperience(traderData.created_at),
      minCopyAmount: Number.parseFloat(traderData.min_copy_amount),
      maxCopyAmount: Number.parseFloat(traderData.max_copy_amount),
      copyFee: Number.parseFloat(traderData.copy_fee_percentage),
      allowCopying: traderData.allow_copying,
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
        date: formatTimeAgo(t.opened_at),
        status: t.status,
      })),
      strategies: strategies.map((s: any) => ({
        name: s.strategy_name,
        description: s.description,
        riskLevel: s.risk_level,
        isPrimary: s.is_primary,
      })),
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

function formatTimeAgo(date: string): string {
  const now = new Date()
  const tradeDate = new Date(date)
  const diffInHours = Math.floor((now.getTime() - tradeDate.getTime()) / (1000 * 60 * 60))

  if (diffInHours < 1) return "Just now"
  if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`

  const diffInDays = Math.floor(diffInHours / 24)
  return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`
}

function calculateExperience(createdAt: string): string {
  const now = new Date()
  const startDate = new Date(createdAt)
  const diffInYears = Math.floor((now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 365))

  if (diffInYears < 1) return "< 1 year"
  return `${diffInYears}+ year${diffInYears > 1 ? "s" : ""}`
}
