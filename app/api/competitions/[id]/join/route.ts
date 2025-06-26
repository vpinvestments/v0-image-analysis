import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()
    const { userId, username } = body

    if (!userId || !username) {
      return NextResponse.json(
        {
          success: false,
          error: "User ID and username are required",
        },
        { status: 400 },
      )
    }

    // Check if competition exists and is active
    const competition = await sql`
      SELECT * FROM competitions WHERE id = ${params.id}
    `

    if (competition.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Competition not found",
        },
        { status: 404 },
      )
    }

    const comp = competition[0]

    if (comp.status !== "active" && comp.status !== "upcoming") {
      return NextResponse.json(
        {
          success: false,
          error: "Competition is not open for registration",
        },
        { status: 400 },
      )
    }

    // Check if user is already participating
    const existingParticipant = await sql`
      SELECT id FROM competition_participants 
      WHERE competition_id = ${params.id} AND user_id = ${userId}
    `

    if (existingParticipant.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: "You are already participating in this competition",
        },
        { status: 400 },
      )
    }

    // Check if competition is full
    const participantCount = await sql`
      SELECT COUNT(*) as count FROM competition_participants 
      WHERE competition_id = ${params.id}
    `

    if (participantCount[0].count >= comp.max_participants) {
      return NextResponse.json(
        {
          success: false,
          error: "Competition is full",
        },
        { status: 400 },
      )
    }

    // Add participant
    await sql`
      INSERT INTO competition_participants (
        competition_id, user_id, username, avatar, badge, rank, 
        current_return, total_trades, win_rate
      ) VALUES (
        ${params.id}, ${userId}, ${username}, 
        ${`/placeholder.svg?height=40&width=40`}, 
        ${"Trader"}, 
        ${participantCount[0].count + 1}, 
        ${0}, ${0}, ${0}
      )
    `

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
