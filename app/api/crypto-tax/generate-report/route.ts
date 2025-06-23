import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for demo purposes
const reportsStorage = new Map<string, any[]>()

// Country-specific tax rules
const TAX_RULES = {
  US: { name: "United States", currency: "USD", taxRate: 0.2, exemption: 0 },
  DE: { name: "Germany", currency: "EUR", taxRate: 0.26375, exemption: 600 },
  FR: { name: "France", currency: "EUR", taxRate: 0.3, exemption: 305 },
  UK: { name: "United Kingdom", currency: "GBP", taxRate: 0.2, exemption: 6000 },
  CA: { name: "Canada", currency: "CAD", taxRate: 0.5, exemption: 0 },
  AU: { name: "Australia", currency: "AUD", taxRate: 0.5, exemption: 0 },
  NL: { name: "Netherlands", currency: "EUR", taxRate: 0.31, exemption: 57000 },
  IT: { name: "Italy", currency: "EUR", taxRate: 0.26, exemption: 0 },
  ES: { name: "Spain", currency: "EUR", taxRate: 0.23, exemption: 0 },
  CH: { name: "Switzerland", currency: "CHF", taxRate: 0.0, exemption: 0 },
  AT: { name: "Austria", currency: "EUR", taxRate: 0.27, exemption: 440 },
  BE: { name: "Belgium", currency: "EUR", taxRate: 0.33, exemption: 0 },
  SE: { name: "Sweden", currency: "SEK", taxRate: 0.3, exemption: 0 },
  NO: { name: "Norway", currency: "NOK", taxRate: 0.22, exemption: 0 },
  DK: { name: "Denmark", currency: "DKK", taxRate: 0.42, exemption: 0 },
  FI: { name: "Finland", currency: "EUR", taxRate: 0.34, exemption: 0 },
  PT: { name: "Portugal", currency: "EUR", taxRate: 0.28, exemption: 0 },
}

export async function POST(request: NextRequest) {
  try {
    const { userId, year, country, transactions } = await request.json()

    if (!userId || !year || !country) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Get country-specific tax rules
    const taxRule = TAX_RULES[country as keyof typeof TAX_RULES] || TAX_RULES.US

    // Filter transactions for the selected year
    const yearTransactions = transactions.filter((tx: any) => new Date(tx.date).getFullYear() === year)

    // Calculate gains and losses
    const totalGains = yearTransactions
      .filter((tx: any) => tx.type === "sell")
      .reduce((sum: number, tx: any) => sum + tx.amount * tx.price, 0)

    const totalLosses = yearTransactions
      .filter((tx: any) => tx.type === "buy")
      .reduce((sum: number, tx: any) => sum + tx.amount * tx.price, 0)

    const netGains = totalGains - totalLosses

    // Calculate taxable income based on country rules
    const taxableAmount = Math.max(0, netGains - taxRule.exemption)
    const taxableIncome = taxableAmount * taxRule.taxRate

    // Generate report
    const report = {
      id: `report_${Date.now()}`,
      userId,
      year,
      country,
      totalGains,
      totalLosses,
      netGains,
      taxableIncome,
      transactions: yearTransactions,
      generatedAt: new Date().toISOString(),
      countrySpecificData: {
        taxRule,
        exemption: taxRule.exemption,
        taxableAmount,
        estimatedTax: taxableIncome,
      },
    }

    // Store report
    const userReports = reportsStorage.get(userId) || []
    userReports.unshift(report)
    reportsStorage.set(userId, userReports)

    return NextResponse.json(report)
  } catch (error) {
    console.error("Error generating tax report:", error)
    return NextResponse.json({ error: "Failed to generate tax report" }, { status: 500 })
  }
}
