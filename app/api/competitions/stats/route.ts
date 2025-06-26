import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET() {
  try {
    // Get competition statistics
    const stats = await sql`
      SELECT 
        COUNT(CASE WHEN status = 'active' THEN 1 END) as active_competitions,
        COUNT(CASE WHEN status = 'upcoming' THEN 1 END) as upcoming_competitions,
        COUNT(CASE WHEN status = 'ended' THEN 1 END) as ended_competitions,
        SUM(CASE WHEN status = 'active' THEN participants ELSE 0 END) as total_active_participants,
        SUM(CASE WHEN status = 'active' THEN prize_pool ELSE 0 END) as total_active_prize_pool
      FROM competitions
    `

    // Get recent winners
    const recentWinners = await sql`
      SELECT 
        cp.username,
        c.title as competition_name,
        c.prize_pool * 0.5 as prize_amount
      FROM competition_participants cp
      JOIN competitions c ON cp.competition_id = c.id
      WHERE cp.rank = 1 AND c.status = 'ended'
      ORDER BY c.end_date DESC
      LIMIT 5
    `

    // Get average monthly return
    const avgReturn = await sql`
      SELECT AVG(current_return) as avg_return
      FROM competition_participants cp
      JOIN competitions c ON cp.competition_id = c.id
      WHERE c.status = 'active'
    `

    const formattedStats = {
      activeCompetitions: Number.parseInt(stats[0].active_competitions || 0),
      upcomingCompetitions: Number.parseInt(stats[0].upcoming_competitions || 0),
      endedCompetitions: Number.parseInt(stats[0].ended_competitions || 0),
      totalParticipants: Number.parseInt(stats[0].total_active_participants || 0),
      totalPrizePool: Number.parseFloat(stats[0].total_active_prize_pool || 0),
      avgMonthlyReturn: Number.parseFloat(avgReturn[0].avg_return || 0),
      recentWinners: recentWinners.map((winner) => ({
        name: winner.username,
        competition: winner.competition_name,
        prize: `$${Math.round(winner.prize_amount).toLocaleString()}`,
      })),
    }

    return NextResponse.json({
      success: true,
      stats: formattedStats,
    })
  } catch (error) {
    console.error("Error fetching competition stats:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch competition statistics" }, { status: 500 })
  }
}
