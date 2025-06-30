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

    // Get user's referrals with earnings
    const referrals = await sql`
      SELECT 
        u.id,
        u.email,
        u.name,
        u.created_at as joined_at,
        CASE 
          WHEN u.last_login_at > NOW() - INTERVAL '30 days' THEN 'active'
          ELSE 'inactive'
        END as status,
        COALESCE(SUM(re.amount), 0) as earnings
      FROM users u
      LEFT JOIN referral_earnings re ON u.id = re.referred_user_id AND re.referrer_id = ${userId}
      WHERE u.referred_by = ${userId}
      GROUP BY u.id, u.email, u.name, u.created_at, u.last_login_at
      ORDER BY u.created_at DESC
    `

    const formattedReferrals = referrals.map((referral) => ({
      id: referral.id,
      email: referral.email,
      name: referral.name,
      joinedAt: referral.joined_at,
      status: referral.status,
      earnings: Number.parseFloat(referral.earnings || "0"),
    }))

    return NextResponse.json(formattedReferrals)
  } catch (error) {
    console.error("Error fetching user referrals:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
