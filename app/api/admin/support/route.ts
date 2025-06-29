import { type NextRequest, NextResponse } from "next/server"
import { getUserFromSession } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromSession()
    if (!user || !user.isAdmin) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")
    const priority = searchParams.get("priority")
    const limit = Number.parseInt(searchParams.get("limit") || "50")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    console.log("🎫 Admin API: Getting all support tickets with filters:", { status, priority, limit, offset })

    // This would need to be implemented in the database class
    // For now, return empty array
    const tickets: any[] = []
    const total = 0

    console.log("🎫 Admin API: Found", tickets.length, "tickets")

    return NextResponse.json({ tickets, total, limit, offset })
  } catch (error) {
    console.error("🎫 Admin API: Error fetching support tickets:", error)
    return NextResponse.json({ error: "Failed to fetch tickets" }, { status: 500 })
  }
}
