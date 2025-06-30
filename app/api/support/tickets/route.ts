import { type NextRequest, NextResponse } from "next/server"
import { createSupportTicket, getSupportTickets } from "@/lib/database"
import { getUserFromRequest } from "@/lib/jwt"

export async function GET(request: NextRequest) {
  try {
    const user = getUserFromRequest(request)

    // Get tickets for authenticated user or all tickets if admin
    const tickets = await getSupportTickets(user?.userId)

    return NextResponse.json({ tickets })
  } catch (error) {
    console.error("Error fetching support tickets:", error)
    return NextResponse.json({ error: "Failed to fetch support tickets" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, name, subject, message, category, priority } = body

    // Validate required fields
    if (!email || !name || !subject || !message || !category) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Get user from token if available
    const user = getUserFromRequest(request)

    const ticket = await createSupportTicket({
      email,
      name,
      subject,
      message,
      category,
      priority: priority || "medium",
      user_id: user?.userId,
    })

    return NextResponse.json({ ticket }, { status: 201 })
  } catch (error) {
    console.error("Error creating support ticket:", error)
    return NextResponse.json({ error: "Failed to create support ticket" }, { status: 500 })
  }
}
