import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { verifyToken } from "@/lib/jwt"

async function getAuthenticatedAdmin(request: NextRequest) {
  try {
    const cookieToken = request.cookies.get("token")?.value
    const authHeader = request.headers.get("authorization")
    const headerToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null
    const token = cookieToken || headerToken

    if (!token) return null

    const payload = await verifyToken(token)
    if (!payload) return null

    const user = await db.getUserById(payload.id)
    if (user && user.isAdmin) {
      return user
    }

    return null
  } catch (error) {
    console.error("🎫 Admin API: Auth error:", error)
    return null
  }
}

export async function GET(request: NextRequest) {
  try {
    console.log("🎫 Admin API: Getting all support tickets")

    const admin = await getAuthenticatedAdmin(request)
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const tickets = await db.getAllSupportTickets()

    console.log("🎫 Admin API: ✅ Returning", tickets.length, "tickets")

    return NextResponse.json({
      success: true,
      tickets: tickets || [],
    })
  } catch (error) {
    console.error("🎫 Admin API: Error getting support tickets:", error)
    return NextResponse.json(
      {
        error: "Failed to get support tickets",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
