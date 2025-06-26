import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "User ID required" }, { status: 400 })
    }

    // Get referral stats for the user
    const stats = await sql`
      SELECT 
        COUNT(r.id) as total_referrals,
        COALESCE(SUM(r.commission_amount), 0) as total_commissions,
        COALESCE(SUM(CASE WHEN r.status = 'pending' THEN r.commission_amount ELSE 0 END), 0) as pending_commissions,
        u.referral_code,
        rt.name as tier,
        rt.commission_rate
      FROM users u
      LEFT JOIN referrals r ON u.id = r.referrer_id
      LEFT JOIN referral_tiers rt ON u.referral_tier_id = rt.id
      WHERE u.id = ${userId}
      GROUP BY u.id, u.referral_code, rt.name, rt.commission_rate
    `

    const result = stats[0] || {
      total_referrals: 0,
      total_commissions: 0,
      pending_commissions: 0,
      referral_code: `VP${userId.slice(-6)}`,
      tier: "Basic",
      commission_rate: 10,
    }

    return NextResponse.json({
      totalReferrals: Number.parseInt(result.total_referrals),
      totalCommissions: Number.parseFloat(result.total_commissions),
      pendingCommissions: Number.parseFloat(result.pending_commissions),
      referralCode: result.referral_code,
      tier: result.tier,
      commissionRate: Number.parseFloat(result.commission_rate),
    })
  } catch (error) {
    console.error("Error fetching referral stats:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
