import { type NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { sql } from "@/lib/db"
import { JWT_SECRET, validateEnvironment } from "@/lib/auth-utils"

export async function POST(request: NextRequest) {
  try {
    // Validate environment variables
    validateEnvironment()

    const body = await request.json()
    const { email, password } = body

    // Validate required fields
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 })
    }

    // Find user
    const users = await sql`
      SELECT 
        u.id, u.email, u.password_hash, u.is_active, u.email_verified,
        u.login_attempts, u.locked_until,
        up.first_name, up.last_name, up.avatar_url
      FROM users u
      LEFT JOIN user_profiles up ON u.id = up.user_id
      WHERE u.email = ${email}
    `

    if (users.length === 0) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    const user = users[0]

    // Check if account is locked
    if (user.locked_until && new Date(user.locked_until) > new Date()) {
      return NextResponse.json({ error: "Account is temporarily locked. Please try again later." }, { status: 423 })
    }

    // Check if account is active
    if (!user.is_active) {
      return NextResponse.json({ error: "Account is deactivated. Please contact support." }, { status: 403 })
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash)

    if (!isValidPassword) {
      // Increment login attempts
      const newAttempts = (user.login_attempts || 0) + 1
      const lockUntil = newAttempts >= 5 ? new Date(Date.now() + 15 * 60 * 1000) : null // 15 minutes

      await sql`
        UPDATE users 
        SET login_attempts = ${newAttempts}, locked_until = ${lockUntil}
        WHERE id = ${user.id}
      `

      // Log failed login attempt
      await sql`
        SELECT log_audit_event(
          ${user.id}::uuid,
          'login_failed',
          'auth',
          'Failed login attempt',
          ${request.ip || "127.0.0.1"}::inet,
          ${request.headers.get("user-agent") || "Unknown"},
          'user',
          ${user.id}::text,
          null,
          ${JSON.stringify({ reason: "invalid_password", attempts: newAttempts })}::jsonb,
          '{}'::jsonb,
          false
        )
      `

      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 })
    }

    // Reset login attempts on successful login
    await sql`
      UPDATE users 
      SET login_attempts = 0, locked_until = null, last_login = CURRENT_TIMESTAMP
      WHERE id = ${user.id}
    `

    // Generate JWT token
    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
      },
      JWT_SECRET,
      { expiresIn: "7d" },
    )

    // Create session
    const sessionToken = `sess_${Math.random().toString(36).substring(2)}`
    await sql`
      INSERT INTO user_sessions (
        user_id, session_token, ip_address, user_agent, device_type, expires_at
      ) VALUES (
        ${user.id}, ${sessionToken}, ${request.ip || "127.0.0.1"}::inet,
        ${request.headers.get("user-agent") || "Unknown"}, 'desktop',
        CURRENT_TIMESTAMP + INTERVAL '7 days'
      )
    `

    // Log successful login
    await sql`
      SELECT log_audit_event(
        ${user.id}::uuid,
        'login_success',
        'auth',
        'User logged in successfully',
        ${request.ip || "127.0.0.1"}::inet,
        ${request.headers.get("user-agent") || "Unknown"},
        'user',
        ${user.id}::text,
        null,
        '{}'::jsonb,
        '{}'::jsonb,
        true
      )
    `

    const response = NextResponse.json({
      success: true,
      message: "Login successful",
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        avatar: user.avatar_url,
        emailVerified: user.email_verified,
      },
    })

    // Set HTTP-only cookie
    response.cookies.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 days
    })

    return response
  } catch (error) {
    console.error("Login error details:", {
      error: error instanceof Error ? error.message : error,
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString(),
    })
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
