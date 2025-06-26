import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const { userId, username } = body

    if (!userId || !username) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields",
        },
        { status: 400 },
      )
    }

    const db = getDatabase()

    // Check if competition exists and is active
    const competition = await db.getCompetitionById(params.id)
    if (!competition) {
      return NextResponse.json(
        {
          success: false,
          error: "Competition not found",
        },
        { status: 404 },
      )
    }

    if (competition.status !== "active" && competition.status !== "upcoming") {
      return NextResponse.json(
        {
          success: false,
          error: "Competition is not accepting new participants",
        },
        { status: 400 },
      )
    }

    if (competition.participants >= competition.maxParticipants) {
      return NextResponse.json(
        {
          success: false,
          error: "Competition is full",
        },
        { status: 400 },
      )
    }

    // Check if user is already participating
    const existingParticipant = await db.getCompetitionParticipant(params.id, userId)
    if (existingParticipant) {
      return NextResponse.json(
        {
          success: false,
          error: "You are already participating in this competition",
        },
        { status: 400 },
      )
    }

    // Add participant
    await db.addCompetitionParticipant({
      competitionId: params.id,
      userId,
      username,
      avatar: "/placeholder.svg?height=40&width=40",
    })

    // Update participant count
    await db.updateCompetitionParticipantCount(params.id)

    return NextResponse.json({
      success: true,
      message: "Successfully joined the competition!",
    })
  } catch (error) {
    console.error("Error joining competition:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to join competition",
      },
      { status: 500 },
    )
  }
}
