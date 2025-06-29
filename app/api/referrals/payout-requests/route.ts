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

    // Get user's payout requests
    const payoutRequests = await sql`
      SELECT 
        id,
        amount,
        status,
        created_at as requested_at,
        processed_at,
        notes
      FROM referral_payout_requests 
      WHERE user_id = ${userId}
      ORDER BY created_at DESC
    `

    const formattedRequests = payoutRequests.map((request) => ({
      id: request.id.toString(),
      amount: Number.parseFloat(request.amount),
      status: request.status,
      requestedAt: request.requested_at,
      processedAt: request.processed_at,
      notes: request.notes,
    }))

    return NextResponse.json(formattedRequests)
  } catch (error) {
    console.error("Error fetching payout requests:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
