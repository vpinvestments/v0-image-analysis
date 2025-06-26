import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const db = getDatabase()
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

    return NextResponse.json({
      success: true,
      competition,
    })
  } catch (error) {
    console.error("Error fetching competition:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch competition",
      },
      { status: 500 },
    )
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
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

    const db = getDatabase()

    // Calculate duration if dates are provided
    let duration
    if (startDate && endDate) {
      const start = new Date(startDate)
      const end = new Date(endDate)
      const diffTime = Math.abs(end.getTime() - start.getTime())
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      duration = `${diffDays} days`
    }

    const updates = {
      title,
      description,
      status,
      startDate,
      endDate,
      maxParticipants: maxParticipants ? Number.parseInt(maxParticipants) : undefined,
      prizePool: prizePool ? Number.parseFloat(prizePool) : undefined,
      entryFee: entryFee ? Number.parseFloat(entryFee) : undefined,
      duration,
      category,
      difficulty,
      rules,
      prizes,
    }

    // Remove undefined values
    Object.keys(updates).forEach((key) => {
      if (updates[key] === undefined) {
        delete updates[key]
      }
    })

    const competition = await db.updateCompetition(params.id, updates)

    if (!competition) {
      return NextResponse.json(
        {
          success: false,
          error: "Competition not found",
        },
        { status: 404 },
      )
    }

    return NextResponse.json({
      success: true,
      competition,
      message: "Competition updated successfully",
    })
  } catch (error) {
    console.error("Error updating competition:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to update competition",
      },
      { status: 500 },
    )
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const db = getDatabase()
    const success = await db.deleteCompetition(params.id)

    if (!success) {
      return NextResponse.json(
        {
          success: false,
          error: "Competition not found",
        },
        { status: 404 },
      )
    }

    return NextResponse.json({
      success: true,
      message: "Competition deleted successfully",
    })
  } catch (error) {
    console.error("Error deleting competition:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete competition",
      },
      { status: 500 },
    )
  }
}
