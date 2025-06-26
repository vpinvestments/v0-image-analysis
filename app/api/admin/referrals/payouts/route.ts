import { type NextRequest, NextResponse } from "next/server"
import { verifyAuth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Mock data - replace with actual database queries
    const payoutRequests = [
      {
        id: "1",
        userId: "1",
        userName: "John Smith",
        amount: 340,
        method: "PayPal",
        status: "pending",
        requestedAt: "2024-03-15T10:30:00Z",
      },
      {
        id: "2",
        userId: "2",
        userName: "Sarah Johnson",
        amount: 220,
        method: "Bank Transfer",
        status: "pending",
        requestedAt: "2024-03-14T14:20:00Z",
      },
      {
        id: "3",
        userId: "3",
        userName: "Mike Wilson",
        amount: 580,
        method: "Crypto",
        status: "approved",
        requestedAt: "2024-03-13T09:15:00Z",
        processedAt: "2024-03-14T11:30:00Z",
      },
      {
        id: "4",
        userId: "4",
        userName: "Emma Davis",
        amount: 120,
        method: "PayPal",
        status: "paid",
        requestedAt: "2024-03-10T16:45:00Z",
        processedAt: "2024-03-12T10:20:00Z",
      },
    ]

    return NextResponse.json(payoutRequests)
  } catch (error) {
    console.error("Payout requests API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
