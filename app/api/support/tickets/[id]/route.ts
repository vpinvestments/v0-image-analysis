import { type NextRequest, NextResponse } from "next/server"
import { getSupportTicketById, updateSupportTicket, deleteSupportTicket } from "@/lib/database"
import { getUserFromRequest } from "@/lib/jwt"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const ticket = await getSupportTicketById(params.id)

    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    // Check if user has access to this ticket
    const user = getUserFromRequest(request)
    if (!user?.isAdmin && ticket.user_id !== user?.userId) {
      return NextResponse.json({ error: "Access denied" }, { status: 403 })
    }

    return NextResponse.json({ ticket })
  } catch (error) {
    console.error("Error fetching support ticket:", error)
    return NextResponse.json({ error: "Failed to fetch support ticket" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = getUserFromRequest(request)

    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    const body = await request.json()
    const { status, priority, assigned_to } = body

    const updates: any = {}
    if (status) updates.status = status
    if (priority) updates.priority = priority
    if (assigned_to !== undefined) updates.assigned_to = assigned_to

    const ticket = await updateSupportTicket(params.id, updates)

    if (!ticket) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    return NextResponse.json({ ticket })
  } catch (error) {
    console.error("Error updating support ticket:", error)
    return NextResponse.json({ error: "Failed to update support ticket" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = getUserFromRequest(request)

    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    const success = await deleteSupportTicket(params.id)

    if (!success) {
      return NextResponse.json({ error: "Failed to delete ticket" }, { status: 500 })
    }

    return NextResponse.json({ message: "Ticket deleted successfully" })
  } catch (error) {
    console.error("Error deleting support ticket:", error)
    return NextResponse.json({ error: "Failed to delete support ticket" }, { status: 500 })
  }
}
