import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { getUserFromSession } from "@/lib/auth"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserFromSession()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get ticket details
    const ticket = await db.getSupportTicketById(params.id)
    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    // Check if user owns this ticket
    if (ticket.user_id !== user.id && ticket.email !== user.email) {
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    // Get ticket messages
    const messages = await db.getSupportTicketMessages(params.id)
    // Filter out internal messages for regular users
    const publicMessages = messages.filter((msg) => !msg.is_internal)

    return NextResponse.json({
      ticket,
      messages: publicMessages,
    })
  } catch (error) {
    console.error("Error fetching ticket details:", error)
    return NextResponse.json({ error: "Failed to fetch ticket details" }, { status: 500 })
  }
}
