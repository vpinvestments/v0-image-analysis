import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

async function getAuthenticatedUser(request: NextRequest) {
  try {
    const cookieToken = request.cookies.get("token")?.value
    const authHeader = request.headers.get("authorization")
    const headerToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null
    const token = cookieToken || headerToken

    if (!token) return null

    const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64").toString())
    const user = await db.getUserById(payload.id)
    return user
  } catch (error) {
    console.error("🎫 API: Auth error:", error)
    return null
  }
}

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    console.log("🎫 API: GET /api/support/tickets/[id]")

    const user = await getAuthenticatedUser(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const ticketId = params.id
    console.log("🎫 API: Getting ticket details for:", ticketId, "User:", user.email)

    const ticket = await db.getSupportTicketById(ticketId)
    if (!ticket) {
      console.log("🎫 API: Ticket not found:", ticketId)
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    if (ticket.user_id !== user.id && ticket.email !== user.email && !user.isAdmin) {
      console.log("🎫 API: Access denied for ticket:", ticketId, "User:", user.email)
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    const messages = await db.getSupportTicketMessages(ticketId)

    console.log("🎫 API: ✅ Returning ticket details:", ticket.ticket_number, "with", messages.length, "messages")

    return NextResponse.json({ ticket, messages })
  } catch (error) {
    console.error("🎫 API: Error fetching ticket details:", error)
    return NextResponse.json({ error: "Failed to fetch ticket details" }, { status: 500 })
  }
}
