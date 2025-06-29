import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { verifyToken } from "@/lib/jwt"

async function getAuthenticatedUser(request: NextRequest) {
  try {
    const cookieToken = request.cookies.get("token")?.value
    const authHeader = request.headers.get("authorization")
    const headerToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null
    const token = cookieToken || headerToken

    if (!token) {
      console.log("🎫 API: No token found")
      return null
    }

    const payload = await verifyToken(token)
    if (!payload) {
      console.log("🎫 API: Invalid token")
      return null
    }

    const user = await db.getUserById(payload.id)
    if (user) {
      console.log("🎫 API: ✅ User authenticated:", user.email)
      return user
    }

    return null
  } catch (error) {
    console.error("🎫 API: Auth error:", error)
    return null
  }
}

export async function GET(request: NextRequest) {
  try {
    console.log("🎫 API: GET /api/support/tickets")

    const user = await getAuthenticatedUser(request)
    if (!user) {
      console.log("🎫 API: Unauthorized access attempt")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    console.log("🎫 API: Getting tickets for user:", user.email, "ID:", user.id)

    const tickets = await db.getUserSupportTickets(user.id, user.email)

    console.log("🎫 API: ✅ Returning", tickets.length, "tickets")

    return NextResponse.json({
      success: true,
      tickets: tickets || [],
    })
  } catch (error) {
    console.error("🎫 API: Error getting support tickets:", error)
    return NextResponse.json(
      {
        error: "Failed to get support tickets",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log("🎫 API: POST /api/support/tickets")

    const body = await request.json()
    const { subject, message, category, priority, name, email } = body

    console.log("🎫 API: Creating support ticket:", { subject, category, priority, name, email })

    if (!subject || !message || !category || !name || !email) {
      console.log("🎫 API: Missing required fields")
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Try to get authenticated user (optional for ticket creation)
    const user = await getAuthenticatedUser(request)

    const ticketData = {
      userId: user?.id,
      email,
      name,
      subject,
      message,
      category,
      priority: priority || "medium",
    }

    const ticket = await db.createSupportTicket(ticketData)

    console.log("🎫 API: ✅ Support ticket created:", ticket.ticket_number)

    return NextResponse.json({
      success: true,
      ticket,
    })
  } catch (error) {
    console.error("🎫 API: Error creating support ticket:", error)
    return NextResponse.json(
      {
        error: "Failed to create support ticket",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
