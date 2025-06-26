import { type NextRequest, NextResponse } from "next/server"
import { verifyAuth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Mock data - replace with actual database queries
    const stats = {
      totalReferrals: 1847,
      activeReferrers: 342,
      totalCommissions: 125430,
      pendingPayouts: 23450,
      conversionRate: 12.5,
      monthlyGrowth: 18.3,
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error("Referral stats API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
