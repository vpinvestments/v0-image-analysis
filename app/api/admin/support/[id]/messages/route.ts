import { type NextRequest, NextResponse } from "next/server"
import { getSupportMessages, createSupportMessage, getSupportTicketById } from "@/lib/database"
import { getUserFromRequest } from "@/lib/jwt"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = getUserFromRequest(request)

    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    const messages = await getSupportMessages(params.id)

    // Admins can see all messages including internal ones
    return NextResponse.json({ messages })
  } catch (error) {
    console.error("Error fetching admin support messages:", error)
    return NextResponse.json({ error: "Failed to fetch support messages" }, { status: 500 })
  }
}

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = getUserFromRequest(request)

    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    const body = await request.json()
    const { message, is_internal } = body

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // Check if ticket exists
    const ticket = await getSupportTicketById(params.id)
    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    const newMessage = await createSupportMessage({
      ticket_id: params.id,
      message,
      is_internal: is_internal || false,
      admin_name: "Support Team",
    })

    return NextResponse.json({ message: newMessage }, { status: 201 })
  } catch (error) {
    console.error("Error creating admin support message:", error)
    return NextResponse.json({ error: "Failed to create support message" }, { status: 500 })
  }
}
