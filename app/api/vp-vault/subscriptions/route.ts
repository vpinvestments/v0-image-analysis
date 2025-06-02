import { NextResponse } from "next/server"
import { subscriptionStorage } from "@/lib/subscription-storage"

export async function GET() {
  try {
    console.log("Fetching subscriptions...")

    // Get all active subscriptions
    const activeSubscriptions = subscriptionStorage.getActive()

    console.log("Found active subscriptions:", activeSubscriptions)

    return NextResponse.json({
      success: true,
      subscriptions: activeSubscriptions,
    })
  } catch (error) {
    console.error("Error fetching subscriptions:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
