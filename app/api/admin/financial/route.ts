import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { verifyAuth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const [overview, subscriptionRevenue, portfolioData] = await Promise.all([
      db.getFinancialOverview(),
      db.getSubscriptionRevenue(),
      db.getUserPortfolioData(),
    ])

    return NextResponse.json({
      overview,
      subscriptionRevenue,
      portfolioData,
    })
  } catch (error) {
    console.error("Financial API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
