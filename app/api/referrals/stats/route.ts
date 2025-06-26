import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    // Get overall referral statistics
    const stats = await sql`
      SELECT 
        COUNT(DISTINCT r.id) as total_referrals,
        COUNT(DISTINCT r.referred_user_id) as active_referrals,
        COALESCE(SUM(c.amount), 0) as total_commissions_paid,
        COALESCE(SUM(CASE WHEN c.status = 'pending' THEN c.amount ELSE 0 END), 0) as pending_commissions,
        COUNT(DISTINCT r.referrer_user_id) as total_referrers
      FROM referrals r
      LEFT JOIN commissions c ON r.id = c.referral_id
    `

    // Get top referrers
    const topReferrers = await sql`
      SELECT 
        u.name,
        u.email,
        COUNT(r.id) as referral_count,
        COALESCE(SUM(c.amount), 0) as total_earned
      FROM users u
      JOIN referrals r ON u.id = r.referrer_user_id
      LEFT JOIN commissions c ON r.id = c.referral_id AND c.status = 'paid'
      GROUP BY u.id, u.name, u.email
      ORDER BY referral_count DESC
      LIMIT 10
    `

    // Get recent referrals
    const recentReferrals = await sql`
      SELECT 
        referrer.name as referrer_name,
        referred.name as referred_name,
        r.created_at,
        r.status
      FROM referrals r
      JOIN users referrer ON r.referrer_user_id = referrer.id
      JOIN users referred ON r.referred_user_id = referred.id
      ORDER BY r.created_at DESC
      LIMIT 20
    `

    return NextResponse.json({
      stats: stats[0],
      topReferrers,
      recentReferrals,
    })
  } catch (error) {
    console.error("Error fetching referral stats:", error)
    return NextResponse.json({ error: "Failed to fetch referral statistics" }, { status: 500 })
  }
}
