import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

interface Transaction {
  id: string
  userId: string
  symbol: string
  type: "buy" | "sell"
  quantity: number
  price: number
  date: string
  total: number
  createdAt: string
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

export const portfolioStorageService = {
  // Get all transactions for a user
  getTransactions: async (userId: string): Promise<Transaction[]> => {
    try {
      const result = await sql`
        SELECT * FROM portfolio_transactions 
        WHERE user_id = ${userId} 
        ORDER BY date DESC
      `

      return result.map((row: any) => ({
        id: row.id,
        userId: row.user_id,
        symbol: row.symbol,
        type: row.type,
        quantity: Number.parseFloat(row.quantity),
        price: Number.parseFloat(row.price),
        total: Number.parseFloat(row.total),
        date: row.date,
        createdAt: row.created_at,
      }))
    } catch (error) {
      console.error("Error fetching transactions:", error)
      return []
    }
  },

  // Add a transaction
  addTransaction: async (transaction: Omit<Transaction, "id" | "createdAt">): Promise<Transaction> => {
    try {
      const result = await sql`
        INSERT INTO portfolio_transactions (user_id, symbol, type, quantity, price, total, date)
        VALUES (${transaction.userId}, ${transaction.symbol}, ${transaction.type}, ${transaction.quantity}, ${transaction.price}, ${transaction.total}, ${transaction.date})
        RETURNING *
      `

      const row = result[0]
      return {
        id: row.id,
        userId: row.user_id,
        symbol: row.symbol,
        type: row.type,
        quantity: Number.parseFloat(row.quantity),
        price: Number.parseFloat(row.price),
        total: Number.parseFloat(row.total),
        date: row.date,
        createdAt: row.created_at,
      }
    } catch (error) {
      console.error("Error adding transaction:", error)
      throw error
    }
  },

  // Calculate portfolio data from transactions
  calculatePortfolio: async (userId: string): Promise<PortfolioData> => {
    try {
      const transactions = await portfolioStorageService.getTransactions(userId)

      if (transactions.length === 0) {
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

      // Group transactions by symbol
      const assetMap = new Map<string, { holdings: number; totalCost: number; transactions: Transaction[] }>()

      transactions.forEach((tx) => {
        const existing = assetMap.get(tx.symbol) || { holdings: 0, totalCost: 0, transactions: [] }

        if (tx.type === "buy") {
          existing.holdings += tx.quantity
          existing.totalCost += tx.total
        } else {
          // For sell transactions, reduce holdings and proportionally reduce cost basis
          const avgCostPerUnit = existing.holdings > 0 ? existing.totalCost / existing.holdings : 0
          existing.holdings -= tx.quantity
          existing.totalCost -= avgCostPerUnit * tx.quantity
        }

        existing.transactions.push(tx)
        assetMap.set(tx.symbol, existing)
      })

      // Get current prices (mock data for demo - in production, you'd fetch from a real API)
      const mockPrices: Record<string, { price: number; change24h: number; change7d: number; name: string }> = {
        BTC: { price: 43250, change24h: 2.5, change7d: -1.2, name: "Bitcoin" },
        ETH: { price: 2650, change24h: 1.8, change7d: 3.4, name: "Ethereum" },
        XRP: { price: 0.62, change24h: -0.5, change7d: 8.2, name: "XRP" },
        ADA: { price: 0.48, change24h: 3.2, change7d: -2.1, name: "Cardano" },
        SOL: { price: 98.5, change24h: 4.1, change7d: 12.3, name: "Solana" },
        DOT: { price: 7.2, change24h: -1.8, change7d: 5.6, name: "Polkadot" },
        LINK: { price: 15.8, change24h: 2.9, change7d: -3.4, name: "Chainlink" },
        MATIC: { price: 0.85, change24h: 1.2, change7d: 7.8, name: "Polygon" },
        UNI: { price: 6.4, change24h: -2.1, change7d: 4.5, name: "Uniswap" },
        LTC: { price: 72.5, change24h: 0.8, change7d: -1.9, name: "Litecoin" },
      }

      // Calculate assets
      const assets: Asset[] = []
      let totalValue = 0
      let totalCost = 0

      assetMap.forEach((data, symbol) => {
        if (data.holdings <= 0) return // Skip assets with zero or negative holdings

        const priceData = mockPrices[symbol] || { price: 100, change24h: 0, change7d: 0, name: symbol }
        const avgBuyPrice = data.totalCost / data.holdings
        const currentValue = data.holdings * priceData.price
        const profitLoss = currentValue - data.totalCost
        const profitLossPercent = data.totalCost > 0 ? (profitLoss / data.totalCost) * 100 : 0

        assets.push({
          symbol,
          name: priceData.name,
          holdings: data.holdings,
          avgBuyPrice,
          currentPrice: priceData.price,
          value: currentValue,
          profitLoss,
          profitLossPercent,
          change24h: priceData.change24h,
          change7d: priceData.change7d,
          allocation: 0, // Will be calculated after totalValue
        })

        totalValue += currentValue
        totalCost += data.totalCost
      })

      // Calculate allocations
      assets.forEach((asset) => {
        asset.allocation = totalValue > 0 ? (asset.value / totalValue) * 100 : 0
      })

      const totalProfitLoss = totalValue - totalCost
      const totalProfitLossPercent = totalCost > 0 ? (totalProfitLoss / totalCost) * 100 : 0

      // Mock day change (would be calculated from historical data)
      const dayChange = totalValue * 0.025 // 2.5% mock change
      const dayChangePercent = 2.5

      return {
        totalValue,
        totalCost,
        totalProfitLoss,
        totalProfitLossPercent,
        dayChange,
        dayChangePercent,
        assets: assets.sort((a, b) => b.value - a.value), // Sort by value descending
        transactions: transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
      }
    } catch (error) {
      console.error("Error calculating portfolio:", error)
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
  },
}
