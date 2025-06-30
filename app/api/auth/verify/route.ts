import { type NextRequest, NextResponse } from "next/server"
import { verify } from "jsonwebtoken"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  console.log("🔐 VERIFY API: Starting token verification...")

  try {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      console.log("🔐 VERIFY API: ❌ No valid authorization header")
      return NextResponse.json({ success: false, error: "No authorization header" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    console.log("🔐 VERIFY API: Extracted token, length:", token.length)

    // Verify JWT token
    const decoded = verify(token, process.env.JWT_SECRET || "fallback-secret") as any
    console.log("🔐 VERIFY API: Token decoded:", {
      userId: decoded.userId,
      email: decoded.email,
      isAdmin: decoded.isAdmin,
    })

    // Get fresh user data from database
    const users = await sql`
      SELECT id, email, name, first_name, last_name, 
             investment_experience, risk_tolerance, kyc_status, kyc_data, 
             created_at, is_admin
      FROM users 
      WHERE id = ${decoded.userId}
    `

    if (users.length === 0) {
      console.log("🔐 VERIFY API: ❌ User not found in database")
      return NextResponse.json({ success: false, error: "User not found" }, { status: 404 })
    }

    const user = users[0]
    const userData = {
      id: user.id,
      email: user.email,
      name: user.name,
      firstName: user.first_name,
      lastName: user.last_name,
      investmentExperience: user.investment_experience,
      riskTolerance: user.risk_tolerance,
      kycStatus: user.kyc_status,
      kycData: user.kyc_data,
      createdAt: user.created_at,
      isAdmin: user.is_admin || false,
    }

    console.log("🔐 VERIFY API: ✅ Token verification successful for:", user.email)

    return NextResponse.json({
      success: true,
      user: userData,
    })
  } catch (error) {
    console.error("🔐 VERIFY API: ❌ Token verification failed:", error)
    return NextResponse.json({ success: false, error: "Invalid token" }, { status: 401 })
  }
}
