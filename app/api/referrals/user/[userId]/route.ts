import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { userId: string } }) {
  try {
    const userId = params.userId

    // Mock user referral data
    const mockUserReferralData = {
      referralCode: `VP${userId.slice(-6).toUpperCase()}`,
      stats: {
        totalReferrals: 5,
        totalEarnings: 750,
        pendingEarnings: 150,
        conversionRate: 12.5,
      },
    }

    return NextResponse.json(mockUserReferralData)
  } catch (error) {
    console.error("Error fetching user referral data:", error)
    return NextResponse.json({ error: "Failed to fetch user referral data" }, { status: 500 })
  }
}
