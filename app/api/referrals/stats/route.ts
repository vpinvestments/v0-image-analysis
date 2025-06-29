import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { verifyToken } from "@/lib/jwt"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("auth-token")?.value
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const payload = await verifyToken(token)
    if (!payload) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const userId = payload.userId

    // Get user's referral code
    const userResult = await sql`
      SELECT referral_code FROM users WHERE id = ${userId}
    `

    if (userResult.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const referralCode = userResult[0].referral_code || userId

    // Get referral statistics
    const referralStats = await sql`
      SELECT 
        COUNT(*) as total_referrals,
        COUNT(CASE WHEN last_login_at > NOW() - INTERVAL '30 days' THEN 1 END) as active_referrals
      FROM users 
      WHERE referred_by = ${userId}
    `

    // Get earnings statistics
    const earningsStats = await sql`
      SELECT 
        COALESCE(SUM(CASE WHEN status = 'confirmed' THEN amount ELSE 0 END), 0) as total_earnings,
        COALESCE(SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END), 0) as pending_earnings
      FROM referral_earnings 
      WHERE referrer_id = ${userId}
    `

    // Get total payout requests
    const payoutStats = await sql`
      SELECT COALESCE(SUM(amount), 0) as total_payouts
      FROM referral_payout_requests 
      WHERE user_id = ${userId} AND status IN ('approved', 'paid')
    `

    const totalReferrals = Number.parseInt(referralStats[0]?.total_referrals || "0")
    const activeReferrals = Number.parseInt(referralStats[0]?.active_referrals || "0")
    const totalEarnings = Number.parseFloat(earningsStats[0]?.total_earnings || "0")
    const pendingEarnings = Number.parseFloat(earningsStats[0]?.pending_earnings || "0")
    const totalPayouts = Number.parseFloat(payoutStats[0]?.total_payouts || "0")
    const availableBalance = Math.max(0, totalEarnings - totalPayouts)

    // Determine current tier
    let currentTier = "Bronze"
    let nextTierRequirement = 5

    if (totalReferrals >= 50) {
      currentTier = "Diamond"
      nextTierRequirement = 0
    } else if (totalReferrals >= 30) {
      currentTier = "Platinum"
      nextTierRequirement = 50 - totalReferrals
    } else if (totalReferrals >= 15) {
      currentTier = "Gold"
      nextTierRequirement = 30 - totalReferrals
    } else if (totalReferrals >= 5) {
      currentTier = "Silver"
      nextTierRequirement = 15 - totalReferrals
    } else {
      nextTierRequirement = 5 - totalReferrals
    }

    return NextResponse.json({
      totalReferrals,
      activeReferrals,
      totalEarnings,
      pendingEarnings,
      availableBalance,
      currentTier,
      nextTierRequirement,
      referralCode,
    })
  } catch (error) {
    console.error("Error fetching referral stats:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
