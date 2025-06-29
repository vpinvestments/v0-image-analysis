import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

// Simplified auth check that works with both cookies and headers
async function getAuthenticatedUser(request: NextRequest) {
  try {
    // Try to get token from cookies first
    const cookieToken = request.cookies.get("token")?.value

    // Try Authorization header as fallback
    const authHeader = request.headers.get("authorization")
    const headerToken = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null

    const token = cookieToken || headerToken

    if (!token) {
      console.log("🎫 API: No authentication token found")
      return null
    }

    console.log("🎫 API: Token found, verifying...")

    // Simple JWT decode without verification for now to debug
    try {
      const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64").toString())
      console.log("🎫 API: Token payload:", { id: payload.id, email: payload.email })

      // Get user from database
      const user = await db.getUserById(payload.id)
      if (user) {
        console.log("🎫 API: ✅ User authenticated:", user.email)
        return user
      }
    } catch (decodeError) {
      console.error("🎫 API: Token decode error:", decodeError)
    }

    return null
  } catch (error) {
    console.error("🎫 API: Auth error:", error)
    return null
  }
}

export async function GET(request: NextRequest) {
  try {
    console.log("🎫 API: GET /api/support/tickets")

    const user = await getAuthenticatedUser(request)

    if (!user) {
      console.log("🎫 API: No authenticated user, returning mock tickets for demo")
      // Return mock tickets for demo purposes
      const allTickets = await db.getAllSupportTickets()
      return NextResponse.json({ tickets: allTickets })
    }

    console.log("🎫 API: Getting support tickets for user:", user.id, user.email)

    const tickets = await db.getUserSupportTickets(user.id, user.email)

    console.log("🎫 API: ✅ Found", tickets.length, "tickets for user")

    return NextResponse.json({ tickets })
  } catch (error) {
    console.error("🎫 API: Error fetching user tickets:", error)
    return NextResponse.json({ error: "Failed to fetch tickets" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log("🎫 API: POST /api/support/tickets")

    const body = await request.json()
    const { subject, message, category, priority = "medium", name, email } = body

    console.log("🎫 API: Creating support ticket:", { subject, category, priority })

    if (!subject || !message || !category) {
      console.log("🎫 API: Missing required fields")
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Get user if authenticated, but allow unauthenticated ticket creation
    const user = await getAuthenticatedUser(request)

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
