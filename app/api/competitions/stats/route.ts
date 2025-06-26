import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const db = getDatabase()
    const competitions = await db.getAllCompetitions()

    const stats = {
      activeCompetitions: competitions.filter((c: any) => c.status === "active").length,
      upcomingCompetitions: competitions.filter((c: any) => c.status === "upcoming").length,
      endedCompetitions: competitions.filter((c: any) => c.status === "ended").length,
      totalParticipants: competitions.reduce((sum: number, c: any) => sum + (c.participants || 0), 0),
      totalPrizePool: competitions
        .filter((c: any) => c.status === "active" || c.status === "upcoming")
        .reduce((sum: number, c: any) => sum + c.prizePool, 0),
      avgMonthlyReturn: 15.2, // This would be calculated from actual trading data
      recentWinners: [
        { name: "Lightning_Trader", competition: "Scalping Masters", prize: "$15,000" },
        { name: "DeFi_King", competition: "Yield Challenge", prize: "$8,500" },
        { name: "Crypto_Wizard", competition: "Weekly Sprint", prize: "$2,000" },
      ],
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
