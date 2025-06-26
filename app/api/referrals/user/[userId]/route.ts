import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest, { params }: { params: { userId: string } }) {
  try {
    const { userId } = params

    // Get user's referral statistics
    const userStats = await sql`
      SELECT 
        COUNT(r.id) as total_referrals,
        COALESCE(SUM(r.commission_amount), 0) as total_commissions,
        COALESCE(SUM(CASE WHEN r.status = 'pending' THEN r.commission_amount ELSE 0 END), 0) as pending_commissions,
        u.referral_code,
        rt.name as tier_name,
        rt.commission_rate
      FROM users u
      LEFT JOIN referrals r ON r.referrer_id = u.id
      LEFT JOIN referral_tiers rt ON r.tier_id = rt.id OR (r.tier_id IS NULL AND rt.name = 'Basic')
      WHERE u.id = ${userId}
      GROUP BY u.id, u.referral_code, rt.name, rt.commission_rate
    `

    // Get user's referral history
    const referralHistory = await sql`
      SELECT 
        r.id,
        r.commission_amount,
        r.status,
        r.created_at,
        referred_user.email as referred_email,
        referred_user.name as referred_name
      FROM referrals r
      JOIN users referred_user ON r.referred_id = referred_user.id
      WHERE r.referrer_id = ${userId}
      ORDER BY r.created_at DESC
      LIMIT 10
    `

    const stats = userStats[0] || {}

    return NextResponse.json({
      success: true,
      data: {
        totalReferrals: Number.parseInt(stats.total_referrals || "0"),
        totalCommissions: Number.parseFloat(stats.total_commissions || "0"),
        pendingCommissions: Number.parseFloat(stats.pending_commissions || "0"),
        referralCode: stats.referral_code || `VP${userId}`,
        tier: stats.tier_name || "Basic",
        commissionRate: Number.parseFloat(stats.commission_rate || "10"),
        recentReferrals: referralHistory,
      },
    })
  } catch (error) {
    console.error("Error fetching user referral data:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch user referral data" }, { status: 500 })
  }
}

export async function POST(request: NextRequest, { params }: { params: { userId: string } }) {
  try {
    const { userId } = params
    const body = await request.json()
    const { referredUserId, subscriptionAmount } = body

    // Calculate commission based on user's tier
    const userTier = await sql`
      SELECT rt.commission_rate
      FROM users u
      LEFT JOIN referrals r ON r.referrer_id = u.id
      LEFT JOIN referral_tiers rt ON r.tier_id = rt.id
      WHERE u.id = ${userId}
      GROUP BY rt.commission_rate
      HAVING COUNT(r.id) >= rt.min_referrals
      ORDER BY rt.commission_rate DESC
      LIMIT 1
    `

    const commissionRate = userTier[0]?.commission_rate || 10
    const commissionAmount = (subscriptionAmount * commissionRate) / 100

    // Create referral record
    const referral = await sql`
      INSERT INTO referrals (referrer_id, referred_id, commission_amount, status, created_at)
      VALUES (${userId}, ${referredUserId}, ${commissionAmount}, 'pending', NOW())
      RETURNING *
    `

    return NextResponse.json({
      success: true,
      data: referral[0],
    })
  } catch (error) {
    console.error("Error creating referral:", error)
    return NextResponse.json({ success: false, error: "Failed to create referral" }, { status: 500 })
  }
}
