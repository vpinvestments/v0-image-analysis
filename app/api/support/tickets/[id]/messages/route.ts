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
    console.log("🎫 API: Getting messages for ticket:", ticketId)

    const user = await getAuthenticatedUser(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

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
    console.log("🎫 API: ✅ Returning", messages.length, "messages for ticket:", ticketId)

    return NextResponse.json({
      success: true,
      messages: messages || [],
    })
  } catch (error) {
    console.error("🎫 API: Error fetching ticket messages:", error)
    return NextResponse.json(
      {
        error: "Failed to fetch messages",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const ticketId = params.id
    const body = await request.json()
    const { message } = body

    console.log("🎫 API: Adding message to ticket:", ticketId)

    const user = await getAuthenticatedUser(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    if (!message || !message.trim()) {
      console.log("🎫 API: Empty message")
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    const ticket = await db.getSupportTicketById(ticketId)
    if (!ticket) {
      console.log("🎫 API: Ticket not found:", ticketId)
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    if (ticket.user_id !== user.id && ticket.email !== user.email && !user.isAdmin) {
      console.log("🎫 API: Access denied for ticket:", ticketId, "User:", user.email)
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    const messageData = {
      ticketId,
      message: message.trim(),
      isInternal: false,
      userId: user.id,
      userName: user.name,
    }

    const newMessage = await db.createSupportMessage(messageData)

    console.log("🎫 API: ✅ Message added to ticket:", ticket.ticket_number)

    return NextResponse.json({
      success: true,
      message: newMessage,
    })
  } catch (error) {
    console.error("🎫 API: Error adding message to ticket:", error)
    return NextResponse.json(
      {
        error: "Failed to add message",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
