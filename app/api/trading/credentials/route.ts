import { type NextRequest, NextResponse } from "next/server"
import { getUserFromSession } from "@/lib/auth"
import { tradingAPIStorage } from "@/lib/trading-api-storage"

export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromSession()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const credentials = tradingAPIStorage.getCredentialsByUserId(user.id)

    // Don't send sensitive data to client
    const safeCredentials = credentials.map((cred) => ({
      id: cred.id,
      exchange: cred.exchange,
      name: cred.name,
      sandbox: cred.sandbox,
      isActive: cred.isActive,
      createdAt: cred.createdAt,
      lastUsed: cred.lastUsed,
      permissions: cred.permissions,
      apiKey: cred.apiKey.substring(0, 8) + "...", // Show only first 8 chars
    }))

    return NextResponse.json({ credentials: safeCredentials })
  } catch (error) {
    console.error("Error fetching trading credentials:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await getUserFromSession()
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { exchange, name, apiKey, apiSecret, passphrase, sandbox = false } = body

    if (!exchange || !name || !apiKey || !apiSecret) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate exchange
    if (!["binance", "kucoin", "okx"].includes(exchange)) {
      return NextResponse.json({ error: "Invalid exchange" }, { status: 400 })
    }

    // Test API credentials before saving
    const testResult = await testExchangeCredentials(exchange, apiKey, apiSecret, passphrase, sandbox)
    if (!testResult.success) {
      return NextResponse.json({ error: testResult.error }, { status: 400 })
    }

    const credentials = tradingAPIStorage.addCredentials({
      userId: user.id,
      exchange,
      name,
      apiKey,
      apiSecret,
      passphrase,
      sandbox,
      isActive: true,
      permissions: testResult.permissions || [],
    })

    return NextResponse.json({
      success: true,
      credentials: {
        id: credentials.id,
        exchange: credentials.exchange,
        name: credentials.name,
        sandbox: credentials.sandbox,
        permissions: credentials.permissions,
      },
    })
  } catch (error) {
    console.error("Error adding trading credentials:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

async function testExchangeCredentials(
  exchange: string,
  apiKey: string,
  apiSecret: string,
  passphrase?: string,
  sandbox = false,
) {
  try {
    // This would normally test the actual API credentials
    // For demo purposes, we'll simulate the test
    console.log(`Testing ${exchange} credentials...`)

    // Simulate API test delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock successful response
    return {
      success: true,
      permissions: ["spot", "futures", "margin"],
    }
  } catch (error) {
    return {
      success: false,
      error: "Invalid API credentials",
    }
  }
}
