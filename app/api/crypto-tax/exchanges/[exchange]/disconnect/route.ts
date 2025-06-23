import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for demo purposes
const exchangeCredentialsStorage = new Map<string, any>()

export async function DELETE(request: NextRequest, { params }: { params: { exchange: string } }) {
  try {
    const { exchange } = params
    const body = await request.json()
    const { userId } = body

    if (!userId) {
      return NextResponse.json({ error: "User ID required" }, { status: 400 })
    }

    const userKey = `${userId}_${exchange}`
    const wasConnected = exchangeCredentialsStorage.has(userKey)

    if (wasConnected) {
      exchangeCredentialsStorage.delete(userKey)
    }

    return NextResponse.json({
      success: true,
      exchange,
      wasConnected,
      disconnectedAt: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error disconnecting exchange:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
