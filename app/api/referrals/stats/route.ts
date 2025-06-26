import { type NextRequest, NextResponse } from "next/server"
import { verifyAuth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Mock data - replace with actual database queries
    const referralStats = {
      totalReferrals: 12,
      totalEarnings: 1250,
      pendingEarnings: 340,
      conversionRate: 15.5,
      referralCode: `VP${user.id.slice(-6)}`,
      referralLink: `https://vp-investments.eu/register?ref=VP${user.id.slice(-6)}`,
    }

    return NextResponse.json(referralStats)
  } catch (error) {
    console.error("Referral stats API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
