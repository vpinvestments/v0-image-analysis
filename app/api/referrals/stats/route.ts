import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // For now, return mock data
    // In a real implementation, you would fetch from your database
    const mockStats = {
      totalReferrals: Math.floor(Math.random() * 100) + 10,
      totalEarnings: Math.floor(Math.random() * 10000) + 500,
      pendingEarnings: Math.floor(Math.random() * 2000) + 100,
      conversionRate: Math.floor(Math.random() * 25) + 10,
      referralCode: "VP123456",
      referralLink: "https://vp-investments.eu/register?ref=VP123456",
    }

    return NextResponse.json(mockStats)
  } catch (error) {
    console.error("Error fetching referral stats:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
