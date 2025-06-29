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
    console.log("📋 API: Getting ticket details for:", ticketId)

    const ticket = await db.getSupportTicketById(ticketId)
    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    // Check if user owns this ticket
    if (ticket.user_id !== user.id && ticket.email !== user.email) {
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    const messages = await db.getSupportTicketMessages(ticketId)

    console.log("📋 API: Found ticket:", ticket.ticket_number, "with", messages.length, "messages")

    return NextResponse.json({ ticket, messages })
  } catch (error) {
    console.error("📋 API: Error fetching ticket details:", error)
    return NextResponse.json({ error: "Failed to fetch ticket details" }, { status: 500 })
  }
}
