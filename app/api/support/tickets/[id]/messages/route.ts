import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { getUserFromSession } from "@/lib/auth"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserFromSession()
    if (!user) {
      console.log("🎫 Messages API: No authenticated user found")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const ticketId = params.id
    console.log("🎫 Messages API: Getting messages for ticket:", ticketId, "User:", user.email)

    // Get the ticket first to verify ownership
    const ticket = await db.getSupportTicketById(ticketId)
    if (!ticket) {
      console.log("🎫 Messages API: Ticket not found:", ticketId)
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    // Check if user owns this ticket or is admin
    if (ticket.user_id !== user.id && ticket.email !== user.email && !user.isAdmin) {
      console.log("🎫 Messages API: Access denied for ticket:", ticketId, "User:", user.email)
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    // Get messages for this ticket
    const messages = await db.getSupportTicketMessages(ticketId)

    console.log("🎫 Messages API: ✅ Returning", messages.length, "messages for ticket:", ticket.ticket_number)

    return NextResponse.json({ messages })
  } catch (error) {
    console.error("🎫 Messages API: Error fetching messages:", error)
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 })
  }
}

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserFromSession()
    if (!user) {
      console.log("🎫 Messages API: No authenticated user found")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const ticketId = params.id
    const body = await request.json()
    const { message, isInternal = false } = body

    console.log("🎫 Messages API: Adding message to ticket:", ticketId, "User:", user.email)

    if (!message || !message.trim()) {
      console.log("🎫 Messages API: Empty message")
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // Get the ticket first to verify ownership
    const ticket = await db.getSupportTicketById(ticketId)
    if (!ticket) {
      console.log("🎫 Messages API: Ticket not found:", ticketId)
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    // Check if user owns this ticket or is admin
    if (ticket.user_id !== user.id && ticket.email !== user.email && !user.isAdmin) {
      console.log("🎫 Messages API: Access denied for ticket:", ticketId, "User:", user.email)
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    // Create the message
    const messageData = {
      ticketId,
      message: message.trim(),
      isInternal: user.isAdmin ? isInternal : false,
      userId: user.id,
      userName: user.name,
      adminName: user.isAdmin ? user.name : null,
    }

    const newMessage = await db.createSupportMessage(messageData)

    // Update ticket status if needed
    if (ticket.status === "waiting_customer" && !user.isAdmin) {
      // Customer replied, change status back to open
      await db.updateSupportTicketStatus(ticketId, "open")
    } else if (ticket.status === "open" && user.isAdmin) {
      // Admin replied, change status to in_progress
      await db.updateSupportTicketStatus(ticketId, "in_progress")
    }

    console.log("🎫 Messages API: ✅ Message added to ticket:", ticket.ticket_number)

    return NextResponse.json({ message: newMessage })
  } catch (error) {
    console.error("🎫 Messages API: Error adding message:", error)
    return NextResponse.json({ error: "Failed to add message" }, { status: 500 })
  }
}
