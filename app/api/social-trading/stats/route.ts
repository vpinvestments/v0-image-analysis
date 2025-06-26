import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Mock statistics for the social trading platform
    const stats = {
      totalTraders: 5280,
      activeTradersLast30Days: 3150,
      totalFollowers: 187500,
      averageReturn: 68.4,
      topPerformerReturn: 312.7,
      totalTradingVolume: 425000000,
      averageWinRate: 67.2,
      platformBreakdown: [
        { name: "Binance", percentage: 42, traders: 2218 },
        { name: "Coinbase", percentage: 28, traders: 1478 },
        { name: "Kraken", percentage: 15, traders: 792 },
        { name: "FTX", percentage: 8, traders: 422 },
        { name: "Others", percentage: 7, traders: 370 },
      ],
      tradingStyleBreakdown: [
        { style: "Day Trading", percentage: 35 },
        { style: "Swing", percentage: 25 },
        { style: "HODL", percentage: 20 },
        { style: "DeFi", percentage: 12 },
        { style: "Algorithmic", percentage: 8 },
      ],
      monthlyGrowth: [
        { month: "Jan", traders: 3200, volume: 280000000 },
        { month: "Feb", traders: 3450, volume: 310000000 },
        { month: "Mar", traders: 3800, volume: 345000000 },
        { month: "Apr", traders: 4200, volume: 375000000 },
        { month: "May", traders: 4750, volume: 400000000 },
        { month: "Jun", traders: 5280, volume: 425000000 },
      ],
      assetDistribution: [
        { symbol: "BTC", percentage: 38 },
        { symbol: "ETH", percentage: 32 },
        { symbol: "SOL", percentage: 8 },
        { symbol: "ADA", percentage: 5 },
        { symbol: "DOT", percentage: 4 },
        { symbol: "Others", percentage: 13 },
      ],
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error("Error fetching social trading stats:", error)
    return NextResponse.json({ error: "Failed to fetch social trading statistics" }, { status: 500 })
  }
}
