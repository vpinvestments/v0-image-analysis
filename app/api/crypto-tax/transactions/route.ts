import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for demo purposes
const transactionsStorage = new Map<string, any[]>()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "User ID required" }, { status: 400 })
    }

    const transactions = transactionsStorage.get(userId) || []

    return NextResponse.json({
      success: true,
      transactions,
    })
  } catch (error) {
    console.error("Error fetching transactions:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, ...transaction } = body

    if (!userId) {
      return NextResponse.json({ error: "User ID required" }, { status: 400 })
    }

    const userTransactions = transactionsStorage.get(userId) || []
    userTransactions.push(transaction)
    transactionsStorage.set(userId, userTransactions)

    return NextResponse.json({
      success: true,
      transaction,
    })
  } catch (error) {
    console.error("Error adding transaction:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
