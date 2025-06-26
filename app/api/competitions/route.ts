import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")

    const db = getDatabase()
    let competitions = await db.getAllCompetitions()

    // Filter by status if provided
    if (status && status !== "all") {
      competitions = competitions.filter((comp: any) => comp.status === status)
    }

    // Add leaderboard data for each competition
    const competitionsWithLeaderboard = await Promise.all(
      competitions.map(async (competition: any) => {
        const participants = await db.getCompetitionParticipants(competition.id)
        const leaderboard = participants.slice(0, 10).map((participant: any, index: number) => ({
          rank: index + 1,
          trader: {
            name: participant.username,
            avatar: participant.avatar || "/placeholder.svg?height=40&width=40",
            badge: participant.badge,
          },
          return: participant.current_return || 0,
          trades: participant.total_trades || 0,
          winRate: participant.win_rate || 0,
        }))

        return {
          ...competition,
          leaderboard,
        }
      }),
    )

    return NextResponse.json({
      success: true,
      competitions: competitionsWithLeaderboard,
    })
  } catch (error) {
    console.error("Error fetching competitions:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch competitions",
      },
      { status: 500 },
    )
  }
}
