import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for demo purposes
const exchangeCredentialsStorage = new Map<string, any>()
const transactionsStorage = new Map<string, any[]>()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, exchanges } = body

    if (!userId || !exchanges || !Array.isArray(exchanges)) {
      return NextResponse.json({ error: "Invalid request data" }, { status: 400 })
    }

    let totalTransactions = 0
    const allTransactions: any[] = []

    // Sync transactions from each connected exchange
    for (const exchange of exchanges) {
      const userKey = `${userId}_${exchange}`
      const credentials = exchangeCredentialsStorage.get(userKey)

      if (!credentials) {
        console.log(`No credentials found for ${exchange}`)
        continue
      }

      try {
        const transactions = await fetchExchangeTransactions(exchange, credentials)
        allTransactions.push(...transactions)
        totalTransactions += transactions.length
      } catch (error) {
        console.error(`Error fetching transactions from ${exchange}:`, error)
      }
    }

    // Store the synced transactions
    const existingTransactions = transactionsStorage.get(userId) || []
    const newTransactions = allTransactions.filter(
      (tx) => !existingTransactions.some((existing: any) => existing.id === tx.id),
    )

    if (newTransactions.length > 0) {
      const updatedTransactions = [...existingTransactions, ...newTransactions]
      transactionsStorage.set(userId, updatedTransactions)
    }

    return NextResponse.json({
      success: true,
      transactionCount: newTransactions.length,
      totalSynced: totalTransactions,
      exchanges: exchanges.length,
      syncedAt: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error syncing exchanges:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

async function fetchExchangeTransactions(exchange: string, credentials: any): Promise<any[]> {
  // In a real implementation, you would make actual API calls to each exchange
  // For demo purposes, we'll return mock data

  const mockTransactions = generateMockTransactions(exchange)

  switch (exchange) {
    case "binance":
      return await fetchBinanceTransactions(credentials, mockTransactions)
    case "coinbase":
      return await fetchCoinbaseTransactions(credentials, mockTransactions)
    case "kraken":
      return await fetchKrakenTransactions(credentials, mockTransactions)
    case "kucoin":
      return await fetchKuCoinTransactions(credentials, mockTransactions)
    case "bybit":
      return await fetchBybitTransactions(credentials, mockTransactions)
    case "okx":
      return await fetchOKXTransactions(credentials, mockTransactions)
    default:
      return []
  }
}

function generateMockTransactions(exchange: string): any[] {
  const assets = ["BTC", "ETH", "BNB", "ADA", "SOL", "DOT", "MATIC", "AVAX"]
  const types = ["buy", "sell"]
  const transactions = []

  for (let i = 0; i < 5; i++) {
    const asset = assets[Math.floor(Math.random() * assets.length)]
    const type = types[Math.floor(Math.random() * types.length)]
    const amount = Math.random() * 10
    const price = Math.random() * 50000 + 1000
    const date = new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000)

    transactions.push({
      id: `${exchange}_${Date.now()}_${i}`,
      date: date.toISOString().split("T")[0],
      type,
      asset,
      amount: Number(amount.toFixed(8)),
      price: Number(price.toFixed(2)),
      fee: Number((price * amount * 0.001).toFixed(2)),
      exchange: exchange.charAt(0).toUpperCase() + exchange.slice(1),
      notes: `Imported from ${exchange} API`,
    })
  }

  return transactions
}

async function fetchBinanceTransactions(credentials: any, mockData: any[]): Promise<any[]> {
  // In production, use Binance API with credentials
  // const binanceClient = new BinanceApi(atob(credentials.apiKey), atob(credentials.apiSecret))
  // return await binanceClient.getAccountTrades()

  return mockData
}

async function fetchCoinbaseTransactions(credentials: any, mockData: any[]): Promise<any[]> {
  // In production, use Coinbase Pro API with credentials
  // const coinbaseClient = new CoinbaseProApi(atob(credentials.apiKey), atob(credentials.apiSecret), atob(credentials.passphrase))
  // return await coinbaseClient.getFills()

  return mockData
}

async function fetchKrakenTransactions(credentials: any, mockData: any[]): Promise<any[]> {
  // In production, use Kraken API with credentials
  // const krakenClient = new KrakenApi(atob(credentials.apiKey), atob(credentials.apiSecret))
  // return await krakenClient.getTradesHistory()

  return mockData
}

async function fetchKuCoinTransactions(credentials: any, mockData: any[]): Promise<any[]> {
  // In production, use KuCoin API with credentials
  // const kucoinClient = new KuCoinApi(atob(credentials.apiKey), atob(credentials.apiSecret), atob(credentials.passphrase))
  // return await kucoinClient.getFills()

  return mockData
}

async function fetchBybitTransactions(credentials: any, mockData: any[]): Promise<any[]> {
  // In production, use Bybit API with credentials
  // const bybitClient = new BybitApi(atob(credentials.apiKey), atob(credentials.apiSecret))
  // return await bybitClient.getExecutionList()

  return mockData
}

async function fetchOKXTransactions(credentials: any, mockData: any[]): Promise<any[]> {
  // In production, use OKX API with credentials
  // const okxClient = new OKXApi(atob(credentials.apiKey), atob(credentials.apiSecret), atob(credentials.passphrase))
  // return await okxClient.getFillsHistory()

  return mockData
}
