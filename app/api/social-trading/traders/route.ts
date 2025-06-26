import { NextResponse } from "next/server"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const sortBy = searchParams.get("sortBy") || "total_return"
    const platform = searchParams.get("platform") || "all"
    const search = searchParams.get("search") || ""
    const limit = Number.parseInt(searchParams.get("limit") || "20")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    // Mock data for traders
    const mockTraders = [
      {
        id: "trader-1",
        name: "Alex Thompson",
        username: "cryptoalex",
        avatar: "/placeholder.svg?height=100&width=100",
        bio: "Professional crypto trader with 5+ years experience. Specializing in BTC, ETH, and DeFi tokens.",
        followers: 1250,
        following: 85,
        totalReturn: 127.5,
        monthlyReturn: 12.3,
        weeklyReturn: 3.7,
        winRate: 68,
        riskScore: 7.2,
        tradingStyle: "Swing",
        platforms: ["Binance", "Coinbase Pro"],
        verified: true,
        joinedDate: "2021-03-15",
        portfolio: {
          totalValue: 245000,
          assets: [
            { symbol: "BTC", percentage: 45, value: 110250 },
            { symbol: "ETH", percentage: 30, value: 73500 },
            { symbol: "SOL", percentage: 15, value: 36750 },
            { symbol: "LINK", percentage: 10, value: 24500 },
          ],
        },
        recentTrades: [
          {
            id: "trade-1",
            pair: "BTC/USDT",
            type: "buy",
            amount: 0.5,
            price: 42000,
            timestamp: "2023-06-20T14:30:00Z",
            profit: null,
          },
          {
            id: "trade-2",
            pair: "ETH/USDT",
            type: "sell",
            amount: 2.5,
            price: 2800,
            timestamp: "2023-06-18T09:15:00Z",
            profit: 12.5,
          },
        ],
      },
      {
        id: "trader-2",
        name: "Sophia Chen",
        username: "sophiatrading",
        avatar: "/placeholder.svg?height=100&width=100",
        bio: "Technical analyst and day trader. I focus on momentum strategies and chart patterns.",
        followers: 875,
        following: 120,
        totalReturn: 95.2,
        monthlyReturn: 8.7,
        weeklyReturn: 2.1,
        winRate: 72,
        riskScore: 6.5,
        tradingStyle: "Day Trading",
        platforms: ["Kraken", "FTX"],
        verified: true,
        joinedDate: "2021-05-22",
        portfolio: {
          totalValue: 180000,
          assets: [
            { symbol: "ETH", percentage: 40, value: 72000 },
            { symbol: "DOT", percentage: 25, value: 45000 },
            { symbol: "AVAX", percentage: 20, value: 36000 },
            { symbol: "MATIC", percentage: 15, value: 27000 },
          ],
        },
        recentTrades: [
          {
            id: "trade-3",
            pair: "DOT/USDT",
            type: "buy",
            amount: 100,
            price: 18.5,
            timestamp: "2023-06-21T10:45:00Z",
            profit: null,
          },
          {
            id: "trade-4",
            pair: "AVAX/USDT",
            type: "sell",
            amount: 50,
            price: 22.3,
            timestamp: "2023-06-19T16:20:00Z",
            profit: 9.8,
          },
        ],
      },
      {
        id: "trader-3",
        name: "Marcus Johnson",
        username: "mjcrypto",
        avatar: "/placeholder.svg?height=100&width=100",
        bio: "Long-term investor focused on fundamentals. Building a diversified crypto portfolio for sustainable growth.",
        followers: 2100,
        following: 45,
        totalReturn: 215.8,
        monthlyReturn: 5.2,
        weeklyReturn: 1.3,
        winRate: 81,
        riskScore: 4.8,
        tradingStyle: "HODL",
        platforms: ["Binance", "Kraken", "Coinbase Pro"],
        verified: true,
        joinedDate: "2020-11-08",
        portfolio: {
          totalValue: 520000,
          assets: [
            { symbol: "BTC", percentage: 50, value: 260000 },
            { symbol: "ETH", percentage: 30, value: 156000 },
            { symbol: "ADA", percentage: 10, value: 52000 },
            { symbol: "XRP", percentage: 10, value: 52000 },
          ],
        },
        recentTrades: [
          {
            id: "trade-5",
            pair: "BTC/USDT",
            type: "buy",
            amount: 1.2,
            price: 41500,
            timestamp: "2023-06-15T08:30:00Z",
            profit: null,
          },
          {
            id: "trade-6",
            pair: "ADA/USDT",
            type: "buy",
            amount: 5000,
            price: 0.52,
            timestamp: "2023-06-10T11:45:00Z",
            profit: null,
          },
        ],
      },
      {
        id: "trader-4",
        name: "Elena Rodriguez",
        username: "elenatrader",
        avatar: "/placeholder.svg?height=100&width=100",
        bio: "DeFi specialist and yield farmer. Exploring innovative protocols and maximizing returns through staking and liquidity provision.",
        followers: 1450,
        following: 230,
        totalReturn: 178.3,
        monthlyReturn: 15.7,
        weeklyReturn: 4.2,
        winRate: 65,
        riskScore: 8.1,
        tradingStyle: "DeFi",
        platforms: ["Uniswap", "Aave", "Compound"],
        verified: true,
        joinedDate: "2021-02-14",
        portfolio: {
          totalValue: 320000,
          assets: [
            { symbol: "ETH", percentage: 35, value: 112000 },
            { symbol: "AAVE", percentage: 20, value: 64000 },
            { symbol: "UNI", percentage: 15, value: 48000 },
            { symbol: "SNX", percentage: 15, value: 48000 },
            { symbol: "COMP", percentage: 15, value: 48000 },
          ],
        },
        recentTrades: [
          {
            id: "trade-7",
            pair: "UNI/ETH",
            type: "buy",
            amount: 200,
            price: 0.012,
            timestamp: "2023-06-18T19:20:00Z",
            profit: null,
          },
          {
            id: "trade-8",
            pair: "AAVE/ETH",
            type: "sell",
            amount: 10,
            price: 0.05,
            timestamp: "2023-06-16T14:10:00Z",
            profit: 18.5,
          },
        ],
      },
      {
        id: "trader-5",
        name: "David Kim",
        username: "cryptodavid",
        avatar: "/placeholder.svg?height=100&width=100",
        bio: "Algorithmic trader using custom indicators and bots. Focused on high-frequency trading and market inefficiencies.",
        followers: 3200,
        following: 75,
        totalReturn: 312.7,
        monthlyReturn: 18.9,
        weeklyReturn: 5.6,
        winRate: 62,
        riskScore: 9.3,
        tradingStyle: "Algorithmic",
        platforms: ["Binance", "Bybit", "dYdX"],
        verified: true,
        joinedDate: "2020-08-30",
        portfolio: {
          totalValue: 780000,
          assets: [
            { symbol: "BTC", percentage: 30, value: 234000 },
            { symbol: "ETH", percentage: 25, value: 195000 },
            { symbol: "SOL", percentage: 20, value: 156000 },
            { symbol: "DOGE", percentage: 15, value: 117000 },
            { symbol: "ATOM", percentage: 10, value: 78000 },
          ],
        },
        recentTrades: [
          {
            id: "trade-9",
            pair: "SOL/USDT",
            type: "buy",
            amount: 500,
            price: 25.8,
            timestamp: "2023-06-21T05:15:00Z",
            profit: null,
          },
          {
            id: "trade-10",
            pair: "DOGE/USDT",
            type: "sell",
            amount: 20000,
            price: 0.068,
            timestamp: "2023-06-20T22:30:00Z",
            profit: 22.4,
          },
        ],
      },
    ]

    // Filter by platform if specified
    let filteredTraders = mockTraders
    if (platform !== "all") {
      filteredTraders = mockTraders.filter((trader) =>
        trader.platforms.some((p) => p.toLowerCase() === platform.toLowerCase()),
      )
    }

    // Filter by search term if provided
    if (search) {
      const searchLower = search.toLowerCase()
      filteredTraders = filteredTraders.filter(
        (trader) =>
          trader.name.toLowerCase().includes(searchLower) ||
          trader.username.toLowerCase().includes(searchLower) ||
          trader.bio.toLowerCase().includes(searchLower),
      )
    }

    // Sort traders based on sortBy parameter
    filteredTraders.sort((a, b) => {
      switch (sortBy) {
        case "total_return":
          return b.totalReturn - a.totalReturn
        case "monthly_return":
          return b.monthlyReturn - a.monthlyReturn
        case "weekly_return":
          return b.weeklyReturn - a.weeklyReturn
        case "win_rate":
          return b.winRate - a.winRate
        case "followers":
          return b.followers - a.followers
        case "risk_score":
          return a.riskScore - b.riskScore // Lower risk score first
        default:
          return b.totalReturn - a.totalReturn
      }
    })

    // Apply pagination
    const paginatedTraders = filteredTraders.slice(offset, offset + limit)

    return NextResponse.json({
      traders: paginatedTraders,
      total: filteredTraders.length,
      page: Math.floor(offset / limit) + 1,
      totalPages: Math.ceil(filteredTraders.length / limit),
    })
  } catch (error) {
    console.error("Error fetching traders:", error)
    return NextResponse.json({ error: "Failed to fetch traders" }, { status: 500 })
  }
}
