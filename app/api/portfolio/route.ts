import { type NextRequest, NextResponse } from "next/server"
import { portfolioStorageService } from "@/lib/portfolio-storage"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    console.log("Fetching portfolio for user:", userId)

    const portfolioData = await portfolioStorageService.calculatePortfolio(userId)

    console.log("Portfolio data calculated:", {
      totalValue: portfolioData.totalValue,
      assetsCount: portfolioData.assets.length,
      transactionsCount: portfolioData.transactions.length,
    })

    return NextResponse.json(portfolioData)
  } catch (error) {
    console.error("Error fetching portfolio:", error)
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
