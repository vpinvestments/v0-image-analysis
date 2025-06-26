import { type NextRequest, NextResponse } from "next/server"
import { Database } from "@/lib/database"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const { user_id } = body

    if (!user_id) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    const db = Database.getInstance()

    // Check if event exists and has capacity
    const events = await db.query(
      `
      SELECT 
        e.*,
        (SELECT COUNT(*) FROM event_registrations er WHERE er.event_id = e.id) as current_attendees
      FROM events e
      WHERE e.id = $1
    `,
      [params.id],
    )

    if (events.length === 0) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 })
    }

    const event = events[0]

    if (event.max_attendees && event.current_attendees >= event.max_attendees) {
      return NextResponse.json({ error: "Event is full" }, { status: 400 })
    }

    if (event.registration_deadline && new Date() > new Date(event.registration_deadline)) {
      return NextResponse.json({ error: "Registration deadline has passed" }, { status: 400 })
    }

    // Check if user is already registered
    const existingRegistration = await db.query(
      `
      SELECT id FROM event_registrations 
      WHERE event_id = $1 AND user_id = $2
    `,
      [params.id, user_id],
    )

    if (existingRegistration.length > 0) {
      return NextResponse.json({ error: "User is already registered for this event" }, { status: 400 })
    }

    // Register user for event
    const result = await db.query(
      `
      INSERT INTO event_registrations (event_id, user_id)
      VALUES ($1, $2)
      RETURNING *
    `,
      [params.id, user_id],
    )

    // Update attendees count
    await db.query(
      `
      UPDATE events 
      SET attendees_count = (
        SELECT COUNT(*) FROM event_registrations WHERE event_id = $1
      )
      WHERE id = $1
    `,
      [params.id],
    )

    return NextResponse.json(result[0], { status: 201 })
  } catch (error) {
    console.error("Error registering for event:", error)
    return NextResponse.json({ error: "Failed to register for event" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { searchParams } = new URL(request.url)
    const user_id = searchParams.get("user_id")

    if (!user_id) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    const db = Database.getInstance()

    const result = await db.query(
      `
      DELETE FROM event_registrations 
      WHERE event_id = $1 AND user_id = $2
      RETURNING *
    `,
      [params.id, user_id],
    )

    if (result.length === 0) {
      return NextResponse.json({ error: "Registration not found" }, { status: 404 })
    }

    // Update attendees count
    await db.query(
      `
      UPDATE events 
      SET attendees_count = (
        SELECT COUNT(*) FROM event_registrations WHERE event_id = $1
      )
      WHERE id = $1
    `,
      [params.id],
    )

    return NextResponse.json({ message: "Registration cancelled successfully" })
  } catch (error) {
    console.error("Error cancelling registration:", error)
    return NextResponse.json({ error: "Failed to cancel registration" }, { status: 500 })
  }
}
