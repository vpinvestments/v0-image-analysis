import { NextResponse } from "next/server"
import { subscriptionStorage, type VPVaultSubscription } from "@/lib/subscription-storage"

export async function POST(request: Request) {
  try {
    // Parse the request body
    const data = await request.json()
    console.log("Received subscription data:", data)

    // Validate required fields
    if (!data.monthlyAmount || !data.securityModule || !data.paymentMethod) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Create subscription record
    const subscription: VPVaultSubscription = {
      id: `sub_${Date.now()}`,
      userId: data.userId || "mock_user_123",
      monthlyAmount: data.monthlyAmount,
      securityModule: data.securityModule,
      paymentMethod: data.paymentMethod,
      cryptoCurrency: data.cryptoCurrency,
      cardNumber: data.cardNumber ? "****" + data.cardNumber.slice(-4) : undefined,
      bankName: data.bankName,
      status: "active",
      createdAt: new Date().toISOString(),
      nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      currentValue: data.monthlyAmount, // Starting value
      totalInvested: data.monthlyAmount,
      performance: Math.random() * 10 - 2, // Random performance between -2% and 8%
    }

    // Add to storage
    subscriptionStorage.add(subscription)

    console.log("Subscription created successfully:", subscription)

    // Return success response
    return NextResponse.json({
      success: true,
      message: "Subscription created successfully",
      subscription,
    })
  } catch (error) {
    console.error("Error creating subscription:", error)
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
