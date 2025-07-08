import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"
import { sql } from "@/lib/db"
import { JWT_SECRET, validateEnvironment } from "@/lib/auth-utils"

export async function GET(request: NextRequest) {
  try {
    validateEnvironment()

    const token = request.cookies.get("auth-token")?.value

    if (!token) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
    }

    const decoded = jwt.verify(token, JWT_SECRET) as any

    // Get user data
    const users = await sql`
      SELECT 
        u.id, u.email, u.email_verified, u.last_login, u.created_at,
        up.first_name, up.last_name, up.phone, up.company, up.avatar_url, up.timezone,
        us.plan_name, us.status as subscription_status, us.current_period_end,
        au.total_calls as api_calls_this_month, au.monthly_limit as api_monthly_limit
      FROM users u
      LEFT JOIN user_profiles up ON u.id = up.user_id
      LEFT JOIN user_subscriptions us ON u.id = us.user_id
      LEFT JOIN api_usage au ON u.id = au.user_id AND au.month_year = DATE_TRUNC('month', CURRENT_DATE)
      WHERE u.id = ${decoded.userId}
    `

    if (users.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const user = users[0]

    // Get unread notifications count
    const notificationCount = await sql`
      SELECT COUNT(*) as count 
      FROM user_notifications 
      WHERE user_id = ${user.id} AND read_at IS NULL
    `

    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        phone: user.phone,
        company: user.company,
        avatar: user.avatar_url,
        timezone: user.timezone,
        emailVerified: user.email_verified,
        lastLogin: user.last_login,
        joinDate: user.created_at,
        plan: user.plan_name,
        subscriptionStatus: user.subscription_status,
        subscriptionEnd: user.current_period_end,
        apiCalls: user.api_calls_this_month || 0,
        apiLimit: user.api_monthly_limit || 1000,
        unreadNotifications: Number.parseInt(notificationCount[0].count),
      },
    })
  } catch (error) {
    console.error("Auth check error details:", {
      error: error instanceof Error ? error.message : error,
      stack: error instanceof Error ? error.stack : undefined,
      timestamp: new Date().toISOString(),
    })
    return NextResponse.json({ error: "Invalid token" }, { status: 401 })
  }
}
