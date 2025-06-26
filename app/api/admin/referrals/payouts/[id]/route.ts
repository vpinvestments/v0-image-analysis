import { type NextRequest, NextResponse } from "next/server"
import { verifyAuth } from "@/lib/auth"

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await verifyAuth(request)
    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { action } = await request.json()
    const { id } = params

    // Update payout status in database
    const status = action === "approve" ? "approved" : "rejected"
    // await db.updatePayoutStatus(id, status)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Process payout API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
