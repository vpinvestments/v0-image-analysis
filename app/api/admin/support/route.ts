import { type NextRequest, NextResponse } from "next/server"
import { Database } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const priority = searchParams.get("priority")

    const db = Database.getInstance()

    // Get tickets with filters
    let query = `
      SELECT 
        st.*,
        u.name as user_name,
        assigned_user.name as assigned_to_name,
        (SELECT COUNT(*) FROM support_ticket_messages WHERE ticket_id = st.id) as message_count
      FROM support_tickets st
      LEFT JOIN users u ON st.user_id = u.id
      LEFT JOIN users assigned_user ON st.assigned_to = assigned_user.id
      WHERE 1=1
    `
    const params: any[] = []

    if (status && status !== "all") {
      query += ` AND st.status = $${params.length + 1}`
      params.push(status)
    }

    if (priority && priority !== "all") {
      query += ` AND st.priority = $${params.length + 1}`
      params.push(priority)
    }

    query += ` ORDER BY st.created_at DESC`

    const tickets = await db.query(query, params)

    // Get statistics
    const statsQuery = `
      SELECT 
        COUNT(*) as total_tickets,
        COUNT(*) FILTER (WHERE status = 'open') as open_tickets,
        COUNT(*) FILTER (WHERE status = 'in_progress') as in_progress_tickets,
        COUNT(*) FILTER (WHERE status = 'resolved') as resolved_tickets,
        COUNT(*) FILTER (WHERE status = 'closed') as closed_tickets,
        COUNT(*) FILTER (WHERE priority = 'urgent') as urgent_tickets,
        COUNT(*) FILTER (WHERE priority = 'high') as high_priority_tickets,
        AVG(EXTRACT(EPOCH FROM (resolved_at - created_at))/3600) FILTER (WHERE resolved_at IS NOT NULL) as avg_resolution_time_hours
      FROM support_tickets
    `

    const statsResult = await db.query(statsQuery)
    const statistics = statsResult[0] || {
      total_tickets: 0,
      open_tickets: 0,
      in_progress_tickets: 0,
      resolved_tickets: 0,
      closed_tickets: 0,
      urgent_tickets: 0,
      high_priority_tickets: 0,
      avg_resolution_time_hours: 0,
    }

    // Get categories
    const categories = await db.query(`
      SELECT * FROM support_categories 
      WHERE is_active = true 
      ORDER BY sort_order, name
    `)

    return NextResponse.json({
      tickets,
      statistics,
      categories,
    })
  } catch (error) {
    console.error("Error fetching support data:", error)
    return NextResponse.json({ error: "Failed to fetch support data" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, name, subject, message, category = "general", priority = "medium" } = body

    const db = Database.getInstance()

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
