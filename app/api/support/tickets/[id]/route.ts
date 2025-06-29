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
    console.log("🎫 API: Getting ticket details for:", ticketId, "User:", user.email)

    // Get the ticket
    const ticket = await db.getSupportTicketById(ticketId)
    if (!ticket) {
      console.log("🎫 API: Ticket not found:", ticketId)
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    // Check if user owns this ticket or is admin
    if (ticket.user_id !== user.id && ticket.email !== user.email && !user.isAdmin) {
      console.log("🎫 API: Access denied for ticket:", ticketId, "User:", user.email)
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    // Get messages for this ticket
    const messages = await db.getSupportTicketMessages(ticketId)

    console.log("🎫 API: ✅ Returning ticket details:", ticket.ticket_number, "with", messages.length, "messages")

    return NextResponse.json({ ticket, messages })
  } catch (error) {
    console.error("🎫 API: Error fetching ticket details:", error)
    return NextResponse.json({ error: "Failed to fetch ticket details" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserFromSession()
    if (!user || !user.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const ticketId = params.id
    const body = await request.json()
    const { status, assignedTo } = body

    console.log("🎫 API: Admin updating ticket:", ticketId, "Status:", status, "Assigned to:", assignedTo)

    // Update ticket status/assignment (admin only)
    // This would be implemented in the database layer
    // For now, return success

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("🎫 API: Error updating ticket:", error)
    return NextResponse.json({ error: "Failed to update ticket" }, { status: 500 })
  }
}
