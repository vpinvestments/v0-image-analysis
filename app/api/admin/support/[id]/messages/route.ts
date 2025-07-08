import { type NextRequest, NextResponse } from "next/server"
import { Database } from "@/lib/database"
import { getUserFromSession } from "@/lib/auth"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserFromSession()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { message, isInternal = false } = body

    const db = Database.getInstance()

    const result = await db.query(
      `INSERT INTO support_ticket_messages (ticket_id, user_id, message, is_internal)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [params.id, user.id, message, isInternal],
    )

    return NextResponse.json({ message: result[0] })
  } catch (error) {
    console.error("Error adding message:", error)
    return NextResponse.json({ error: "Failed to add message" }, { status: 500 })
  }
}
