import { type NextRequest, NextResponse } from "next/server"
import { getSupportTickets } from "@/lib/database"
import { getUserFromRequest } from "@/lib/jwt"

export async function GET(request: NextRequest) {
  try {
    const user = getUserFromRequest(request)

    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    // Get all tickets for admin
    const tickets = await getSupportTickets()

    return NextResponse.json({ tickets })
  } catch (error) {
    console.error("Error fetching admin support tickets:", error)
    return NextResponse.json({ error: "Failed to fetch support tickets" }, { status: 500 })
  }
}
