import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { sign } from "jsonwebtoken"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest) {
  console.log("🔐 LOGIN API: Starting login request...")

  try {
    const { email, password } = await request.json()
    console.log("🔐 LOGIN API: Login attempt for:", email)

    if (!email || !password) {
      console.log("🔐 LOGIN API: ❌ Missing email or password")
      return NextResponse.json({ success: false, error: "Email and password are required" }, { status: 400 })
    }

    // Find user by email
    console.log("🔐 LOGIN API: Querying database for user...")
    const users = await sql`
      SELECT id, email, name, password, first_name, last_name, 
             investment_experience, risk_tolerance, kyc_status, kyc_data, 
             created_at, is_admin
      FROM users 
      WHERE email = ${email.toLowerCase()}
    `

    console.log("🔐 LOGIN API: Database query result:", {
      userCount: users.length,
      foundUser: users.length > 0,
    })

    if (users.length === 0) {
      console.log("🔐 LOGIN API: ❌ User not found")
      return NextResponse.json({ success: false, error: "Invalid email or password" }, { status: 401 })
    }

    const user = users[0]
    console.log("🔐 LOGIN API: Found user:", {
      id: user.id,
      email: user.email,
      name: user.name,
      hasPassword: !!user.password,
      isAdmin: user.is_admin,
      kycStatus: user.kyc_status,
    })

    // Simple password comparison (in production, use bcrypt)
    console.log("🔐 LOGIN API: Verifying password...")
    const isValidPassword = user.password === password
    console.log("🔐 LOGIN API: Password verification result:", isValidPassword)

    if (!isValidPassword) {
      console.log("🔐 LOGIN API: ❌ Invalid password")
      return NextResponse.json({ success: false, error: "Invalid email or password" }, { status: 401 })
    }

    // Generate JWT token
    console.log("🔐 LOGIN API: Generating JWT token...")
    const token = sign(
      {
        userId: user.id,
        email: user.email,
        isAdmin: user.is_admin || false,
      },
      process.env.JWT_SECRET || "fallback-secret",
      { expiresIn: "7d" },
    )

    // Prepare user data for response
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

    console.log("🔐 LOGIN API: ✅ Login successful for:", user.email)
    console.log("🔐 LOGIN API: User data being returned:", {
      id: userData.id,
      email: userData.email,
      name: userData.name,
      isAdmin: userData.isAdmin,
      kycStatus: userData.kycStatus,
    })

    return NextResponse.json({
      success: true,
      token,
      user: userData,
    })
  } catch (error) {
    console.error("🔐 LOGIN API: ❌ Login error:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
