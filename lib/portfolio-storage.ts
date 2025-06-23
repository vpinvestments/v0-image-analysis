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

// Mock crypto prices for demo purposes
const MOCK_PRICES: Record<string, { price: number; change24h: number; change7d: number; name: string }> = {
  BTC: { price: 43500, change24h: 2.5, change7d: 8.2, name: "Bitcoin" },
  ETH: { price: 2650, change24h: 1.8, change7d: 5.4, name: "Ethereum" },
  ADA: { price: 0.45, change24h: -1.2, change7d: 3.1, name: "Cardano" },
  SOL: { price: 98.5, change24h: 4.2, change7d: 12.8, name: "Solana" },
  DOT: { price: 7.2, change24h: -0.8, change7d: 2.3, name: "Polkadot" },
  MATIC: { price: 0.85, change24h: 3.1, change7d: 7.9, name: "Polygon" },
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

      // Create assets array
      const assets: Asset[] = []
      let totalValue = 0
      let totalCost = 0

      for (const [symbol, holding] of Object.entries(holdings)) {
        if (holding.quantity > 0) {
          const priceData = MOCK_PRICES[symbol] || { price: 100, change24h: 0, change7d: 0, name: symbol }
          const avgBuyPrice = holding.totalCost / holding.quantity
          const currentValue = holding.quantity * priceData.price
          const profitLoss = currentValue - holding.totalCost
          const profitLossPercent = (profitLoss / holding.totalCost) * 100

          assets.push({
            symbol,
            name: priceData.name,
            holdings: holding.quantity,
            avgBuyPrice,
            currentPrice: priceData.price,
            value: currentValue,
            profitLoss,
            profitLossPercent,
            change24h: priceData.change24h,
            change7d: priceData.change7d,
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

      // Mock day change (in a real app, you'd calculate this from historical data)
      const dayChange = totalValue * 0.02 // 2% mock change
      const dayChangePercent = 2.0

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

      console.log("Final portfolio data:", {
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
}

export const portfolioStorageService = new PortfolioStorageService()
