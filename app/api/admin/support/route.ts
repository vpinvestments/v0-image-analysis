import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    console.log("🎫 Admin API: Getting all support tickets")

    const tickets = await db.getAllSupportTickets()

    console.log("🎫 Admin API: ✅ Returning", tickets.length, "tickets")

    return NextResponse.json({
      success: true,
      tickets: tickets || [],
    })
  } catch (error) {
    console.error("🎫 Admin API: Error getting support tickets:", error)
    return NextResponse.json(
      {
        error: "Failed to get support tickets",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
