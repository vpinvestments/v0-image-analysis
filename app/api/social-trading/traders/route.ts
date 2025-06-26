import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get("search") || ""
    const platform = searchParams.get("platform") || ""
    const sortBy = searchParams.get("sortBy") || "returns"

    // Mock trader data since database tables don't exist yet
    const mockTraders = [
      {
        id: "trader-1",
        name: "Alex Chen",
        username: "cryptoking_alex",
        avatar: "/placeholder.svg?height=40&width=40",
        verified: true,
        totalReturns: 156.7,
        monthlyReturns: 12.3,
        winRate: 78.5,
        followers: 2847,
        copiers: 156,
        riskScore: 6,
        platform: "Binance",
        joinedDate: "2022-03-15",
        bio: "Professional crypto trader with 5+ years experience. Focus on swing trading and DeFi strategies.",
        totalTrades: 1247,
        avgHoldTime: "3.2 days",
        maxDrawdown: 15.2,
        sharpeRatio: 1.84,
        portfolio: [
          { symbol: "BTC", percentage: 35, value: 12450 },
          { symbol: "ETH", percentage: 28, value: 9980 },
          { symbol: "SOL", percentage: 15, value: 5340 },
          { symbol: "AVAX", percentage: 12, value: 4270 },
          { symbol: "USDC", percentage: 10, value: 3560 },
        ],
        recentTrades: [
          { symbol: "BTC", type: "BUY", amount: 0.5, price: 43200, timestamp: "2024-01-15T10:30:00Z", pnl: 2.3 },
          { symbol: "ETH", type: "SELL", amount: 2.1, price: 2580, timestamp: "2024-01-14T15:45:00Z", pnl: -1.2 },
          { symbol: "SOL", type: "BUY", amount: 50, price: 98.5, timestamp: "2024-01-13T09:15:00Z", pnl: 5.7 },
        ],
        performance: {
          "1M": 12.3,
          "3M": 28.7,
          "6M": 45.2,
          "1Y": 156.7,
          ALL: 234.8,
        },
      },
      {
        id: "trader-2",
        name: "Sarah Martinez",
        username: "defi_sarah",
        avatar: "/placeholder.svg?height=40&width=40",
        verified: true,
        totalReturns: 89.4,
        monthlyReturns: 8.7,
        winRate: 82.1,
        followers: 1923,
        copiers: 89,
        riskScore: 4,
        platform: "Coinbase",
        joinedDate: "2021-11-08",
        bio: "DeFi specialist focusing on yield farming and liquidity provision strategies.",
        totalTrades: 892,
        avgHoldTime: "7.8 days",
        maxDrawdown: 8.9,
        sharpeRatio: 2.12,
        portfolio: [
          { symbol: "ETH", percentage: 40, value: 8900 },
          { symbol: "USDC", percentage: 25, value: 5560 },
          { symbol: "AAVE", percentage: 15, value: 3340 },
          { symbol: "UNI", percentage: 12, value: 2670 },
          { symbol: "COMP", percentage: 8, value: 1780 },
        ],
        recentTrades: [
          { symbol: "AAVE", type: "BUY", amount: 15, price: 89.2, timestamp: "2024-01-15T14:20:00Z", pnl: 3.8 },
          { symbol: "UNI", type: "SELL", amount: 100, price: 6.45, timestamp: "2024-01-14T11:30:00Z", pnl: 1.9 },
          { symbol: "ETH", type: "BUY", amount: 1.5, price: 2590, timestamp: "2024-01-13T16:45:00Z", pnl: -0.8 },
        ],
        performance: {
          "1M": 8.7,
          "3M": 19.3,
          "6M": 34.8,
          "1Y": 89.4,
          ALL: 127.6,
        },
      },
      {
        id: "trader-3",
        name: "Mike Johnson",
        username: "scalp_master",
        avatar: "/placeholder.svg?height=40&width=40",
        verified: false,
        totalReturns: 203.8,
        monthlyReturns: 15.9,
        winRate: 71.3,
        followers: 3456,
        copiers: 234,
        riskScore: 8,
        platform: "Kraken",
        joinedDate: "2020-07-22",
        bio: "High-frequency scalping specialist. Warning: High risk, high reward strategy.",
        totalTrades: 5678,
        avgHoldTime: "2.1 hours",
        maxDrawdown: 28.4,
        sharpeRatio: 1.67,
        portfolio: [
          { symbol: "BTC", percentage: 45, value: 18900 },
          { symbol: "ETH", percentage: 30, value: 12600 },
          { symbol: "BNB", percentage: 15, value: 6300 },
          { symbol: "ADA", percentage: 10, value: 4200 },
        ],
        recentTrades: [
          { symbol: "BTC", type: "SELL", amount: 0.3, price: 43180, timestamp: "2024-01-15T16:15:00Z", pnl: 4.2 },
          { symbol: "ETH", type: "BUY", amount: 3.2, price: 2575, timestamp: "2024-01-15T15:30:00Z", pnl: 2.1 },
          { symbol: "BNB", type: "SELL", amount: 25, price: 315.8, timestamp: "2024-01-15T14:45:00Z", pnl: -1.5 },
        ],
        performance: {
          "1M": 15.9,
          "3M": 42.7,
          "6M": 78.3,
          "1Y": 203.8,
          ALL: 456.2,
        },
      },
      {
        id: "trader-4",
        name: "Emma Wilson",
        username: "hodl_queen",
        avatar: "/placeholder.svg?height=40&width=40",
        verified: true,
        totalReturns: 67.2,
        monthlyReturns: 5.4,
        winRate: 89.7,
        followers: 1567,
        copiers: 78,
        riskScore: 3,
        platform: "Binance",
        joinedDate: "2021-01-12",
        bio: "Long-term investor focusing on blue-chip cryptocurrencies and steady growth.",
        totalTrades: 234,
        avgHoldTime: "45.6 days",
        maxDrawdown: 12.1,
        sharpeRatio: 2.34,
        portfolio: [
          { symbol: "BTC", percentage: 50, value: 15600 },
          { symbol: "ETH", percentage: 35, value: 10920 },
          { symbol: "USDC", percentage: 10, value: 3120 },
          { symbol: "DOT", percentage: 5, value: 1560 },
        ],
        recentTrades: [
          { symbol: "BTC", type: "BUY", amount: 0.2, price: 42800, timestamp: "2024-01-10T10:00:00Z", pnl: 1.8 },
          { symbol: "ETH", type: "BUY", amount: 1.0, price: 2520, timestamp: "2024-01-05T14:30:00Z", pnl: 2.4 },
          { symbol: "DOT", type: "SELL", amount: 50, price: 7.2, timestamp: "2024-01-03T09:15:00Z", pnl: 0.9 },
        ],
        performance: {
          "1M": 5.4,
          "3M": 14.8,
          "6M": 28.9,
          "1Y": 67.2,
          ALL: 89.5,
        },
      },
      {
        id: "trader-5",
        name: "David Kim",
        username: "altcoin_hunter",
        avatar: "/placeholder.svg?height=40&width=40",
        verified: true,
        totalReturns: 134.6,
        monthlyReturns: 11.2,
        winRate: 74.8,
        followers: 2134,
        copiers: 167,
        riskScore: 7,
        platform: "Coinbase",
        joinedDate: "2021-09-03",
        bio: "Altcoin specialist with focus on emerging projects and early-stage investments.",
        totalTrades: 1876,
        avgHoldTime: "12.3 days",
        maxDrawdown: 22.7,
        sharpeRatio: 1.78,
        portfolio: [
          { symbol: "SOL", percentage: 25, value: 7800 },
          { symbol: "AVAX", percentage: 20, value: 6240 },
          { symbol: "MATIC", percentage: 18, value: 5616 },
          { symbol: "LINK", percentage: 15, value: 4680 },
          { symbol: "ATOM", percentage: 12, value: 3744 },
          { symbol: "USDC", percentage: 10, value: 3120 },
        ],
        recentTrades: [
          { symbol: "SOL", type: "BUY", amount: 30, price: 97.8, timestamp: "2024-01-15T12:45:00Z", pnl: 3.2 },
          { symbol: "AVAX", type: "SELL", amount: 40, price: 36.5, timestamp: "2024-01-14T16:20:00Z", pnl: 2.7 },
          { symbol: "MATIC", type: "BUY", amount: 200, price: 0.89, timestamp: "2024-01-13T13:10:00Z", pnl: 1.4 },
        ],
        performance: {
          "1M": 11.2,
          "3M": 31.7,
          "6M": 58.4,
          "1Y": 134.6,
          ALL: 198.3,
        },
      },
    ]

    // Apply search filter
    let filteredTraders = mockTraders
    if (search) {
      filteredTraders = filteredTraders.filter(
        (trader) =>
          trader.name.toLowerCase().includes(search.toLowerCase()) ||
          trader.username.toLowerCase().includes(search.toLowerCase()) ||
          trader.bio.toLowerCase().includes(search.toLowerCase()),
      )
    }

    // Apply platform filter
    if (platform && platform !== "all") {
      filteredTraders = filteredTraders.filter((trader) => trader.platform.toLowerCase() === platform.toLowerCase())
    }

    // Apply sorting
    filteredTraders.sort((a, b) => {
      switch (sortBy) {
        case "returns":
          return b.totalReturns - a.totalReturns
        case "followers":
          return b.followers - a.followers
        case "winRate":
          return b.winRate - a.winRate
        case "risk":
          return a.riskScore - b.riskScore
        default:
          return b.totalReturns - a.totalReturns
      }
    })

    return NextResponse.json({
      success: true,
      traders: filteredTraders,
      total: filteredTraders.length,
    })
  } catch (error) {
    console.error("Error fetching traders:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch traders" }, { status: 500 })
  }
}
