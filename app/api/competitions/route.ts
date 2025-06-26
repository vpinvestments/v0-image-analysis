import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status") || "active"

    // Get competitions with participant counts
    const competitions = await sql`
      SELECT 
        c.*,
        COALESCE(participant_stats.participant_count, 0) as actual_participants,
        COALESCE(participant_stats.avg_return, 0) as avg_return
      FROM competitions c
      LEFT JOIN (
        SELECT 
          competition_id,
          COUNT(*) as participant_count,
          AVG(current_return) as avg_return
        FROM competition_participants 
        GROUP BY competition_id
      ) participant_stats ON c.id = participant_stats.competition_id
      WHERE c.status = ${status}
      ORDER BY c.start_date DESC
    `

    // Get leaderboard for each competition
    const competitionsWithLeaderboard = await Promise.all(
      competitions.map(async (competition) => {
        const leaderboard = await sql`
          SELECT 
            rank,
            username as name,
            avatar,
            badge,
            current_return as return,
            total_trades as trades,
            win_rate
          FROM competition_participants
          WHERE competition_id = ${competition.id}
          ORDER BY rank ASC
          LIMIT 10
        `

        return {
          id: competition.id.toString(),
          title: competition.title,
          description: competition.description,
          status: competition.status,
          startDate: competition.start_date,
          endDate: competition.end_date,
          participants: competition.actual_participants || competition.participants,
          maxParticipants: competition.max_participants,
          prizePool: Number.parseFloat(competition.prize_pool),
          entryFee: Number.parseFloat(competition.entry_fee),
          duration: competition.duration,
          rules: competition.rules || [],
          prizes: competition.prizes || [],
          leaderboard: leaderboard.map((entry) => ({
            rank: entry.rank,
            trader: {
              name: entry.name,
              avatar: entry.avatar,
              badge: entry.badge,
            },
            return: Number.parseFloat(entry.return || 0),
            trades: entry.trades || 0,
            winRate: Number.parseFloat(entry.win_rate || 0),
          })),
          category: competition.category,
          difficulty: competition.difficulty,
        }
      }),
    )

    return NextResponse.json({
      success: true,
      competitions: competitionsWithLeaderboard,
    })
  } catch (error) {
    console.error("Error fetching competitions:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch competitions" }, { status: 500 })
  }
}
