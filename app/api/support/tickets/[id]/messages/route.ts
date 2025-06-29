import { type NextRequest, NextResponse } from "next/server"
import { getSupportMessages, createSupportMessage, getSupportTicketById } from "@/lib/database"
import { getUserFromRequest } from "@/lib/jwt"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = getUserFromRequest(request)

    // Check if user has access to this ticket
    const ticket = await getSupportTicketById(params.id)
    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    if (!user?.isAdmin && ticket.user_id !== user?.userId) {
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    const messages = await getSupportMessages(params.id)

    // Filter internal messages for non-admin users
    const filteredMessages = user?.isAdmin ? messages : messages.filter((msg) => !msg.is_internal)

    return NextResponse.json({ messages: filteredMessages })
  } catch (error) {
    console.error("Error fetching support messages:", error)
    return NextResponse.json({ error: "Failed to fetch support messages" }, { status: 500 })
  }
}

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = getUserFromRequest(request)
    const body = await request.json()
    const { message, is_internal } = body

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // Check if user has access to this ticket
    const ticket = await getSupportTicketById(params.id)
    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    if (!user?.isAdmin && ticket.user_id !== user?.userId) {
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    // Only admins can create internal messages
    const isInternal = user?.isAdmin ? is_internal || false : false

    const newMessage = await createSupportMessage({
      ticket_id: params.id,
      message,
      is_internal: isInternal,
      user_id: user?.userId,
      user_name: user?.isAdmin ? undefined : ticket.name,
      admin_name: user?.isAdmin ? "Support Team" : undefined,
    })

    return NextResponse.json({ message: newMessage }, { status: 201 })
  } catch (error) {
    console.error("Error creating support message:", error)
    return NextResponse.json({ error: "Failed to create support message" }, { status: 500 })
  }
}
