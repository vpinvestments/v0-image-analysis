import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for demo purposes
const reportsStorage = new Map<string, any[]>()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "User ID required" }, { status: 400 })
    }

    const reports = reportsStorage.get(userId) || []

    return NextResponse.json({
      success: true,
      reports,
    })
  } catch (error) {
    console.error("Error fetching reports:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
