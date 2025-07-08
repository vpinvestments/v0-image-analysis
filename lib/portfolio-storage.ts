import { neon } from "@neondatabase/serverless"
const sql = neon(process.env.DATABASE_URL!)

interface Transaction {
  id: string
  symbol: string
  type: "buy" | "sell"
  quantity: number
  price: number
  total: number
  date: string
}

interface Asset {
  symbol: string
  name: string
  holdings: number
  avgBuyPrice: number
  currentPrice: number
  value: number
  profitLoss: number
  profitLossPercent: number
  change24h: number
  change7d: number
  allocation: number
}

interface PortfolioData {
  totalValue: number
  totalCost: number
  totalProfitLoss: number
  totalProfitLossPercent: number
  dayChange: number
  dayChangePercent: number
  assets: Asset[]
  transactions: Transaction[]
}

class PortfolioStorageService {
  private ready: Promise<void>

  constructor() {
    // Ensure the table exists (runs only once per lambda cold-start)
    this.ready = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS portfolio_transactions (
          id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          user_id      TEXT     NOT NULL,
          symbol       TEXT     NOT NULL,
          type         TEXT     NOT NULL CHECK (type IN ('buy','sell')),
          quantity     NUMERIC  NOT NULL,
          price        NUMERIC  NOT NULL,
          total        NUMERIC  NOT NULL,
          date         DATE     NOT NULL,
          created_at   TIMESTAMP DEFAULT NOW()
        );
      `
    })()
  }

  async getTransactions(userId: string): Promise<Transaction[]> {
    await this.ready
    try {
      console.log("Fetching transactions for user:", userId)

      const result = await sql`
        SELECT 
          id::text,
          symbol,
          type,
          quantity::float,
          price::float,
          total::float,
          date::text
        FROM portfolio_transactions 
        WHERE user_id = ${userId}
        ORDER BY date DESC
      `

      console.log("Raw transactions from DB:", result)

      const transactions = result.map((row: any) => ({
        id: row.id,
        symbol: row.symbol,
        type: row.type,
        quantity: Number(row.quantity),
        price: Number(row.price),
        total: Number(row.total),
        date: row.date,
      }))

      console.log("Processed transactions:", transactions)
      return transactions
    } catch (error) {
      console.error("Error fetching transactions:", error)
      return []
    }
  }

  async addTransaction(userId: string, transaction: Omit<Transaction, "id">): Promise<Transaction> {
    await this.ready
    try {
      console.log("Adding transaction:", { userId, transaction })

      const result = await sql`
        INSERT INTO portfolio_transactions (user_id, symbol, type, quantity, price, total, date)
        VALUES (${userId}, ${transaction.symbol}, ${transaction.type}, ${transaction.quantity}, ${transaction.price}, ${transaction.total}, ${transaction.date})
        RETURNING id::text, symbol, type, quantity::float, price::float, total::float, date::text
      `

      console.log("Insert result:", result)

      return {
        id: result[0].id,
        symbol: result[0].symbol,
        type: result[0].type,
        quantity: Number(result[0].quantity),
        price: Number(result[0].price),
        total: Number(result[0].total),
        date: result[0].date,
      }
    } catch (error) {
      console.error("Detailed error adding transaction:", {
        error: error instanceof Error ? error.message : error,
        stack: error instanceof Error ? error.stack : undefined,
        userId,
        transaction,
      })
      throw new Error(`Database error: ${error instanceof Error ? error.message : "Unknown error"}`)
    }
  }

  /**
   * Fetches real-time prices from our TradingView proxy.
   * Returns an empty record if the response is not JSON or the request fails.
   */
  private async getTradingViewPrices(
    symbols: string[],
  ): Promise<Record<string, { price: number; changePercent24h: number }>> {
    try {
      // Build an absolute URL so the request works in both edge/server runtimes
      const baseUrl =
        process.env.NEXT_PUBLIC_VERCEL_URL
          ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
          : "http://localhost:3000"

      const response = await fetch(`${baseUrl}/api/tradingview/quotes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symbols }),
      })

      if (!response.ok) {
        console.warn(
          `TradingView API returned status ${response.status} – falling back to empty quotes.`,
        )
        return {}
      }

      // Ensure we only attempt JSON parsing when the response is actually JSON
      const contentType = response.headers.get("content-type") ?? ""
      if (!contentType.includes("application/json")) {
        console.warn(
          `TradingView API responded with non-JSON content-type (${contentType}).`,
        )
        return {}
      }

      const data = (await response.json()) as { quotes?: Record<string, any> }
      return data?.quotes ?? {}
    } catch (error) {
      console.error("Error fetching TradingView prices:", error)
      return {}
    }
  }

  async calculatePortfolio(userId: string): Promise<PortfolioData> {
    try {
      console.log("Calculating portfolio for user:", userId)

      const transactions = await this.getTransactions(userId)
      console.log("Got transactions:", transactions.length)

      if (transactions.length === 0) {
        console.log("No transactions found, returning empty portfolio")
        return {
          totalValue: 0,
          totalCost: 0,
          totalProfitLoss: 0,
          totalProfitLossPercent: 0,
          dayChange: 0,
          dayChangePercent: 0,
          assets: [],
          transactions: [],
        }
      }

      // Calculate holdings for each symbol
      const holdings: Record<string, { quantity: number; totalCost: number; transactions: number }> = {}

      for (const transaction of transactions) {
        if (!holdings[transaction.symbol]) {
          holdings[transaction.symbol] = { quantity: 0, totalCost: 0, transactions: 0 }
        }

        if (transaction.type === "buy") {
          holdings[transaction.symbol].quantity += transaction.quantity
          holdings[transaction.symbol].totalCost += transaction.total
        } else {
          holdings[transaction.symbol].quantity -= transaction.quantity
          holdings[transaction.symbol].totalCost -= transaction.total
        }
        holdings[transaction.symbol].transactions++
      }

      console.log("Calculated holdings:", holdings)

      // Get unique symbols for price fetching
      const symbols = Object.keys(holdings).filter((symbol) => holdings[symbol].quantity > 0)
      console.log("Fetching real prices for symbols:", symbols)

      // Fetch real cryptocurrency prices
      const realPrices = await this.getTradingViewPrices(symbols)
      console.log("Fetched real prices:", realPrices)

      // Create assets array
      const assets: Asset[] = []
      let totalValue = 0
      let totalCost = 0

      for (const [symbol, holding] of Object.entries(holdings)) {
        if (holding.quantity > 0) {
          const priceData = realPrices[symbol]

          if (!priceData) {
            console.warn(`No price data found for ${symbol}, skipping`)
            continue
          }

          const avgBuyPrice = holding.totalCost / holding.quantity
          const currentValue = holding.quantity * priceData.price
          const profitLoss = currentValue - holding.totalCost
          const profitLossPercent = (profitLoss / holding.totalCost) * 100

          // Calculate 7-day change from historical data
          const change7d = 0
          // try {
          //   const historicalData = await cryptoDataAPI.getHistoricalData(symbol, 7)
          //   if (historicalData.length >= 2) {
          //     const weekAgoPrice = historicalData[0]
          //     const currentPrice = priceData.price
          //     change7d = ((currentPrice - weekAgoPrice) / weekAgoPrice) * 100
          //   }
          // } catch (error) {
          //   console.warn(`Could not fetch 7-day data for ${symbol}:`, error)
          // }

          assets.push({
            symbol,
            name: this.getCoinName(symbol),
            holdings: holding.quantity,
            avgBuyPrice,
            currentPrice: priceData.price,
            value: currentValue,
            profitLoss,
            profitLossPercent,
            change24h: priceData.changePercent24h,
            change7d,
            allocation: 0, // Will be calculated after we have total value
          })

          totalValue += currentValue
          totalCost += holding.totalCost
        }
      }

      // Calculate allocations
      assets.forEach((asset) => {
        asset.allocation = totalValue > 0 ? (asset.value / totalValue) * 100 : 0
      })

      const totalProfitLoss = totalValue - totalCost
      const totalProfitLossPercent = totalCost > 0 ? (totalProfitLoss / totalCost) * 100 : 0

      // Calculate day change based on real 24h changes
      let dayChange = 0
      let dayChangePercent = 0

      if (assets.length > 0) {
        // Weighted average of 24h changes
        const totalWeightedChange = assets.reduce((sum, asset) => {
          const weight = asset.value / totalValue
          return sum + asset.change24h * weight
        }, 0)

        dayChangePercent = totalWeightedChange
        dayChange = (totalValue * dayChangePercent) / 100
      }

      const portfolioData = {
        totalValue,
        totalCost,
        totalProfitLoss,
        totalProfitLossPercent,
        dayChange,
        dayChangePercent,
        assets,
        transactions,
      }

      console.log("Final portfolio data with real prices:", {
        totalValue: portfolioData.totalValue,
        totalCost: portfolioData.totalCost,
        assetsCount: portfolioData.assets.length,
        transactionsCount: portfolioData.transactions.length,
      })

      return portfolioData
    } catch (error) {
      console.error("Error calculating portfolio:", error)
      throw error
    }
  }

  private getCoinName(symbol: string): string {
    const names: Record<string, string> = {
      BTC: "Bitcoin",
      ETH: "Ethereum",
      BNB: "Binance Coin",
      SOL: "Solana",
      ADA: "Cardano",
      XRP: "Ripple",
      DOT: "Polkadot",
      DOGE: "Dogecoin",
      AVAX: "Avalanche",
      MATIC: "Polygon",
      LINK: "Chainlink",
      UNI: "Uniswap",
      LTC: "Litecoin",
      BCH: "Bitcoin Cash",
      ATOM: "Cosmos",
      FTM: "Fantom",
      ALGO: "Algorand",
      VET: "VeChain",
      ICP: "Internet Computer",
      NEAR: "NEAR Protocol",
    }
    return names[symbol] || symbol
  }
}

export const portfolioStorageService = new PortfolioStorageService()
