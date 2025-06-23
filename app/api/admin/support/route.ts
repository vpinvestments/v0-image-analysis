import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { verifyAuth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const limit = Number.parseInt(searchParams.get("limit") || "50")
    const offset = Number.parseInt(searchParams.get("offset") || "0")
    const status = searchParams.get("status") || undefined
    const priority = searchParams.get("priority") || undefined

    const tickets = await db.getAllSupportTickets(limit, offset, status, priority)
    const statistics = await db.getSupportStatistics()
    const categories = await db.getSupportCategories()

    return NextResponse.json({
      tickets,
      statistics,
      categories,
      pagination: {
        limit,
        offset,
        hasMore: tickets.length === limit,
      },
    })
  } catch (error) {
    console.error("Support API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { email, name, subject, message, category, priority, userId } = body

    if (!email || !name || !subject || !message || !category) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const ticket = await db.createSupportTicket({
      userId,
      email,
      name,
      subject,
      message,
      category,
      priority,
    })

    return NextResponse.json({ ticket })
  } catch (error) {
    console.error("Create support ticket error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
