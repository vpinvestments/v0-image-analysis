import { type NextRequest, NextResponse } from "next/server"
import { Database } from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const db = Database.getInstance()

    const events = await db.query(
      `
      SELECT 
        e.*,
        u.name as creator_name,
        (SELECT COUNT(*) FROM event_registrations er WHERE er.event_id = e.id) as current_attendees
      FROM events e
      LEFT JOIN users u ON e.created_by = u.id
      WHERE e.id = $1
    `,
      [params.id],
    )

    if (events.length === 0) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 })
    }

    return NextResponse.json(events[0])
  } catch (error) {
    console.error("Error fetching event:", error)
    return NextResponse.json({ error: "Failed to fetch event" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const {
      title,
      description,
      type,
      status,
      start_date,
      end_date,
      timezone,
      location,
      is_online,
      max_attendees,
      registration_required,
      registration_deadline,
      price,
      currency,
      speaker_name,
      speaker_bio,
      speaker_avatar,
      topics,
      skill_level,
      meeting_url,
      meeting_password,
      image_url,
      tags,
    } = body

    const db = Database.getInstance()

    const result = await db.query(
      `
      UPDATE events SET
        title = COALESCE($1, title),
        description = COALESCE($2, description),
        type = COALESCE($3, type),
        status = COALESCE($4, status),
        start_date = COALESCE($5, start_date),
        end_date = COALESCE($6, end_date),
        timezone = COALESCE($7, timezone),
        location = COALESCE($8, location),
        is_online = COALESCE($9, is_online),
        max_attendees = COALESCE($10, max_attendees),
        registration_required = COALESCE($11, registration_required),
        registration_deadline = COALESCE($12, registration_deadline),
        price = COALESCE($13, price),
        currency = COALESCE($14, currency),
        speaker_name = COALESCE($15, speaker_name),
        speaker_bio = COALESCE($16, speaker_bio),
        speaker_avatar = COALESCE($17, speaker_avatar),
        topics = COALESCE($18, topics),
        skill_level = COALESCE($19, skill_level),
        meeting_url = COALESCE($20, meeting_url),
        meeting_password = COALESCE($21, meeting_password),
        image_url = COALESCE($22, image_url),
        tags = COALESCE($23, tags),
        updated_at = CURRENT_TIMESTAMP
      WHERE id = $24
      RETURNING *
    `,
      [
        title,
        description,
        type,
        status,
        start_date,
        end_date,
        timezone,
        location,
        is_online,
        max_attendees,
        registration_required,
        registration_deadline,
        price,
        currency,
        speaker_name,
        speaker_bio,
        speaker_avatar,
        topics,
        skill_level,
        meeting_url,
        meeting_password,
        image_url,
        tags,
        params.id,
      ],
    )

    if (result.length === 0) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 })
    }

    return NextResponse.json(result[0])
  } catch (error) {
    console.error("Error updating event:", error)
    return NextResponse.json({ error: "Failed to update event" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const db = Database.getInstance()

    const result = await db.query(
      `
      DELETE FROM events WHERE id = $1 RETURNING id
    `,
      [params.id],
    )

    if (result.length === 0) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Event deleted successfully" })
  } catch (error) {
    console.error("Error deleting event:", error)
    return NextResponse.json({ error: "Failed to delete event" }, { status: 500 })
  }
}
