import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // Mock referral stats data
    const mockStats = {
      totalReferrals: 12,
      totalEarnings: 1250,
      pendingEarnings: 340,
      conversionRate: 15.5,
      referralCode: "VP123456",
      referralLink: "https://vp-investments.eu/register?ref=VP123456",
    }

    return NextResponse.json(mockStats)
  } catch (error) {
    console.error("Error fetching referral stats:", error)
    return NextResponse.json({ error: "Failed to fetch referral stats" }, { status: 500 })
  }
}
