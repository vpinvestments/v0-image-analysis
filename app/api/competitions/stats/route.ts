import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    // Get competition counts by status
    const statusCounts = await sql`
      SELECT 
        status,
        COUNT(*) as count
      FROM competitions
      GROUP BY status
    `

    // Get total participants
    const totalParticipants = await sql`
      SELECT COUNT(*) as count FROM competition_participants
    `

    // Get total prize pool
    const totalPrizePool = await sql`
      SELECT SUM(prize_pool) as total FROM competitions
    `

    // Get average monthly return (mock data for now)
    const avgReturn = 15.2

    // Get recent winners (mock data for now)
    const recentWinners = [
      { name: "Lightning_Trader", competition: "Scalping Masters", prize: "$15,000" },
      { name: "DeFi_King", competition: "Yield Challenge", prize: "$8,500" },
      { name: "Crypto_Wizard", competition: "Weekly Sprint", prize: "$2,000" },
    ]

    const stats = {
      activeCompetitions: statusCounts.find((s) => s.status === "active")?.count || 0,
      upcomingCompetitions: statusCounts.find((s) => s.status === "upcoming")?.count || 0,
      endedCompetitions: statusCounts.find((s) => s.status === "ended")?.count || 0,
      totalParticipants: Number.parseInt(totalParticipants[0].count),
      totalPrizePool: Number.parseFloat(totalPrizePool[0].total || 0),
      avgMonthlyReturn: avgReturn,
      recentWinners,
    }

    return NextResponse.json({
      success: true,
      stats,
    })
  } catch (error) {
    console.error("Error fetching competition stats:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch competition statistics",
      },
      { status: 500 },
    )
  }
}
