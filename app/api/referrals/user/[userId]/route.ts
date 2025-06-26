import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { userId: string } }) {
  try {
    const { userId } = params

    // Mock referral data - replace with actual database queries
    const mockReferralData = {
      referralCode: `VP${userId.slice(-6).toUpperCase()}`,
      stats: {
        totalReferrals: Math.floor(Math.random() * 25),
        totalEarnings: Math.floor(Math.random() * 5000),
        pendingEarnings: Math.floor(Math.random() * 1000),
        conversionRate: Math.floor(Math.random() * 30) + 10,
      },
    }

    return NextResponse.json(mockReferralData)
  } catch (error) {
    console.error("Error fetching referral data:", error)
    return NextResponse.json({ error: "Failed to fetch referral data" }, { status: 500 })
  }
}
