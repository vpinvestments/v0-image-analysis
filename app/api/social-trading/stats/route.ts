import { NextResponse } from "next/server"

export async function GET() {
  try {
    // Mock platform statistics since database tables don't exist yet
    const mockStats = {
      totalTraders: 1247,
      totalCopiers: 8934,
      totalVolume: 45678923.45,
      avgReturns: 23.7,
      topPerformer: {
        name: "Alex Chen",
        returns: 156.7,
      },
      platformBreakdown: {
        Binance: 456,
        Coinbase: 321,
        Kraken: 234,
        Others: 236,
      },
      monthlyGrowth: {
        traders: 12.3,
        volume: 18.7,
        copiers: 15.2,
      },
    }

    return NextResponse.json({
      success: true,
      stats: mockStats,
    })
  } catch (error) {
    console.error("Error fetching social trading stats:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch stats" }, { status: 500 })
  }
}
