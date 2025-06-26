import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest, { params }: { params: { userId: string } }) {
  try {
    const userId = params.userId

    // Get user's referral stats
    const userStats = await sql`
      SELECT 
        COUNT(r.id) as total_referrals,
        COALESCE(SUM(c.amount), 0) as total_commissions,
        COALESCE(SUM(CASE WHEN c.status = 'pending' THEN c.amount ELSE 0 END), 0) as pending_commissions,
        COALESCE(SUM(CASE WHEN c.status = 'paid' THEN c.amount ELSE 0 END), 0) as paid_commissions
      FROM referrals r
      LEFT JOIN commissions c ON r.id = c.referral_id
      WHERE r.referrer_user_id = ${userId}
    `

    // Get user's referral code
    const userCode = await sql`
      SELECT referral_code FROM users WHERE id = ${userId}
    `

    // Determine tier based on referral count
    const referralCount = userStats[0]?.total_referrals || 0
    let tier = "Basic"
    let commissionRate = 10

    if (referralCount >= 50) {
      tier = "Elite"
      commissionRate = 30
    } else if (referralCount >= 11) {
      tier = "Premium"
      commissionRate = 20
    }

    // Get user's referrals list
    const referrals = await sql`
      SELECT 
        u.name,
        u.email,
        r.created_at,
        r.status,
        COALESCE(SUM(c.amount), 0) as commissions_earned
      FROM referrals r
      JOIN users u ON r.referred_user_id = u.id
      LEFT JOIN commissions c ON r.id = c.referral_id
      WHERE r.referrer_user_id = ${userId}
      GROUP BY u.id, u.name, u.email, r.created_at, r.status
      ORDER BY r.created_at DESC
    `

    // Get commission history
    const commissionHistory = await sql`
      SELECT 
        c.amount,
        c.type,
        c.status,
        c.created_at,
        u.name as referred_user_name
      FROM commissions c
      JOIN referrals r ON c.referral_id = r.id
      JOIN users u ON r.referred_user_id = u.id
      WHERE r.referrer_user_id = ${userId}
      ORDER BY c.created_at DESC
      LIMIT 50
    `

    return NextResponse.json({
      totalReferrals: referralCount,
      totalCommissions: userStats[0]?.total_commissions || 0,
      pendingCommissions: userStats[0]?.pending_commissions || 0,
      paidCommissions: userStats[0]?.paid_commissions || 0,
      referralCode: userCode[0]?.referral_code || `VP${userId}`,
      tier,
      commissionRate,
      referrals,
      commissionHistory,
    })
  } catch (error) {
    console.error("Error fetching user referral data:", error)
    return NextResponse.json({ error: "Failed to fetch user referral data" }, { status: 500 })
  }
}
