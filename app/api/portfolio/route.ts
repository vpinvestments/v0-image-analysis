import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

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

    console.log("Portfolio API - User verified, fetching transactions...")

    // Get transactions
    const transactions = await sql`
      SELECT 
        id::text,
        symbol,
        type,
        quantity::float,
        price::float,
        total::float,
        date::text
      FROM portfolio_transactions 
      WHERE user_id = ${userId}
      ORDER BY date DESC
    `

    console.log("Portfolio API - Found transactions:", transactions.length)

    // If no transactions, return empty portfolio
    if (transactions.length === 0) {
      console.log("Portfolio API - No transactions, returning empty portfolio")
      return NextResponse.json({
        totalValue: 0,
        totalCost: 0,
        totalProfitLoss: 0,
        totalProfitLossPercent: 0,
        dayChange: 0,
        dayChangePercent: 0,
        assets: [],
        transactions: [],
      })
    }

    // Mock prices for demo
    const mockPrices: Record<string, { price: number; change24h: number; name: string }> = {
      BTC: { price: 43500, change24h: 2.5, name: "Bitcoin" },
      ETH: { price: 2650, change24h: 1.8, name: "Ethereum" },
    }

    // Calculate holdings
    const holdings: Record<string, { quantity: number; totalCost: number }> = {}

    for (const tx of transactions) {
      if (!holdings[tx.symbol]) {
        holdings[tx.symbol] = { quantity: 0, totalCost: 0 }
      }

      if (tx.type === "buy") {
        holdings[tx.symbol].quantity += Number(tx.quantity)
        holdings[tx.symbol].totalCost += Number(tx.total)
      } else {
        holdings[tx.symbol].quantity -= Number(tx.quantity)
        holdings[tx.symbol].totalCost -= Number(tx.total)
      }
    }

    console.log("Portfolio API - Calculated holdings:", holdings)

    // Create assets
    const assets = []
    let totalValue = 0
    let totalCost = 0

    for (const [symbol, holding] of Object.entries(holdings)) {
      if (holding.quantity > 0) {
        const priceData = mockPrices[symbol] || { price: 100, change24h: 0, name: symbol }
        const currentValue = holding.quantity * priceData.price
        const profitLoss = currentValue - holding.totalCost
        const profitLossPercent = (profitLoss / holding.totalCost) * 100

        assets.push({
          symbol,
          name: priceData.name,
          holdings: holding.quantity,
          avgBuyPrice: holding.totalCost / holding.quantity,
          currentPrice: priceData.price,
          value: currentValue,
          profitLoss,
          profitLossPercent,
          change24h: priceData.change24h,
          change7d: 0,
          allocation: 0,
        })

        totalValue += currentValue
        totalCost += holding.totalCost
      }
    }

    // Calculate allocations
    assets.forEach((asset: any) => {
      asset.allocation = totalValue > 0 ? (asset.value / totalValue) * 100 : 0
    })

    const portfolioData = {
      totalValue,
      totalCost,
      totalProfitLoss: totalValue - totalCost,
      totalProfitLossPercent: totalCost > 0 ? ((totalValue - totalCost) / totalCost) * 100 : 0,
      dayChange: totalValue * 0.02,
      dayChangePercent: 2.0,
      assets,
      transactions: transactions.map((tx: any) => ({
        id: tx.id,
        symbol: tx.symbol,
        type: tx.type,
        quantity: Number(tx.quantity),
        price: Number(tx.price),
        total: Number(tx.total),
        date: tx.date,
      })),
    }

    console.log("Portfolio API - Returning data:", {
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
