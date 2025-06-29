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
    console.log("🎫 API: Getting ticket details for:", ticketId)

    // Get ticket details
    const ticket = await db.getSupportTicketById(ticketId)
    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    // Verify user owns this ticket or is admin
    if (ticket.user_id !== user.id && ticket.email !== user.email && !user.isAdmin) {
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    // Get ticket messages
    const messages = await db.getSupportTicketMessages(ticketId)

    console.log("🎫 API: Found ticket:", ticket.ticket_number, "with", messages.length, "messages")

    return NextResponse.json({ ticket, messages })
  } catch (error) {
    console.error("🎫 API: Error fetching ticket details:", error)
    return NextResponse.json({ error: "Failed to fetch ticket details" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserFromSession()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const ticketId = params.id
    const body = await request.json()
    const { status, priority, assigned_to } = body

    console.log("🎫 API: Updating ticket:", ticketId, "with:", { status, priority, assigned_to })

    // Only admins can update ticket status/priority/assignment
    if (!user.isAdmin) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    // Get current ticket
    const ticket = await db.getSupportTicketById(ticketId)
    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    // Update ticket (this would need to be implemented in the database class)
    // For now, return the ticket as-is
    console.log("🎫 API: Ticket update requested but not implemented yet")

    return NextResponse.json({ ticket })
  } catch (error) {
    console.error("🎫 API: Error updating ticket:", error)
    return NextResponse.json({ error: "Failed to update ticket" }, { status: 500 })
  }
}
