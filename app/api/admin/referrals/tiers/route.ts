import { type NextRequest, NextResponse } from "next/server"
import { verifyAuth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Mock data - replace with actual database queries
    const commissionTiers = [
      {
        id: "1",
        name: "Bronze",
        basicRate: 5,
        premiumRate: 10,
        eliteRate: 15,
        minReferrals: 0,
        isActive: true,
      },
      {
        id: "2",
        name: "Silver",
        basicRate: 8,
        premiumRate: 15,
        eliteRate: 22,
        minReferrals: 10,
        isActive: true,
      },
      {
        id: "3",
        name: "Gold",
        basicRate: 12,
        premiumRate: 20,
        eliteRate: 30,
        minReferrals: 25,
        isActive: true,
      },
      {
        id: "4",
        name: "Platinum",
        basicRate: 15,
        premiumRate: 25,
        eliteRate: 35,
        minReferrals: 50,
        isActive: true,
      },
    ]

    return NextResponse.json(commissionTiers)
  } catch (error) {
    console.error("Commission tiers API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const tierData = await request.json()

    // Create new commission tier in database
    const newTier = {
      id: Date.now().toString(),
      ...tierData,
      createdAt: new Date(),
    }

    return NextResponse.json(newTier)
  } catch (error) {
    console.error("Create commission tier API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
