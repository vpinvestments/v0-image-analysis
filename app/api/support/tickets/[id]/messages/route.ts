import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { getUserFromSession } from "@/lib/auth"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserFromSession()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const ticketId = params.id
    const body = await request.json()
    const { message } = body

    console.log("📋 API: Adding message to ticket:", ticketId)

    if (!message || !message.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // Verify user owns this ticket
    const ticket = await db.getSupportTicketById(ticketId)
    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    if (ticket.user_id !== user.id && ticket.email !== user.email) {
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    const ticketMessage = await db.addSupportTicketMessage(ticketId, user.id, message.trim())

    console.log("📋 API: ✅ Message added to ticket:", ticketId)

    return NextResponse.json({ message: ticketMessage })
  } catch (error) {
    console.error("📋 API: Error adding ticket message:", error)
    return NextResponse.json({ error: "Failed to add message" }, { status: 500 })
  }
}
