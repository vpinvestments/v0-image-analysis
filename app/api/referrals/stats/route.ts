import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    // Get overall referral statistics
    const stats = await sql`
      SELECT 
        COUNT(DISTINCT r.id) as total_referrals,
        COALESCE(SUM(r.commission_amount), 0) as total_commissions,
        COALESCE(SUM(CASE WHEN r.status = 'pending' THEN r.commission_amount ELSE 0 END), 0) as pending_commissions,
        COUNT(DISTINCT r.referrer_id) as active_referrers
      FROM referrals r
    `

    const tierStats = await sql`
      SELECT 
        rt.name,
        rt.commission_rate,
        COUNT(r.id) as referral_count
      FROM referral_tiers rt
      LEFT JOIN referrals r ON r.tier_id = rt.id
      GROUP BY rt.id, rt.name, rt.commission_rate
      ORDER BY rt.commission_rate ASC
    `

    return NextResponse.json({
      success: true,
      data: {
        totalReferrals: Number.parseInt(stats[0]?.total_referrals || "0"),
        totalCommissions: Number.parseFloat(stats[0]?.total_commissions || "0"),
        pendingCommissions: Number.parseFloat(stats[0]?.pending_commissions || "0"),
        activeReferrers: Number.parseInt(stats[0]?.active_referrers || "0"),
        tiers: tierStats,
      },
    })
  } catch (error) {
    console.error("Error fetching referral stats:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch referral statistics" }, { status: 500 })
  }
}
