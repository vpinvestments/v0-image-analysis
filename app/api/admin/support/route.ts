import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { getUserFromSession } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromSession()
    if (!user || !(await db.isAdmin(user.id))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const priority = searchParams.get("priority")
    const limit = Number.parseInt(searchParams.get("limit") || "50")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    const filters: any = {}
    if (status && status !== "all") filters.status = status
    if (priority && priority !== "all") filters.priority = priority

    const tickets = await db.getAllSupportTickets(limit, offset, filters)
    const statistics = await db.getSupportStatistics()

    return NextResponse.json({ tickets, statistics })
  } catch (error) {
    console.error("Error fetching support data:", error)
    return NextResponse.json({ error: "Failed to fetch support data" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, name, subject, message, category = "general", priority = "medium" } = body

    const user = await getUserFromSession()
    if (!user || !(await db.isAdmin(user.id))) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const result = await db.query(
      `INSERT INTO support_tickets (email, name, subject, message, category, priority)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [email, name, subject, message, category, priority],
    )

    return NextResponse.json({ ticket: result[0] })
  } catch (error) {
    console.error("Error creating support ticket:", error)
    return NextResponse.json({ error: "Failed to create support ticket" }, { status: 500 })
  }
}
