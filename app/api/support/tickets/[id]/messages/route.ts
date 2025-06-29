import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { getUserFromSession } from "@/lib/auth"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserFromSession()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const ticketId = params.id
    console.log("🎫 API: Getting messages for ticket:", ticketId, "User:", user.email)

    // Verify user has access to this ticket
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

    return NextResponse.json({ messages })
  } catch (error) {
    console.error("🎫 API: Error fetching ticket messages:", error)
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 })
  }
}

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserFromSession()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const ticketId = params.id
    const body = await request.json()
    const { message } = body

    console.log("🎫 API: Adding message to ticket:", ticketId, "User:", user.email)

    if (!message || !message.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // Verify user has access to this ticket
    const ticket = await db.getSupportTicketById(ticketId)
    if (!ticket) {
      console.log("🎫 API: Ticket not found:", ticketId)
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    if (ticket.user_id !== user.id && ticket.email !== user.email && !user.isAdmin) {
      console.log("🎫 API: Access denied for ticket:", ticketId, "User:", user.email)
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    // Add message
    const ticketMessage = await db.addSupportTicketMessage(
      ticketId,
      user.id,
      message.trim(),
      false, // not internal
      user.isAdmin ? user.name : undefined,
    )

    console.log("🎫 API: ✅ Message added to ticket:", ticketId)

    return NextResponse.json({ message: ticketMessage })
  } catch (error) {
    console.error("🎫 API: Error adding message to ticket:", error)
    return NextResponse.json({ error: "Failed to add message" }, { status: 500 })
  }
}
