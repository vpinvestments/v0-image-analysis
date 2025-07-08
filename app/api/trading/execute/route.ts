import { type NextRequest, NextResponse } from "next/server"
import { getUserFromSession } from "@/lib/auth"
import { tradingAPIStorage } from "@/lib/trading-api-storage"

export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromSession()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { exchangeIds, symbol, side, orderType, quantity, price, leverage, stopLoss, takeProfit } = body

    if (!exchangeIds || !Array.isArray(exchangeIds) || exchangeIds.length === 0) {
      return NextResponse.json({ error: "No exchanges selected" }, { status: 400 })
    }

    if (!symbol || !side || !orderType || !quantity) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const credentials = tradingAPIStorage.getCredentialsByUserId(user.id)
    const selectedCredentials = credentials.filter((cred) => exchangeIds.includes(cred.id))

    if (selectedCredentials.length === 0) {
      return NextResponse.json({ error: "No valid credentials found" }, { status: 400 })
    }

    // Execute trades on all selected exchanges
    const results = await Promise.allSettled(
      selectedCredentials.map(async (cred) => {
        return executeTradeOnExchange(cred, {
          symbol,
          side,
          orderType,
          quantity,
          price,
          leverage,
          stopLoss,
          takeProfit,
        })
      }),
    )

    const successfulTrades = results.filter((result) => result.status === "fulfilled")
    const failedTrades = results.filter((result) => result.status === "rejected")

    return NextResponse.json({
      success: true,
      executed: successfulTrades.length,
      failed: failedTrades.length,
      results: results.map((result, index) => ({
        exchange: selectedCredentials[index].exchange,
        name: selectedCredentials[index].name,
        status: result.status,
        data: result.status === "fulfilled" ? result.value : result.reason,
      })),
    })
  } catch (error) {
    console.error("Error executing trades:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

async function executeTradeOnExchange(credentials: any, tradeParams: any) {
  // This would normally execute the actual trade
  // For demo purposes, we'll simulate the trade execution
  console.log(`Executing trade on ${credentials.exchange}:`, tradeParams)

  // Simulate trade execution delay
  await new Promise((resolve) => setTimeout(resolve, Math.random() * 2000 + 1000))

  // Mock successful trade response
  return {
    orderId: Math.random().toString(36).substring(2, 15),
    symbol: tradeParams.symbol,
    side: tradeParams.side,
    quantity: tradeParams.quantity,
    price: tradeParams.price || Math.random() * 50000 + 30000,
    status: "filled",
    timestamp: new Date().toISOString(),
  }
}
