import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    console.log("🎫 Admin: Fetching all support tickets...")

    // Get all support tickets for admin view
    const tickets = await db.getAllSupportTickets()

    console.log("🎫 Admin: Found", tickets?.length || 0, "tickets")

    return NextResponse.json({
      success: true,
      tickets: tickets || [],
    })
  } catch (error) {
    console.error("🎫 Admin: Error fetching support tickets:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch support tickets",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log("🎫 Admin: Creating support ticket:", body)

    const { subject, message, category, priority, name, email, user_id } = body

    if (!subject || !message || !category || !name || !email) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 })
    }

    const ticket = await db.createSupportTicket({
      subject,
      message,
      category,
      priority: priority || "medium",
      name,
      email,
      user_id,
    })

    console.log("🎫 Admin: ✅ Support ticket created:", ticket.ticket_number)

    return NextResponse.json({
      success: true,
      ticket,
    })
  } catch (error) {
    console.error("🎫 Admin: Error creating support ticket:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to create support ticket",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
