import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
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

    return NextResponse.json({
      success: true,
      event,
    })
  } catch (error) {
    console.error("GET /api/events/[id] error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch event",
      },
      { status: 500 },
    )
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const event = await db.updateEvent(params.id, body)

    if (!event) {
      return NextResponse.json(
        {
          success: false,
          error: "Event not found",
        },
        { status: 404 },
      )
    }

    return NextResponse.json({
      success: true,
      event,
    })
  } catch (error) {
    console.error("PUT /api/events/[id] error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to update event",
      },
      { status: 500 },
    )
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const success = await db.deleteEvent(params.id)

    if (!success) {
      return NextResponse.json(
        {
          success: false,
          error: "Event not found",
        },
        { status: 404 },
      )
    }

    return NextResponse.json({
      success: true,
      message: "Event deleted successfully",
    })
  } catch (error) {
    console.error("DELETE /api/events/[id] error:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete event",
      },
      { status: 500 },
    )
  }
}
