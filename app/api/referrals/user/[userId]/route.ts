import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest, { params }: { params: { userId: string } }) {
  try {
    const userId = params.userId

    // Get user's referral information
    const userResult = await sql`
      SELECT 
        u.referral_code,
        rt.name as tier,
        rt.commission_rate
      FROM users u
      LEFT JOIN referral_tiers rt ON u.referral_tier_id = rt.id
      WHERE u.id = ${userId}
    `

    if (userResult.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const user = userResult[0]

    // Get referral statistics
    const statsResult = await sql`
      SELECT 
        COUNT(*) as total_referrals,
        COALESCE(SUM(commission_amount), 0) as total_commissions,
        COALESCE(SUM(CASE WHEN status = 'pending' THEN commission_amount ELSE 0 END), 0) as pending_commissions
      FROM referrals
      WHERE referrer_id = ${userId}
    `

    const stats = statsResult[0] || {
      total_referrals: 0,
      total_commissions: 0,
      pending_commissions: 0,
    }

    return NextResponse.json({
      totalReferrals: Number.parseInt(stats.total_referrals),
      totalCommissions: Number.parseFloat(stats.total_commissions),
      pendingCommissions: Number.parseFloat(stats.pending_commissions),
      referralCode: user.referral_code || `VP${userId.slice(-6)}`,
      tier: user.tier || "Basic",
      commissionRate: Number.parseFloat(user.commission_rate) || 10,
    })
  } catch (error) {
    console.error("Error fetching user referrals:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
