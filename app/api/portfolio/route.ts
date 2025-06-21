import { type NextRequest, NextResponse } from "next/server"
import { portfolioStorageService } from "@/lib/portfolio-storage"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    const portfolioData = await portfolioStorageService.calculatePortfolio(userId)
    return NextResponse.json(portfolioData)
  } catch (error) {
    console.error("Error fetching portfolio:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
