import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    const stats = await sql`
      SELECT 
        COUNT(*) as total_referrals,
        SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as active_referrals,
        SUM(total_commission) as total_commissions,
        SUM(pending_commission) as pending_commissions,
        AVG(commission_rate) as avg_commission_rate
      FROM referrals
    `

    const topReferrers = await sql`
      SELECT 
        u.name,
        u.email,
        COUNT(r.id) as referral_count,
        SUM(r.total_commission) as total_earned
      FROM users u
      JOIN referrals r ON u.id = r.referrer_id
      GROUP BY u.id, u.name, u.email
      ORDER BY referral_count DESC
      LIMIT 10
    `

    return NextResponse.json({
      stats: stats[0],
      topReferrers,
    })
  } catch (error) {
    console.error("Error fetching referral stats:", error)
    return NextResponse.json({ error: "Failed to fetch referral stats" }, { status: 500 })
  }
}
