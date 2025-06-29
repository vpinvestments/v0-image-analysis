import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { getUserFromSession } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromSession()
    if (!user) {
      console.log("🎫 API: No authenticated user found")
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    console.log("🎫 API: Getting support tickets for user:", user.id, user.email)

    // Get user's tickets
    const tickets = await db.getUserSupportTickets(user.id, user.email)

    console.log("🎫 API: Found", tickets.length, "tickets for user")

    return NextResponse.json({ tickets })
  } catch (error) {
    console.error("🎫 API: Error fetching user tickets:", error)
    return NextResponse.json({ error: "Failed to fetch tickets" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromSession()
    const body = await request.json()
    const { subject, message, category, priority = "medium", name, email } = body

    console.log("🎫 API: Creating support ticket:", { subject, category, priority, user: user?.email })

    if (!subject || !message || !category) {
      console.log("🎫 API: Missing required fields")
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Allow both authenticated and unauthenticated users to create tickets
    const ticketData = {
      userId: user?.id,
      email: email || user?.email || "",
      name: name || user?.name || "",
      subject,
      message,
      category,
      priority,
    }

    if (!ticketData.email || !ticketData.name) {
      console.log("🎫 API: Missing email or name")
      return NextResponse.json({ error: "Email and name are required" }, { status: 400 })
    }

    const ticket = await db.createSupportTicket(ticketData)

    console.log("🎫 API: ✅ Support ticket created:", ticket.ticket_number)

    return NextResponse.json({ ticket })
  } catch (error) {
    console.error("🎫 API: Error creating support ticket:", error)
    return NextResponse.json({ error: "Failed to create ticket" }, { status: 500 })
  }
}
