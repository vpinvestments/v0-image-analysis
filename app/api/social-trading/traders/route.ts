import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const sortBy = searchParams.get("sortBy") || "total_return"
    const search = searchParams.get("search") || ""
    const platform = searchParams.get("platform") || ""
    const limit = Number.parseInt(searchParams.get("limit") || "20")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    let whereClause = "WHERE st.is_public = true"
    const params: any[] = []

    if (search) {
      whereClause += ` AND (st.display_name ILIKE $${params.length + 1} OR st.bio ILIKE $${params.length + 1})`
      params.push(`%${search}%`)
    }

    if (platform) {
      whereClause += ` AND st.platform = $${params.length + 1}`
      params.push(platform)
    }

    let orderClause = "ORDER BY st.total_return DESC"
    switch (sortBy) {
      case "monthly_return":
        orderClause = "ORDER BY st.monthly_return DESC"
        break
      case "followers":
        orderClause = "ORDER BY st.followers_count DESC"
        break
      case "win_rate":
        orderClause = "ORDER BY st.win_rate DESC"
        break
      case "sharpe_ratio":
        orderClause = "ORDER BY st.sharpe_ratio DESC"
        break
    }

    const traders = await sql`
      SELECT 
        st.*,
        COALESCE(
          json_agg(
            json_build_object(
              'asset', tp.asset_symbol,
              'percentage', tp.percentage,
              'color', tp.color
            ) ORDER BY tp.percentage DESC
          ) FILTER (WHERE tp.id IS NOT NULL), 
          '[]'::json
        ) as portfolio,
        COALESCE(
          json_agg(
            json_build_object(
              'asset', tt.asset_symbol,
              'type', tt.trade_type,
              'return', tt.return_percentage,
              'date', tt.opened_at,
              'status', tt.status
            ) ORDER BY tt.opened_at DESC
          ) FILTER (WHERE tt.id IS NOT NULL AND tt.opened_at >= NOW() - INTERVAL '7 days'), 
          '[]'::json
        ) as recent_trades,
        COALESCE(
          json_agg(
            json_build_object(
              'name', ts.strategy_name,
              'description', ts.description,
              'risk_level', ts.risk_level
            )
          ) FILTER (WHERE ts.id IS NOT NULL AND ts.is_primary = true), 
          '[]'::json
        ) as strategies
      FROM social_traders st
      LEFT JOIN trader_portfolios tp ON st.id = tp.trader_id
      LEFT JOIN trader_trades tt ON st.id = tt.trader_id
      LEFT JOIN trader_strategies ts ON st.id = ts.trader_id
      ${whereClause}
      GROUP BY st.id
      ${orderClause}
      LIMIT ${limit} OFFSET ${offset}
    `

    return NextResponse.json({
      success: true,
      traders: traders.map((trader: any) => ({
        id: trader.id,
        name: trader.display_name,
        avatar: trader.avatar_url || "/placeholder.svg?height=60&width=60",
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
        portfolio: trader.portfolio || [],
        recentTrades: (trader.recent_trades || []).slice(0, 3).map((trade: any) => ({
          asset: trade.asset,
          type: trade.type,
          return: Number.parseFloat(trade.return) || 0,
          date: this.formatTimeAgo(trade.date),
          status: trade.status,
        })),
        description: trader.bio,
        strategy: trader.strategies[0]?.name || "Multi-Strategy Approach",
        experience: this.calculateExperience(trader.created_at),
        minCopyAmount: Number.parseFloat(trader.min_copy_amount),
        maxCopyAmount: Number.parseFloat(trader.max_copy_amount),
        copyFee: Number.parseFloat(trader.copy_fee_percentage),
        allowCopying: trader.allow_copying,
      })),
    })
  } catch (error) {
    console.error("Get traders error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch traders" }, { status: 500 })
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
