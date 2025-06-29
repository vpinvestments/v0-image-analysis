import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { verifyToken } from "@/lib/jwt"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest) {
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
    const { amount, paymentMethod, paymentDetails } = await request.json()

    // Validate input
    if (!amount || !paymentMethod || !paymentDetails) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (amount < 50) {
      return NextResponse.json({ error: "Minimum payout amount is $50" }, { status: 400 })
    }

    // Check user's available balance
    const earningsResult = await sql`
      SELECT COALESCE(SUM(amount), 0) as total_earnings
      FROM referral_earnings 
      WHERE referrer_id = ${userId} AND status = 'confirmed'
    `

    const payoutsResult = await sql`
      SELECT COALESCE(SUM(amount), 0) as total_payouts
      FROM referral_payout_requests 
      WHERE user_id = ${userId} AND status IN ('approved', 'paid')
    `

    const totalEarnings = Number.parseFloat(earningsResult[0]?.total_earnings || "0")
    const totalPayouts = Number.parseFloat(payoutsResult[0]?.total_payouts || "0")
    const availableBalance = totalEarnings - totalPayouts

    if (amount > availableBalance) {
      return NextResponse.json({ error: "Insufficient balance" }, { status: 400 })
    }

    // Check for pending payout requests
    const pendingRequests = await sql`
      SELECT COUNT(*) as pending_count
      FROM referral_payout_requests 
      WHERE user_id = ${userId} AND status = 'pending'
    `

    if (Number.parseInt(pendingRequests[0]?.pending_count || "0") > 0) {
      return NextResponse.json({ error: "You have a pending payout request" }, { status: 400 })
    }

    // Create payout request
    await sql`
      INSERT INTO referral_payout_requests (user_id, amount, status, payment_method, payment_details)
      VALUES (${userId}, ${amount}, 'pending', ${paymentMethod}, ${paymentDetails})
    `

    return NextResponse.json({
      success: true,
      message: "Payout request submitted successfully",
    })
  } catch (error) {
    console.error("Error creating payout request:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
