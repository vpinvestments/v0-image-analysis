import { type NextRequest, NextResponse } from "next/server"
import { verifyAuth } from "@/lib/auth"
import { portfolioStorageService } from "@/lib/portfolio-storage"

export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get portfolio data to calculate stats
    const portfolioData = await portfolioStorageService.calculatePortfolio(user.id)

    // Calculate dashboard stats
    const stats = {
      totalPortfolioValue: portfolioData.totalValue || 0,
      totalChange24h: portfolioData.dayChange || 0,
      changePercentage: portfolioData.dayChangePercent || 0,
      activeWallets: 0, // TODO: Implement wallet counting
      tradingPnL: 0, // TODO: Implement trading P&L calculation
      referralEarnings: 0, // TODO: Implement referral earnings
      referralCount: 0, // TODO: Implement referral count
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error("Dashboard stats API error:", error)
    return NextResponse.json({ error: "Failed to fetch dashboard stats" }, { status: 500 })
  }
}
