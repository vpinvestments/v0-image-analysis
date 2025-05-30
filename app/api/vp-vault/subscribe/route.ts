import { NextResponse } from "next/server"

// In a real app, this would interact with a database
const subscriptions: any[] = []

export async function POST(request: Request) {
  try {
    // Parse the request body
    const data = await request.json()

    // Validate required fields
    if (!data.monthlyAmount || !data.securityModule || !data.paymentMethod) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Create subscription record
    const subscription = {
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
    }

    // In a real app, you would save this to a database
    subscriptions.push(subscription)

    console.log("Subscription created:", subscription)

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
