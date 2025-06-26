import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { verifyToken } from "@/lib/jwt"

const sql = neon(process.env.DATABASE_URL!)

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded || decoded.email !== "admin@vpinvestments.com") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const eventData = await request.json()

    const [event] = await sql`
      UPDATE events 
      SET 
        title = ${eventData.title},
        description = ${eventData.description},
        event_type = ${eventData.eventType},
        event_date = ${eventData.eventDate},
        max_attendees = ${eventData.maxAttendees},
        speaker_name = ${eventData.speakerName || null},
        speaker_bio = ${eventData.speakerBio || null},
        speaker_avatar = ${eventData.speakerAvatar || null},
        location = ${eventData.location || null},
        is_online = ${eventData.isOnline || false},
        updated_at = NOW()
      WHERE id = ${params.id}
      RETURNING *
    `

    if (!event) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 })
    }

    return NextResponse.json({ event })
  } catch (error) {
    console.error("Error updating event:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded || decoded.email !== "admin@vpinvestments.com") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    // Delete event registrations first
    await sql`DELETE FROM event_registrations WHERE event_id = ${params.id}`

    // Delete the event
    const [deletedEvent] = await sql`
      DELETE FROM events WHERE id = ${params.id} RETURNING *
    `

    if (!deletedEvent) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Event deleted successfully" })
  } catch (error) {
    console.error("Error deleting event:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
