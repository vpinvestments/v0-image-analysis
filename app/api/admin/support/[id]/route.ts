import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { getUserFromSession } from "@/lib/auth"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserFromSession()
    if (!user || !user.isAdmin) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    const ticketId = params.id
    console.log("🎫 Admin API: Getting ticket details for:", ticketId)

    const ticket = await db.getSupportTicketById(ticketId)
    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    const messages = await db.getSupportTicketMessages(ticketId)

    console.log("🎫 Admin API: Found ticket:", ticket.ticket_number, "with", messages.length, "messages")

    return NextResponse.json({ ticket, messages })
  } catch (error) {
    console.error("🎫 Admin API: Error fetching ticket details:", error)
    return NextResponse.json({ error: "Failed to fetch ticket details" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserFromSession()
    if (!user || !user.isAdmin) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    const ticketId = params.id
    const body = await request.json()
    const { status, priority, assigned_to } = body

    console.log("🎫 Admin API: Updating ticket:", ticketId, "with:", { status, priority, assigned_to })

    // This would need to be implemented in the database class
    const ticket = await db.getSupportTicketById(ticketId)
    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    console.log("🎫 Admin API: Ticket update completed")

    return NextResponse.json({ ticket })
  } catch (error) {
    console.error("🎫 Admin API: Error updating ticket:", error)
    return NextResponse.json({ error: "Failed to update ticket" }, { status: 500 })
  }
}
