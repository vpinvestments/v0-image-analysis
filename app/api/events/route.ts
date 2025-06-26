import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get("type")
    const status = searchParams.get("status")
    const category = searchParams.get("category")

    let events = await db.getAllEvents()

    // Apply filters
    if (type) {
      events = events.filter((event) => event.type === type)
    }
    if (status) {
      events = events.filter((event) => event.status === status)
    }
    if (category) {
      events = events.filter((event) => event.category === category)
    }

    return NextResponse.json({
      success: true,
      events,
    })
  } catch (error) {
    console.error("GET /api/events error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch events",
      },
      { status: 500 },
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      title,
      description,
      type,
      status,
      dateEvent,
      timeEvent,
      duration,
      timezone,
      maxAttendees,
      price,
      speaker,
      topics,
      level,
      language,
      category,
      recording,
      materials,
      createdBy,
    } = body

    // Validation
    if (
      !title ||
      !description ||
      !type ||
      !dateEvent ||
      !timeEvent ||
      !duration ||
      !maxAttendees ||
      !speaker?.name ||
      !speaker?.title ||
      !speaker?.company ||
      !level ||
      !category ||
      !createdBy
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields",
        },
        { status: 400 },
      )
    }

    const event = await db.createEvent({
      title,
      description,
      type,
      status: status || "upcoming",
      dateEvent,
      timeEvent,
      duration,
      timezone: timezone || "UTC",
      attendees: 0,
      maxAttendees: Number.parseInt(maxAttendees),
      price: Number.parseFloat(price) || 0,
      speaker: {
        name: speaker.name,
        avatar: speaker.avatar,
        title: speaker.title,
        company: speaker.company,
        bio: speaker.bio,
      },
      topics: topics || [],
      level,
      language: language || "English",
      category,
      recording: recording || { available: false },
      materials: materials || {},
      createdBy,
    })

    return NextResponse.json({
      success: true,
      event,
    })
  } catch (error) {
    console.error("POST /api/events error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to create event",
      },
      { status: 500 },
    )
  }
}
