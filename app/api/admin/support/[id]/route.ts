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

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const ticketId = params.id
    console.log("🎫 Admin API: Getting ticket details for:", ticketId)

    const admin = await getAuthenticatedAdmin(request)
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get ticket details
    const ticket = await db.getSupportTicketById(ticketId)
    if (!ticket) {
      console.log("🎫 Admin API: Ticket not found:", ticketId)
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    // Get ticket messages
    const messages = await db.getSupportTicketMessages(ticketId)

    console.log("🎫 Admin API: ✅ Returning ticket details and", messages.length, "messages")

    return NextResponse.json({
      success: true,
      ticket,
      messages: messages || [],
    })
  } catch (error) {
    console.error("🎫 Admin API: Error getting ticket details:", error)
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

    console.log("🎫 Admin API: Updating ticket status:", ticketId, "to", status)

    const admin = await getAuthenticatedAdmin(request)
    if (!admin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    if (!status) {
      return NextResponse.json({ error: "Status is required" }, { status: 400 })
    }

    const updatedTicket = await db.updateSupportTicketStatus(ticketId, status)
    if (!updatedTicket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    console.log("🎫 Admin API: ✅ Ticket status updated")

    return NextResponse.json({
      success: true,
      ticket: updatedTicket,
    })
  } catch (error) {
    console.error("🎫 Admin API: Error updating ticket status:", error)
    return NextResponse.json(
      {
        error: "Failed to update ticket status",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
