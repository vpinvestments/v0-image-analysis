import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const ticketId = params.id
    const body = await request.json()
    const { message, is_internal = true, admin_name = "Support Team" } = body

    console.log("🎫 Admin API: Adding admin message to ticket:", ticketId)

    if (!message || !message.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    const newMessage = await db.createSupportMessage({
      ticket_id: ticketId,
      message: message.trim(),
      is_internal: is_internal,
      admin_name: admin_name,
    })

    console.log("🎫 Admin API: ✅ Admin message added to ticket")

    return NextResponse.json({
      success: true,
      message: newMessage,
    })
  } catch (error) {
    console.error("🎫 Admin API: Error adding admin message:", error)
    return NextResponse.json(
      {
        error: "Failed to add admin message",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
