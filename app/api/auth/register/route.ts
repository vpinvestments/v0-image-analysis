import { type NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { sql } from "@/lib/db"
import { JWT_SECRET, validateEnvironment } from "@/lib/auth-utils"

export async function POST(request: NextRequest) {
  try {
    validateEnvironment()

    const body = await request.json()
    const { firstName, lastName, email, phone, company, password } = body

    // Validate required fields
    if (!firstName || !lastName || !email || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // Validate password strength
    if (password.length < 8) {
      return NextResponse.json({ error: "Password must be at least 8 characters long" }, { status: 400 })
    }

    // Check if user already exists
    const existingUser = await sql`
      SELECT id FROM users WHERE email = ${email}
    `

    if (existingUser.length > 0) {
      return NextResponse.json({ error: "User already exists with this email" }, { status: 409 })
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12)

    // Create user
    const newUser = await sql`
      INSERT INTO users (email, password_hash, email_verified, is_active)
      VALUES (${email}, ${passwordHash}, false, true)
      RETURNING id, email, created_at
    `

    const userId = newUser[0].id

    // Create user profile
    await sql`
      INSERT INTO user_profiles (
        user_id, first_name, last_name, phone, company, timezone, language, country
      ) VALUES (
        ${userId}, ${firstName}, ${lastName}, ${phone || null}, ${company || null}, 
        'UTC', 'en', 'US'
      )
    `

    // Create default preferences
    await sql`
      INSERT INTO user_preferences (user_id) VALUES (${userId})
    `

    // Create starter subscription
    await sql`
      INSERT INTO user_subscriptions (
        user_id, plan_name, plan_type, status, amount, currency,
        current_period_start, current_period_end
      ) VALUES (
        ${userId}, 'starter', 'monthly', 'active', 0.00, 'USD',
        CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + INTERVAL '1 month'
      )
    `

    // Create API usage record
    await sql`
      INSERT INTO api_usage (user_id, month_year, monthly_limit)
      VALUES (${userId}, DATE_TRUNC('month', CURRENT_DATE), 1000)
    `

    // Log registration event
    await sql`
      SELECT log_audit_event(
        ${userId}::uuid,
        'user_registered',
        'auth',
        'User registered successfully',
        ${request.ip || "127.0.0.1"}::inet,
        ${request.headers.get("user-agent") || "Unknown"},
        'user',
        ${userId}::text,
        null,
        ${JSON.stringify({ email, plan: "starter" })}::jsonb,
        '{}'::jsonb,
        true
      )
    `

    // Create welcome notification
    await sql`
      INSERT INTO user_notifications (user_id, type, title, message, priority, category)
      VALUES (
        ${userId}, 'system', 'Welcome to VP Investments!', 
        'Your account has been created successfully. Start exploring our AI-powered trading tools!',
        'medium', 'welcome'
      )
    `

    // Generate JWT token
    const token = jwt.sign({ userId, email }, JWT_SECRET, { expiresIn: "7d" })

    // Create session
    const sessionToken = `sess_${Math.random().toString(36).substring(2)}`
    await sql`
      INSERT INTO user_sessions (
        user_id, session_token, ip_address, user_agent, device_type, expires_at
      ) VALUES (
        ${userId}, ${sessionToken}, ${request.ip || "127.0.0.1"}::inet,
        ${request.headers.get("user-agent") || "Unknown"}, 'desktop',
        CURRENT_TIMESTAMP + INTERVAL '7 days'
      )
    `

    const response = NextResponse.json({
      success: true,
      message: "Account created successfully",
      user: {
        id: userId,
        email,
        firstName,
        lastName,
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
    console.error("Registration error details:", {
      error: error instanceof Error ? error.message : error,
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString(),
    })
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
