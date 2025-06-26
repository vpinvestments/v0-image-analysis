import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const competitionId = Number.parseInt(params.id)
    const body = await request.json()
    const { userId, username } = body

    if (!userId || !username) {
      return NextResponse.json({ success: false, error: "User ID and username are required" }, { status: 400 })
    }

    // Check if competition exists and is active
    const competition = await sql`
      SELECT * FROM competitions 
      WHERE id = ${competitionId} AND status = 'active'
    `

    if (competition.length === 0) {
      return NextResponse.json({ success: false, error: "Competition not found or not active" }, { status: 404 })
    }

    // Check if user is already participating
    const existingParticipant = await sql`
      SELECT * FROM competition_participants 
      WHERE competition_id = ${competitionId} AND user_id = ${userId}
    `

    if (existingParticipant.length > 0) {
      return NextResponse.json({ success: false, error: "Already participating in this competition" }, { status: 400 })
    }

    // Check if competition is full
    const participantCount = await sql`
      SELECT COUNT(*) as count FROM competition_participants 
      WHERE competition_id = ${competitionId}
    `

    if (participantCount[0].count >= competition[0].max_participants) {
      return NextResponse.json({ success: false, error: "Competition is full" }, { status: 400 })
    }

    // Add participant
    await sql`
      INSERT INTO competition_participants (
        competition_id, user_id, username, avatar
      ) VALUES (
        ${competitionId}, ${userId}, ${username}, '/placeholder.svg?height=40&width=40'
      )
    `

    // Update competition participant count
    await sql`
      UPDATE competitions 
      SET participants = participants + 1 
      WHERE id = ${competitionId}
    `

    return NextResponse.json({
      success: true,
      message: "Successfully joined the competition!",
    })
  } catch (error) {
    console.error("Error joining competition:", error)
    return NextResponse.json({ success: false, error: "Failed to join competition" }, { status: 500 })
  }
}
