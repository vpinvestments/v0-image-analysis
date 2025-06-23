import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { portfolioStorageService } from "@/lib/portfolio-storage"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    console.log("Portfolio API called with userId:", userId)

    if (!userId) {
      console.log("Portfolio API - No userId provided")
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    // First, verify the user exists
    const userCheck = await sql`SELECT id FROM users WHERE id = ${userId}`
    if (userCheck.length === 0) {
      console.log("Portfolio API - User not found:", userId)
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    console.log("Portfolio API - User verified, calculating portfolio with real prices...")

    // Use the portfolio storage service to calculate portfolio with real prices
    const portfolioData = await portfolioStorageService.calculatePortfolio(userId)

    console.log("Portfolio API - Returning real price data:", {
      totalValue: portfolioData.totalValue,
      assetsCount: portfolioData.assets.length,
      transactionsCount: portfolioData.transactions.length,
    })

    return NextResponse.json(portfolioData)
  } catch (error) {
    console.error("Portfolio API error:", error)
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
