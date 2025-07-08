import { type NextRequest, NextResponse } from "next/server"
import { portfolioStorageService } from "@/lib/portfolio-storage"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log("Received request body:", body)

    const { userId, symbol, type, quantity, price, date } = body

    if (!userId || !symbol || !type || !quantity || !price || !date) {
      console.log("Missing fields:", {
        userId: !!userId,
        symbol: !!symbol,
        type: !!type,
        quantity: !!quantity,
        price: !!price,
        date: !!date,
      })
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const transactionData = {
      symbol: symbol.toUpperCase(),
      type,
      quantity: Number.parseFloat(String(quantity)),
      price: Number.parseFloat(String(price)),
      date,
      total: Number.parseFloat(String(quantity)) * Number.parseFloat(String(price)),
    }

    console.log("Processed transaction data:", transactionData)

    const transaction = await portfolioStorageService.addTransaction(userId, transactionData)

    console.log("Transaction added successfully:", transaction)
    return NextResponse.json({ transaction })
  } catch (error) {
    console.error("API Error adding transaction:", {
      error: error instanceof Error ? error.message : error,
      stack: error instanceof Error ? error.stack : undefined,
    })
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
