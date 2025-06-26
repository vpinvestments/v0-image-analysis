import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { verifyToken } from "@/lib/jwt"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: Request) {
  try {
    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded || decoded.email !== "admin@vpinvestments.com") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const events = await sql`
      SELECT 
        e.*,
        COUNT(er.id) as attendees_count
      FROM events e
      LEFT JOIN event_registrations er ON e.id = er.event_id
      GROUP BY e.id
      ORDER BY e.created_at DESC
    `

    return NextResponse.json({ events })
  } catch (error) {
    console.error("Error fetching events:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: Request) {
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
      INSERT INTO events (
        title, description, event_type, event_date, 
        max_attendees, speaker_name, speaker_bio, 
        speaker_avatar, location, is_online, created_by
      )
      VALUES (
        ${eventData.title}, ${eventData.description}, ${eventData.eventType},
        ${eventData.eventDate}, ${eventData.maxAttendees}, ${eventData.speakerName || null},
        ${eventData.speakerBio || null}, ${eventData.speakerAvatar || null}, 
        ${eventData.location || null}, ${eventData.isOnline || false}, ${decoded.userId}
      )
      RETURNING *
    `

    return NextResponse.json({ event })
  } catch (error) {
    console.error("Error creating event:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
