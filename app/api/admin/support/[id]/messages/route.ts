import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"
import { verifyAuth } from "@/lib/auth"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await verifyAuth(request)
    if (!user?.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { message, isInternal } = body

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    const newMessage = await db.addSupportTicketMessage(params.id, user.id, message, isInternal || false)

    return NextResponse.json({ message: newMessage })
  } catch (error) {
    console.error("Add support message error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
