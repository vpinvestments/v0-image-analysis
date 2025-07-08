import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"
import { sql } from "@/lib/db"
import { JWT_SECRET, validateEnvironment } from "@/lib/auth-utils"

export async function POST(request: NextRequest) {
  try {
    validateEnvironment()

    const token = request.cookies.get("auth-token")?.value

    if (token) {
      try {
        const decoded = jwt.verify(token, JWT_SECRET) as any

        // Deactivate all sessions for this user
        await sql`
          UPDATE user_sessions 
          SET is_active = false 
          WHERE user_id = ${decoded.userId}
        `

        // Log logout event
        await sql`
          SELECT log_audit_event(
            ${decoded.userId}::uuid,
            'logout',
            'auth',
            'User logged out',
            ${request.ip || "127.0.0.1"}::inet,
            ${request.headers.get("user-agent") || "Unknown"},
            'user',
            ${decoded.userId}::text,
            null,
            '{}'::jsonb,
            '{}'::jsonb,
            true
          )
        `
      } catch (error) {
        console.error("Token verification error during logout:", error)
      }
    }

    const response = NextResponse.json({
      success: true,
      message: "Logged out successfully",
    })

    // Clear the auth cookie
    response.cookies.set("auth-token", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 0,
    })

    return response
  } catch (error) {
    console.error("Logout error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
