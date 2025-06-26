import { type NextRequest, NextResponse } from "next/server"
import { verifyAuth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Mock data - replace with actual database queries
    const referralUsers = [
      {
        id: "1",
        name: "John Smith",
        email: "john@example.com",
        referralCode: "VP123456",
        totalReferrals: 25,
        totalEarnings: 2450,
        pendingEarnings: 340,
        status: "active",
        joinedAt: "2024-01-15",
      },
      {
        id: "2",
        name: "Sarah Johnson",
        email: "sarah@example.com",
        referralCode: "VP789012",
        totalReferrals: 18,
        totalEarnings: 1890,
        pendingEarnings: 220,
        status: "active",
        joinedAt: "2024-02-03",
      },
      {
        id: "3",
        name: "Mike Wilson",
        email: "mike@example.com",
        referralCode: "VP345678",
        totalReferrals: 42,
        totalEarnings: 4200,
        pendingEarnings: 580,
        status: "active",
        joinedAt: "2023-12-10",
      },
      {
        id: "4",
        name: "Emma Davis",
        email: "emma@example.com",
        referralCode: "VP901234",
        totalReferrals: 8,
        totalEarnings: 650,
        pendingEarnings: 120,
        status: "pending",
        joinedAt: "2024-03-20",
      },
      {
        id: "5",
        name: "David Brown",
        email: "david@example.com",
        referralCode: "VP567890",
        totalReferrals: 0,
        totalEarnings: 0,
        pendingEarnings: 0,
        status: "suspended",
        joinedAt: "2024-01-28",
      },
    ]

    return NextResponse.json(referralUsers)
  } catch (error) {
    console.error("Referral users API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
