import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { getUserFromSession } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromSession()
    if (!user || !user.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const priority = searchParams.get("priority")

    console.log("🔧 Admin API: Getting all support tickets with filters:", { status, priority })

    // For now, return mock data since we don't have admin-specific methods yet
    const tickets = []
    const statistics = {
      total_tickets: 0,
      open_tickets: 0,
      in_progress_tickets: 0,
      resolved_tickets: 0,
      closed_tickets: 0,
      urgent_tickets: 0,
      high_priority_tickets: 0,
      avg_resolution_time_hours: 0,
    }

    const categories = [
      { id: "account", name: "Account Issues", is_active: true, sort_order: 1 },
      { id: "trading", name: "Trading Support", is_active: true, sort_order: 2 },
      { id: "payments", name: "Payments & Billing", is_active: true, sort_order: 3 },
      { id: "technical", name: "Technical Issues", is_active: true, sort_order: 4 },
      { id: "security", name: "Security Concerns", is_active: true, sort_order: 5 },
      { id: "general", name: "General Inquiry", is_active: true, sort_order: 6 },
    ]

    return NextResponse.json({
      tickets,
      statistics,
      categories,
    })
  } catch (error) {
    console.error("🔧 Admin API: Error fetching support data:", error)
    return NextResponse.json({ error: "Failed to fetch support data" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromSession()
    if (!user || !user.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { email, name, subject, message, category = "general", priority = "medium" } = body

    console.log("🔧 Admin API: Creating support ticket:", { subject, category, priority })

    const ticket = await db.createSupportTicket({
      email,
      name,
      subject,
      message,
      category,
      priority,
    })

    console.log("🔧 Admin API: ✅ Support ticket created:", ticket.ticket_number)

    return NextResponse.json({ ticket })
  } catch (error) {
    console.error("🔧 Admin API: Error creating support ticket:", error)
    return NextResponse.json({ error: "Failed to create support ticket" }, { status: 500 })
  }
}
