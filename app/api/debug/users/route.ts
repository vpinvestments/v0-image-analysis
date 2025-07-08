import { NextResponse } from "next/server"
import { db } from "@/lib/database"

export async function GET() {
  try {
    const users = db.getAllUsers()
    return NextResponse.json({ users, count: users.length })
  } catch (error) {
    console.error("Debug error:", error)
    return NextResponse.json({ error: "Failed to get users" }, { status: 500 })
  }
}
