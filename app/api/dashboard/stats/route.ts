import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

export async function GET() {
  try {
    const totalUsers = await prisma.user.count()
    const totalPosts = await prisma.post.count()

    return NextResponse.json({
      totalUsers,
      totalPosts,
    })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}
