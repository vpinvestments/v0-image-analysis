import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: Request, { params }: { params: { userId: string } }) {
  try {
    const { userId } = params

    // Get user's referral stats
    const referralStats = await sql`
      SELECT 
        COUNT(*) as total_referrals,
        SUM(total_commission) as total_commissions,
        SUM(pending_commission) as pending_commissions,
        AVG(commission_rate) as commission_rate
      FROM referrals
      WHERE referrer_id = ${userId}
    `

    // Get or create referral code
    let referralCode = await sql`
      SELECT referral_code FROM user_referral_codes 
      WHERE user_id = ${userId}
    `

    if (referralCode.length === 0) {
      const code = `VP${userId}`
      await sql`
        INSERT INTO user_referral_codes (user_id, referral_code)
        VALUES (${userId}, ${code})
      `
      referralCode = [{ referral_code: code }]
    }

    // Determine tier based on referral count
    const totalReferrals = referralStats[0]?.total_referrals || 0
    let tier = "Basic"
    let commissionRate = 10

    if (totalReferrals >= 50) {
      tier = "Elite"
      commissionRate = 30
    } else if (totalReferrals >= 11) {
      tier = "Premium"
      commissionRate = 20
    }

    return NextResponse.json({
      totalReferrals: Number.parseInt(totalReferrals),
      totalCommissions: Number.parseFloat(referralStats[0]?.total_commissions || 0),
      pendingCommissions: Number.parseFloat(referralStats[0]?.pending_commissions || 0),
      referralCode: referralCode[0].referral_code,
      tier,
      commissionRate,
    })
  } catch (error) {
    console.error("Error fetching user referral stats:", error)
    return NextResponse.json({ error: "Failed to fetch referral stats" }, { status: 500 })
  }
}
