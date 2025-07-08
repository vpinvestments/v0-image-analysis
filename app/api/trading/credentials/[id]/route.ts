import { type NextRequest, NextResponse } from "next/server"
import { getUserFromSession } from "@/lib/auth"
import { tradingAPIStorage } from "@/lib/trading-api-storage"

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserFromSession()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = params
    const success = tradingAPIStorage.deleteCredentials(id)

    if (!success) {
      return NextResponse.json({ error: "Credentials not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting trading credentials:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const user = await getUserFromSession()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = params
    const body = await request.json()

    const updatedCredentials = tradingAPIStorage.updateCredentials(id, body)

    if (!updatedCredentials) {
      return NextResponse.json({ error: "Credentials not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating trading credentials:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
