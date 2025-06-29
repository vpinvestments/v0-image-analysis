import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { getUserFromSession } from "@/lib/auth"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserFromSession()
    if (!user || !(await db.isAdmin(user.id))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { message, isInternal = false } = body

    if (!message?.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    const newMessage = await db.addSupportTicketMessage(
      params.id,
      null, // Admin messages don't have user_id
      message,
      isInternal,
      user.name || user.email,
    )

    // Update ticket status to in_progress if it was open
    const ticket = await db.getSupportTicketById(params.id)
    if (ticket?.status === "open") {
      await db.updateSupportTicket(params.id, { status: "in_progress" })
    }

    return NextResponse.json({ message: newMessage })
  } catch (error) {
    console.error("Error adding admin message:", error)
    return NextResponse.json({ error: "Failed to add message" }, { status: 500 })
  }
}
