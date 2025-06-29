import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const ticketId = params.id
    console.log("🎫 API: Getting ticket details for:", ticketId)

    const ticket = await db.getSupportTicketById(ticketId)
    if (!ticket) {
      console.log("🎫 API: Ticket not found:", ticketId)
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    const messages = await db.getSupportMessages(ticketId)

    console.log("🎫 API: ✅ Found ticket:", ticket.ticket_number, "with", messages.length, "messages")

    return NextResponse.json({
      success: true,
      ticket,
      messages: messages || [],
    })
  } catch (error) {
    console.error("🎫 API: Error getting ticket details:", error)
    return NextResponse.json(
      {
        error: "Failed to get ticket details",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const ticketId = params.id
    const body = await request.json()
    const { status } = body

    console.log("🎫 API: Updating ticket status:", ticketId, "to", status)

    if (!status) {
      return NextResponse.json({ error: "Status is required" }, { status: 400 })
    }

    const updatedTicket = await db.updateSupportTicketStatus(ticketId, status)
    if (!updatedTicket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    console.log("🎫 API: ✅ Ticket status updated")

    return NextResponse.json({
      success: true,
      ticket: updatedTicket,
    })
  } catch (error) {
    console.error("🎫 API: Error updating ticket status:", error)
    return NextResponse.json(
      {
        error: "Failed to update ticket status",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
