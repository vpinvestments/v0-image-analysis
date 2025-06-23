import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for demo purposes
const exchangeCredentialsStorage = new Map<string, any>()

export async function POST(request: NextRequest, { params }: { params: { exchange: string } }) {
  try {
    const { exchange } = params
    const body = await request.json()
    const { userId, apiKey, apiSecret, passphrase } = body

    if (!userId || !apiKey || !apiSecret) {
      return NextResponse.json({ error: "Missing required credentials" }, { status: 400 })
    }

    // Validate exchange
    const supportedExchanges = ["binance", "coinbase", "kraken", "kucoin", "bybit", "okx"]
    if (!supportedExchanges.includes(exchange)) {
      return NextResponse.json({ error: "Unsupported exchange" }, { status: 400 })
    }

    // Test API connection
    const isValid = await testExchangeConnection(exchange, { apiKey, apiSecret, passphrase })

    if (!isValid) {
      return NextResponse.json({ error: "Invalid API credentials" }, { status: 400 })
    }

    // Store encrypted credentials (in production, use proper encryption)
    const userKey = `${userId}_${exchange}`
    exchangeCredentialsStorage.set(userKey, {
      exchange,
      apiKey: btoa(apiKey), // Base64 encoding for demo (use proper encryption in production)
      apiSecret: btoa(apiSecret),
      passphrase: passphrase ? btoa(passphrase) : null,
      connectedAt: new Date().toISOString(),
    })

    return NextResponse.json({
      success: true,
      exchange,
      connectedAt: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error connecting exchange:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

async function testExchangeConnection(exchange: string, credentials: any): Promise<boolean> {
  // In a real implementation, you would test the actual API connection
  // For demo purposes, we'll simulate a successful connection

  try {
    switch (exchange) {
      case "binance":
        // Test Binance API connection
        return await testBinanceConnection(credentials)
      case "coinbase":
        // Test Coinbase Pro API connection
        return await testCoinbaseConnection(credentials)
      case "kraken":
        // Test Kraken API connection
        return await testKrakenConnection(credentials)
      case "kucoin":
        // Test KuCoin API connection
        return await testKuCoinConnection(credentials)
      case "bybit":
        // Test Bybit API connection
        return await testBybitConnection(credentials)
      case "okx":
        // Test OKX API connection
        return await testOKXConnection(credentials)
      default:
        return false
    }
  } catch (error) {
    console.error(`Error testing ${exchange} connection:`, error)
    return false
  }
}

async function testBinanceConnection(credentials: any): Promise<boolean> {
  // Simulate API test - in production, make actual API call to test endpoint
  return credentials.apiKey && credentials.apiSecret
}

async function testCoinbaseConnection(credentials: any): Promise<boolean> {
  // Simulate API test - in production, make actual API call to test endpoint
  return credentials.apiKey && credentials.apiSecret && credentials.passphrase
}

async function testKrakenConnection(credentials: any): Promise<boolean> {
  // Simulate API test - in production, make actual API call to test endpoint
  return credentials.apiKey && credentials.apiSecret
}

async function testKuCoinConnection(credentials: any): Promise<boolean> {
  // Simulate API test - in production, make actual API call to test endpoint
  return credentials.apiKey && credentials.apiSecret && credentials.passphrase
}

async function testBybitConnection(credentials: any): Promise<boolean> {
  // Simulate API test - in production, make actual API call to test endpoint
  return credentials.apiKey && credentials.apiSecret
}

async function testOKXConnection(credentials: any): Promise<boolean> {
  // Simulate API test - in production, make actual API call to test endpoint
  return credentials.apiKey && credentials.apiSecret && credentials.passphrase
}
