import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const ticketId = params.id
    console.log("🎫 API: Getting messages for ticket:", ticketId)

    const messages = await db.getSupportMessages(ticketId)

    console.log("🎫 API: ✅ Found", messages.length, "messages for ticket")

    return NextResponse.json({
      success: true,
      messages: messages || [],
    })
  } catch (error) {
    console.error("🎫 API: Error getting ticket messages:", error)
    return NextResponse.json(
      {
        error: "Failed to get ticket messages",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const ticketId = params.id
    const body = await request.json()
    const { message, is_internal = false, user_name, admin_name } = body

    console.log("🎫 API: Adding message to ticket:", ticketId)

    if (!message || !message.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    const newMessage = await db.createSupportMessage({
      ticket_id: ticketId,
      message: message.trim(),
      is_internal,
      user_name,
      admin_name,
    })

    console.log("🎫 API: ✅ Message added to ticket")

    return NextResponse.json({
      success: true,
      message: newMessage,
    })
  } catch (error) {
    console.error("🎫 API: Error adding message to ticket:", error)
    return NextResponse.json(
      {
        error: "Failed to add message to ticket",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
