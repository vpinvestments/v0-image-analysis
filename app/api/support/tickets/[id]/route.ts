import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { verifyToken } from "@/lib/jwt"

async function getAuthenticatedUser(request: NextRequest) {
  try {
    const cookieToken = request.cookies.get("token")?.value
    const authHeader = request.headers.get("authorization")
    const headerToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null
    const token = cookieToken || headerToken

    if (!token) return null

    const payload = await verifyToken(token)
    if (!payload) return null

    const user = await db.getUserById(payload.id)
    return user
  } catch (error) {
    console.error("🎫 API: Auth error:", error)
    return null
  }
}

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const ticketId = params.id
    console.log("🎫 API: Getting ticket details for:", ticketId)

    const user = await getAuthenticatedUser(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get ticket details
    const ticket = await db.getSupportTicketById(ticketId)
    if (!ticket) {
      console.log("🎫 API: Ticket not found:", ticketId)
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    // Check if user has access to this ticket
    if (ticket.user_id !== user.id && ticket.email !== user.email && !user.isAdmin) {
      console.log("🎫 API: Access denied for ticket:", ticketId, "User:", user.email)
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    // Get ticket messages
    const messages = await db.getSupportTicketMessages(ticketId)

    console.log("🎫 API: ✅ Returning ticket details and", messages.length, "messages")

    return NextResponse.json({
      success: true,
      ticket,
      messages: messages || [],
    })
  } catch (error) {
    console.error("🎫 API: Error getting ticket details:", error)
    return NextResponse.json(
      {
        error: "Failed to get ticket details",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
