import { type NextRequest, NextResponse } from "next/server"
import { Database } from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const db = Database.getInstance()

    // Get ticket details
    const ticketResult = await db.query(
      `SELECT 
        st.*,
        u.name as user_name,
        assigned_user.name as assigned_to_name
       FROM support_tickets st
       LEFT JOIN users u ON st.user_id = u.id
       LEFT JOIN users assigned_user ON st.assigned_to = assigned_user.id
       WHERE st.id = $1`,
      [params.id],
    )

    if (ticketResult.length === 0) {
      return NextResponse.json({ error: "Ticket not found" }, { status: 404 })
    }

    // Get ticket messages
    const messages = await db.query(
      `SELECT 
        stm.*,
        u.name as user_name
       FROM support_ticket_messages stm
       LEFT JOIN users u ON stm.user_id = u.id
       WHERE stm.ticket_id = $1
       ORDER BY stm.created_at ASC`,
      [params.id],
    )

    return NextResponse.json({
      ticket: ticketResult[0],
      messages,
    })
  } catch (error) {
    console.error("Error fetching ticket details:", error)
    return NextResponse.json({ error: "Failed to fetch ticket details" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const { status, priority, assigned_to } = body

    const db = Database.getInstance()

    const updates: string[] = []
    const values: any[] = []
    let paramCount = 1

    if (status) {
      updates.push(`status = $${paramCount}`)
      values.push(status)
      paramCount++

      // Set resolved_at when status changes to resolved
      if (status === "resolved") {
        updates.push(`resolved_at = NOW()`)
      }
      // Set closed_at when status changes to closed
      if (status === "closed") {
        updates.push(`closed_at = NOW()`)
      }
    }

    if (priority) {
      updates.push(`priority = $${paramCount}`)
      values.push(priority)
      paramCount++
    }

    if (assigned_to !== undefined) {
      updates.push(`assigned_to = $${paramCount}`)
      values.push(assigned_to || null)
      paramCount++
    }

    updates.push(`updated_at = NOW()`)
    values.push(params.id)

    const query = `
      UPDATE support_tickets 
      SET ${updates.join(", ")}
      WHERE id = $${paramCount}
      RETURNING *
    `

    const result = await db.query(query, values)

    return NextResponse.json({ ticket: result[0] })
  } catch (error) {
    console.error("Error updating ticket:", error)
    return NextResponse.json({ error: "Failed to update ticket" }, { status: 500 })
  }
}
