import { type NextRequest, NextResponse } from "next/server"
import { portfolioStorageService } from "@/lib/portfolio-storage"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    // Get portfolio data to calculate stats
    const portfolioData = await portfolioStorageService.calculatePortfolio(userId)

    // Calculate dashboard stats
    const dashboardStats = {
      totalPortfolioValue: portfolioData.totalValue || 0,
      totalChange24h: portfolioData.dayChange || 0,
      changePercentage: portfolioData.dayChangePercent || 0,
      activeWallets: 0, // TODO: Implement wallet counting
      tradingPnL: 0, // TODO: Implement trading P&L calculation
      referralEarnings: 0, // TODO: Implement referral earnings
      referralCount: 0, // TODO: Implement referral count
    }

    return NextResponse.json(dashboardStats)
  } catch (error) {
    console.error("Error fetching dashboard stats:", error)
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
