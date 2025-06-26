import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const { userId, email, name } = body

    if (!email || !name) {
      return NextResponse.json(
        {
          success: false,
          error: "Email and name are required",
        },
        { status: 400 },
      )
    }

    // Check if event exists and has capacity
    const event = await db.getEventById(params.id)
    if (!event) {
      return NextResponse.json(
        {
          success: false,
          error: "Event not found",
        },
        { status: 404 },
      )
    }

    if (event.attendees >= event.maxAttendees) {
      return NextResponse.json(
        {
          success: false,
          error: "Event is full",
        },
        { status: 400 },
      )
    }

    const registration = await db.registerForEvent(params.id, userId, email, name)

    return NextResponse.json({
      success: true,
      registration,
      message: "Successfully registered for event",
    })
  } catch (error) {
    if (error.message?.includes("Already registered")) {
      return NextResponse.json(
        {
          success: false,
          error: "Already registered for this event",
        },
        { status: 400 },
      )
    }

    console.error("POST /api/events/[id]/register error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to register for event",
      },
      { status: 500 },
    )
  }
}
