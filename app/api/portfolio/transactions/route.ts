import { type NextRequest, NextResponse } from "next/server"
import { portfolioStorageService } from "@/lib/portfolio-storage"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, symbol, type, quantity, price, date } = body

    if (!userId || !symbol || !type || !quantity || !price || !date) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const transaction = await portfolioStorageService.addTransaction({
      userId,
      symbol: symbol.toUpperCase(),
      type,
      quantity: Number.parseFloat(quantity),
      price: Number.parseFloat(price),
      date,
      total: Number.parseFloat(quantity) * Number.parseFloat(price),
    })

    return NextResponse.json({ transaction })
  } catch (error) {
    console.error("Error adding transaction:", error)
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    const transactions = await portfolioStorageService.getTransactions(userId)
    return NextResponse.json({ transactions })
  } catch (error) {
    console.error("Error fetching transactions:", error)
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
