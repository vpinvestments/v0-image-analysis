import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { getUserFromSession } from "@/lib/auth"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserFromSession()
    if (!user || !user.isAdmin) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    const ticketId = params.id
    const body = await request.json()
    const { message, is_internal = false } = body

    console.log("🎫 Admin API: Adding admin message to ticket:", ticketId)

    if (!message || !message.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    const ticket = await db.getSupportTicketById(ticketId)
    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    const newMessage = await db.addSupportTicketMessage(ticketId, user.id, message.trim(), is_internal, user.name)

    console.log("🎫 Admin API: ✅ Admin message added to ticket:", ticketId)

    return NextResponse.json({ message: newMessage })
  } catch (error) {
    console.error("🎫 Admin API: Error adding admin message:", error)
    return NextResponse.json({ error: "Failed to add message" }, { status: 500 })
  }
}
