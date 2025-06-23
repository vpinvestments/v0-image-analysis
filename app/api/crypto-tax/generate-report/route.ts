import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for demo purposes
const reportsStorage = new Map<string, any[]>()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, year, country, transactions } = body

    if (!userId || !year || !transactions) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Calculate tax report data
    const yearTransactions = transactions.filter((tx: any) => new Date(tx.date).getFullYear() === year)

    const totalGains = yearTransactions
      .filter((tx: any) => tx.type === "sell")
      .reduce((sum: number, tx: any) => sum + tx.amount * tx.price, 0)

    const totalLosses = yearTransactions
      .filter((tx: any) => tx.type === "buy")
      .reduce((sum: number, tx: any) => sum + tx.amount * tx.price, 0)

    const netGains = totalGains - totalLosses
    const taxableIncome = Math.max(0, netGains) // Only positive gains are taxable

    const report = {
      id: `report_${Date.now()}`,
      year,
      country,
      totalGains,
      totalLosses,
      netGains,
      taxableIncome,
      transactions: yearTransactions,
      generatedAt: new Date().toISOString(),
    }

    // Store the report
    const userReports = reportsStorage.get(userId) || []
    userReports.unshift(report) // Add to beginning
    reportsStorage.set(userId, userReports)

    return NextResponse.json(report)
  } catch (error) {
    console.error("Error generating report:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
