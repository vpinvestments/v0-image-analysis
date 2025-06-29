import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { getUserFromSession } from "@/lib/auth"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserFromSession()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { message } = body

    if (!message?.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // Verify user owns this ticket
    const ticket = await db.getSupportTicketById(params.id)
    if (!ticket || (ticket.user_id !== user.id && ticket.email !== user.email)) {
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    // Add message (not internal since it's from user)
    const newMessage = await db.addSupportTicketMessage(params.id, user.id, message, false)

    // Update ticket status to open if it was resolved
    if (ticket.status === "resolved" || ticket.status === "closed") {
      await db.updateSupportTicket(params.id, { status: "open" })
    }

    return NextResponse.json({ message: newMessage })
  } catch (error) {
    console.error("Error adding message:", error)
    return NextResponse.json({ error: "Failed to add message" }, { status: 500 })
  }
}
