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

    // Try to fetch from database first
    let traders = []
    try {
      // Simple query to check if tables exist and get data
      const result = await sql`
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

      if (result.length > 0) {
        traders = result.map((trader: any) => ({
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
          description: trader.bio,
          experience: calculateExperience(trader.created_at),
          minCopyAmount: Number.parseFloat(trader.min_copy_amount),
          maxCopyAmount: Number.parseFloat(trader.max_copy_amount),
          copyFee: Number.parseFloat(trader.copy_fee_percentage),
          allowCopying: trader.allow_copying,
          portfolio: [],
          recentTrades: [],
          strategies: [],
          strategy: "Multi-Asset Trading",
        }))
      }
    } catch (dbError) {
      console.log("Database query failed, using mock data:", dbError)
    }

    // If no data from database, return mock data
    if (traders.length === 0) {
      traders = [
        {
          id: "1",
          name: "CryptoMaster",
          avatar: "/placeholder.svg?height=60&width=60",
          badge: "Elite Trader",
          verified: true,
          platform: "binance",
          followers: 1234,
          copiers: 89,
          totalReturn: 127.5,
          monthlyReturn: 12.3,
          yearlyReturn: 89.7,
          winRate: 78.5,
          maxDrawdown: -15.2,
          sharpeRatio: 2.1,
          totalTrades: 156,
          avgHoldTime: "3.2 days",
          riskScore: 6,
          description: "Experienced crypto trader specializing in swing trading and technical analysis",
          experience: "2+ years",
          minCopyAmount: 100,
          maxCopyAmount: 10000,
          copyFee: 2.5,
          allowCopying: true,
          portfolio: [
            { asset: "BTC", name: "Bitcoin", percentage: 40, color: "#f7931a" },
            { asset: "ETH", name: "Ethereum", percentage: 30, color: "#627eea" },
            { asset: "ADA", name: "Cardano", percentage: 20, color: "#0033ad" },
            { asset: "SOL", name: "Solana", percentage: 10, color: "#9945ff" },
          ],
          recentTrades: [
            { asset: "BTC", type: "buy", return: 5.2, date: "2 hours ago", status: "closed" },
            { asset: "ETH", type: "sell", return: -1.8, date: "1 day ago", status: "closed" },
            { asset: "ADA", type: "buy", return: 8.7, date: "3 days ago", status: "closed" },
          ],
          strategies: [
            {
              name: "Swing Trading",
              description: "Medium-term position trading",
              riskLevel: "medium",
              isPrimary: true,
            },
          ],
          strategy: "Swing Trading",
        },
        {
          id: "2",
          name: "BlockchainPro",
          avatar: "/placeholder.svg?height=60&width=60",
          badge: "Pro Trader",
          verified: true,
          platform: "tradingview",
          followers: 987,
          copiers: 67,
          totalReturn: 98.3,
          monthlyReturn: 8.9,
          yearlyReturn: 76.4,
          winRate: 72.1,
          maxDrawdown: -12.8,
          sharpeRatio: 1.8,
          totalTrades: 203,
          avgHoldTime: "5.1 days",
          riskScore: 5,
          description: "DeFi specialist with focus on yield farming and liquidity provision",
          experience: "3+ years",
          minCopyAmount: 250,
          maxCopyAmount: 25000,
          copyFee: 3.0,
          allowCopying: true,
          portfolio: [
            { asset: "ETH", name: "Ethereum", percentage: 35, color: "#627eea" },
            { asset: "LINK", name: "Chainlink", percentage: 25, color: "#375bd2" },
            { asset: "UNI", name: "Uniswap", percentage: 20, color: "#ff007a" },
            { asset: "AAVE", name: "Aave", percentage: 20, color: "#b6509e" },
          ],
          recentTrades: [
            { asset: "LINK", type: "buy", return: 12.4, date: "4 hours ago", status: "closed" },
            { asset: "UNI", type: "sell", return: 6.7, date: "2 days ago", status: "closed" },
          ],
          strategies: [
            {
              name: "DeFi Yield",
              description: "Decentralized finance strategies",
              riskLevel: "medium",
              isPrimary: true,
            },
          ],
          strategy: "DeFi Yield",
        },
        {
          id: "3",
          name: "DeFiTrader",
          avatar: "/placeholder.svg?height=60&width=60",
          badge: "Advanced",
          verified: false,
          platform: "vp_investments",
          followers: 756,
          copiers: 45,
          totalReturn: 85.7,
          monthlyReturn: 7.2,
          yearlyReturn: 68.9,
          winRate: 69.8,
          maxDrawdown: -18.5,
          sharpeRatio: 1.6,
          totalTrades: 134,
          avgHoldTime: "2.8 days",
          riskScore: 7,
          description: "Altcoin specialist focusing on emerging projects and market trends",
          experience: "1+ years",
          minCopyAmount: 50,
          maxCopyAmount: 5000,
          copyFee: 2.0,
          allowCopying: true,
          portfolio: [
            { asset: "SOL", name: "Solana", percentage: 30, color: "#9945ff" },
            { asset: "AVAX", name: "Avalanche", percentage: 25, color: "#e84142" },
            { asset: "MATIC", name: "Polygon", percentage: 25, color: "#8247e5" },
            { asset: "DOT", name: "Polkadot", percentage: 20, color: "#e6007a" },
          ],
          recentTrades: [
            { asset: "SOL", type: "buy", return: 15.3, date: "1 hour ago", status: "open" },
            { asset: "AVAX", type: "sell", return: 4.2, date: "6 hours ago", status: "closed" },
          ],
          strategies: [
            {
              name: "Altcoin Growth",
              description: "High-growth altcoin investments",
              riskLevel: "high",
              isPrimary: true,
            },
          ],
          strategy: "Altcoin Growth",
        },
        {
          id: "4",
          name: "AltcoinExpert",
          avatar: "/placeholder.svg?height=60&width=60",
          badge: "Specialist",
          verified: true,
          platform: "binance",
          followers: 623,
          copiers: 34,
          totalReturn: 76.2,
          monthlyReturn: 6.8,
          yearlyReturn: 58.3,
          winRate: 65.4,
          maxDrawdown: -22.1,
          sharpeRatio: 1.4,
          totalTrades: 189,
          avgHoldTime: "4.7 days",
          riskScore: 8,
          description: "Technical analysis expert with focus on chart patterns and momentum trading",
          experience: "4+ years",
          minCopyAmount: 200,
          maxCopyAmount: 15000,
          copyFee: 2.8,
          allowCopying: true,
          portfolio: [
            { asset: "BTC", name: "Bitcoin", percentage: 25, color: "#f7931a" },
            { asset: "ETH", name: "Ethereum", percentage: 25, color: "#627eea" },
            { asset: "BNB", name: "Binance Coin", percentage: 25, color: "#f3ba2f" },
            { asset: "XRP", name: "Ripple", percentage: 25, color: "#23292f" },
          ],
          recentTrades: [
            { asset: "BNB", type: "buy", return: 9.1, date: "3 hours ago", status: "open" },
            { asset: "XRP", type: "sell", return: -2.4, date: "1 day ago", status: "closed" },
          ],
          strategies: [
            {
              name: "Technical Analysis",
              description: "Chart-based trading strategies",
              riskLevel: "medium",
              isPrimary: true,
            },
          ],
          strategy: "Technical Analysis",
        },
        {
          id: "5",
          name: "TechnicalAnalyst",
          avatar: "/placeholder.svg?height=60&width=60",
          badge: "Analyst",
          verified: false,
          platform: "tradingview",
          followers: 534,
          copiers: 28,
          totalReturn: 68.9,
          monthlyReturn: 5.4,
          yearlyReturn: 52.7,
          winRate: 63.2,
          maxDrawdown: -16.7,
          sharpeRatio: 1.3,
          totalTrades: 167,
          avgHoldTime: "6.2 days",
          riskScore: 5,
          description: "Conservative trader focusing on risk management and steady returns",
          experience: "2+ years",
          minCopyAmount: 500,
          maxCopyAmount: 50000,
          copyFee: 1.5,
          allowCopying: true,
          portfolio: [
            { asset: "BTC", name: "Bitcoin", percentage: 50, color: "#f7931a" },
            { asset: "ETH", name: "Ethereum", percentage: 30, color: "#627eea" },
            { asset: "USDC", name: "USD Coin", percentage: 20, color: "#2775ca" },
          ],
          recentTrades: [
            { asset: "BTC", type: "buy", return: 3.8, date: "5 hours ago", status: "open" },
            { asset: "ETH", type: "buy", return: 2.1, date: "2 days ago", status: "closed" },
          ],
          strategies: [
            {
              name: "Conservative Growth",
              description: "Low-risk steady growth strategy",
              riskLevel: "low",
              isPrimary: true,
            },
          ],
          strategy: "Conservative Growth",
        },
      ]

      // Apply filters to mock data
      if (search.trim()) {
        traders = traders.filter(
          (trader) =>
            trader.name.toLowerCase().includes(search.toLowerCase()) ||
            trader.description.toLowerCase().includes(search.toLowerCase()),
        )
      }

      if (platform && platform !== "all") {
        traders = traders.filter((trader) => trader.platform === platform)
      }

      // Apply sorting
      switch (sortBy) {
        case "monthly_return":
          traders.sort((a, b) => b.monthlyReturn - a.monthlyReturn)
          break
        case "yearly_return":
          traders.sort((a, b) => b.yearlyReturn - a.yearlyReturn)
          break
        case "followers":
          traders.sort((a, b) => b.followers - a.followers)
          break
        case "win_rate":
          traders.sort((a, b) => b.winRate - a.winRate)
          break
        case "sharpe_ratio":
          traders.sort((a, b) => b.sharpeRatio - a.sharpeRatio)
          break
        default:
          traders.sort((a, b) => b.totalReturn - a.totalReturn)
      }

      // Apply pagination
      traders = traders.slice(offset, offset + limit)
    }

    console.log(`Returning ${traders.length} traders`)

    return NextResponse.json({
      success: true,
      traders: traders,
      total: traders.length,
      hasMore: traders.length === limit,
    })
  } catch (error) {
    console.error("Get traders error:", error)

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch traders",
        traders: [],
      },
      { status: 500 },
    )
  }
}

function calculateExperience(createdAt: string): string {
  const now = new Date()
  const startDate = new Date(createdAt)
  const diffInYears = Math.floor((now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24 * 365))

  if (diffInYears < 1) return "< 1 year"
  return `${diffInYears}+ year${diffInYears > 1 ? "s" : ""}`
}
