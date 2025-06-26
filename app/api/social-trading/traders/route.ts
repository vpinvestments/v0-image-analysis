import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get("search") || ""
    const platform = searchParams.get("platform") || ""
    const sortBy = searchParams.get("sortBy") || "total_return"
    const limit = Number.parseInt(searchParams.get("limit") || "20")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    console.log("Fetching traders with params:", { search, platform, sortBy, limit, offset })

    // Build WHERE conditions
    const whereConditions = ["is_public = true"]
    const queryParams: any[] = []

    // Add search filter
    if (search.trim()) {
      whereConditions.push("(display_name ILIKE $1 OR bio ILIKE $2)")
      queryParams.push(`%${search}%`, `%${search}%`)
    }

    // Add platform filter
    if (platform && platform !== "all") {
      const platformIndex = queryParams.length + 1
      whereConditions.push(`platform = $${platformIndex}`)
      queryParams.push(platform)
    }

    const whereClause = whereConditions.join(" AND ")

    // Build ORDER BY clause
    let orderClause = ""
    switch (sortBy) {
      case "total_return":
        orderClause = "ORDER BY total_return DESC"
        break
      case "monthly_return":
        orderClause = "ORDER BY monthly_return DESC"
        break
      case "yearly_return":
        orderClause = "ORDER BY yearly_return DESC"
        break
      case "followers":
        orderClause = "ORDER BY followers_count DESC"
        break
      case "win_rate":
        orderClause = "ORDER BY win_rate DESC"
        break
      case "sharpe_ratio":
        orderClause = "ORDER BY sharpe_ratio DESC"
        break
      default:
        orderClause = "ORDER BY total_return DESC"
    }

    // Get traders with dynamic filtering
    let traders
    if (queryParams.length === 0) {
      // No filters, simple query
      traders = await sql`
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
        WHERE is_public = true
        ORDER BY total_return DESC
        LIMIT ${limit} OFFSET ${offset}
      `
    } else {
      // With filters, use dynamic query
      const query = `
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
        WHERE ${whereClause}
        ${orderClause}
        LIMIT $${queryParams.length + 1} OFFSET $${queryParams.length + 2}
      `

      queryParams.push(limit, offset)
      traders = await sql(query, queryParams)
    }

    console.log(`Found ${traders.length} traders`)

    if (traders.length === 0) {
      return NextResponse.json({
        success: true,
        traders: [],
        message: "No traders found matching your criteria",
      })
    }

    // Get additional data for each trader
    const traderIds = traders.map((t: any) => t.id)

    // Get portfolios
    const portfolios = await sql`
      SELECT 
        trader_id,
        asset_symbol,
        asset_name,
        percentage,
        color
      FROM trader_portfolios 
      WHERE trader_id = ANY(${traderIds})
      ORDER BY trader_id, percentage DESC
    `

    // Get recent trades
    const recentTrades = await sql`
      SELECT 
        trader_id,
        asset_symbol,
        trade_type,
        return_percentage,
        opened_at,
        status
      FROM trader_trades 
      WHERE trader_id = ANY(${traderIds})
        AND opened_at >= NOW() - INTERVAL '7 days'
      ORDER BY trader_id, opened_at DESC
    `

    // Get primary strategies
    const strategies = await sql`
      SELECT 
        trader_id,
        strategy_name,
        description,
        risk_level,
        is_primary
      FROM trader_strategies 
      WHERE trader_id = ANY(${traderIds}) 
        AND is_primary = true
    `

    // Group data by trader ID
    const portfoliosByTrader = portfolios.reduce((acc: any, portfolio: any) => {
      if (!acc[portfolio.trader_id]) acc[portfolio.trader_id] = []
      acc[portfolio.trader_id].push({
        asset: portfolio.asset_symbol,
        percentage: Number.parseFloat(portfolio.percentage),
        color: portfolio.color,
      })
      return acc
    }, {})

    const tradesByTrader = recentTrades.reduce((acc: any, trade: any) => {
      if (!acc[trade.trader_id]) acc[trade.trader_id] = []
      acc[trade.trader_id].push({
        asset: trade.asset_symbol,
        type: trade.trade_type,
        return: Number.parseFloat(trade.return_percentage) || 0,
        date: formatTimeAgo(trade.opened_at),
        status: trade.status,
      })
      return acc
    }, {})

    const strategiesByTrader = strategies.reduce((acc: any, strategy: any) => {
      acc[strategy.trader_id] = {
        name: strategy.strategy_name,
        description: strategy.description,
        riskLevel: strategy.risk_level,
      }
      return acc
    }, {})

    // Format the response
    const formattedTraders = traders.map((trader: any) => ({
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
      portfolio: portfoliosByTrader[trader.id] || [],
      recentTrades: (tradesByTrader[trader.id] || []).slice(0, 3),
      description: trader.bio,
      strategy: strategiesByTrader[trader.id]?.name || "Multi-Strategy Approach",
      experience: calculateExperience(trader.created_at),
      minCopyAmount: Number.parseFloat(trader.min_copy_amount),
      maxCopyAmount: Number.parseFloat(trader.max_copy_amount),
      copyFee: Number.parseFloat(trader.copy_fee_percentage),
      allowCopying: trader.allow_copying,
    }))

    console.log(`Returning ${formattedTraders.length} formatted traders`)

    return NextResponse.json({
      success: true,
      traders: formattedTraders,
      total: formattedTraders.length,
    })
  } catch (error) {
    console.error("Get traders error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch traders",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

function formatTimeAgo(date: string): string {
  const now = new Date()
  const tradeDate = new Date(date)
  const diffInHours = Math.floor((now.getTime() - tradeDate.getTime()) / (1000 * 60 * 60))

  if (diffInHours < 1) return "Just now"
  if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`

  const diffInDays = Math.floor(diffInHours / 24)
  if (diffInDays === 1) return "1 day ago"
  if (diffInDays < 7) return `${diffInDays} days ago`

  const diffInWeeks = Math.floor(diffInDays / 7)
  if (diffInWeeks === 1) return "1 week ago"
  if (diffInWeeks < 4) return `${diffInWeeks} weeks ago`

  return "1+ month ago"
}

function calculateExperience(createdAt: string): string {
  const now = new Date()
  const startDate = new Date(createdAt)
  const diffInMonths = Math.floor((now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 30))

  if (diffInMonths < 1) return "< 1 month"
  if (diffInMonths < 12) return `${diffInMonths} month${diffInMonths > 1 ? "s" : ""}`

  const diffInYears = Math.floor(diffInMonths / 12)
  if (diffInYears === 1) return "1 year"
  return `${diffInYears}+ years`
}
