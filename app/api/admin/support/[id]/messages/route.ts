import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { verifyToken } from "@/lib/jwt"

async function getAuthenticatedAdmin(request: NextRequest) {
  try {
    const cookieToken = request.cookies.get("token")?.value
    const authHeader = request.headers.get("authorization")
    const headerToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null
    const token = cookieToken || headerToken

    if (!token) return null

    const payload = await verifyToken(token)
    if (!payload) return null

    const user = await db.getUserById(payload.id)
    if (user && user.isAdmin) {
      return user
    }

    return null
  } catch (error) {
    console.error("🎫 Admin API: Auth error:", error)
    return null
  }
}

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const ticketId = params.id
    const body = await request.json()
    const { message, is_internal = true, admin_name = "Support Team" } = body

    console.log("🎫 Admin API: Adding admin message to ticket:", ticketId)
    console.log("🎫 Admin API: Message data:", { message: message?.substring(0, 50), is_internal, admin_name })

    const admin = await getAuthenticatedAdmin(request)
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    if (!message || !message.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // Check if ticket exists
    const ticket = await db.getSupportTicketById(ticketId)
    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    const messageData = {
      ticketId: ticketId,
      message: message.trim(),
      isInternal: is_internal,
      adminName: admin_name,
    }

    const newMessage = await db.createSupportMessage(messageData)

    console.log("🎫 Admin API: ✅ Admin message added to ticket:", newMessage.id)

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
