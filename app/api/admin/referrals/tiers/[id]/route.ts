import { type NextRequest, NextResponse } from "next/server"
import { verifyAuth } from "@/lib/auth"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await verifyAuth(request)
    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const tierData = await request.json()
    const { id } = params

    // Update commission tier in database
    // await db.updateCommissionTier(id, tierData)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Update commission tier API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await verifyAuth(request)
    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = params

    // Delete commission tier from database
    // await db.deleteCommissionTier(id)

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete commission tier API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
