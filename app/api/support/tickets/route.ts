import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { getUserFromSession } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromSession()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get user's tickets
    const tickets = await db.getUserSupportTickets(user.id, user.email)

    return NextResponse.json({ tickets })
  } catch (error) {
    console.error("Error fetching user tickets:", error)
    return NextResponse.json({ error: "Failed to fetch tickets" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromSession()
    const body = await request.json()
    const { subject, message, category, priority = "medium", name, email } = body

    if (!subject || !message || !category) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const ticket = await db.createSupportTicket({
      userId: user?.id,
      email: email || user?.email || "",
      name: name || user?.name || "",
      subject,
      message,
      category,
      priority,
    })

    return NextResponse.json({ ticket })
  } catch (error) {
    console.error("Error creating support ticket:", error)
    return NextResponse.json({ error: "Failed to create ticket" }, { status: 500 })
  }
}
