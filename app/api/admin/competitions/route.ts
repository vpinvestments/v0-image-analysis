import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const db = getDatabase()
    const competitions = await db.getAllCompetitions()

    return NextResponse.json({
      success: true,
      competitions,
    })
  } catch (error) {
    console.error("Error fetching admin competitions:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch competitions",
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
      status,
      startDate,
      endDate,
      maxParticipants,
      prizePool,
      entryFee,
      category,
      difficulty,
      rules,
      prizes,
    } = body

    // Validate required fields
    if (!title || !description || !startDate || !endDate || !maxParticipants || !prizePool || !entryFee) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing required fields",
        },
        { status: 400 },
      )
    }

    const db = getDatabase()

    // Calculate duration
    const start = new Date(startDate)
    const end = new Date(endDate)
    const diffTime = Math.abs(end.getTime() - start.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    const duration = `${diffDays} days`

    const competition = await db.createCompetition({
      title,
      description,
      status: status || "upcoming",
      startDate,
      endDate,
      maxParticipants: Number.parseInt(maxParticipants),
      prizePool: Number.parseFloat(prizePool),
      entryFee: Number.parseFloat(entryFee),
      duration,
      category: category || "General Trading",
      difficulty: difficulty || "Intermediate",
      rules: rules || [],
      prizes: prizes || [],
    })

    return NextResponse.json({
      success: true,
      competition,
      message: "Competition created successfully",
    })
  } catch (error) {
    console.error("Error creating competition:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to create competition",
      },
      { status: 500 },
    )
  }
}
