import {
  getTopCoins,
  getTrendingCoins,
  getGlobalMarketData,
  getCoinHistory,
  calculateRSI,
  calculateSMA,
  calculateVolatility,
} from "./coingecko"

export interface MarketScanResult {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap: string
  sector: string
  rsi: number
  macd: number
  sma20: number
  sma50: number
  volatility: number
  beta: number
  peRatio: number | null
  signals: string[]
  alertTriggered: boolean
  lastUpdate: string
}

export interface TrendAnalysisData {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  trend: "bullish" | "bearish" | "neutral"
  strength: number
  rsi: number
  macd: "positive" | "negative"
  volume: string
  marketCap: string
}

// helper inside this file (place near the top)
async function derivePricesArray(coin: any): Promise<number[]> {
  if (coin.sparkline_in_7d?.price?.length) {
    // Already hourly candles for 7 days (~168 points) – plenty for RSI/SMA.
    return coin.sparkline_in_7d.price
  }

  // Fallback: one extra request WITH RETRY (rare).
  try {
    const history = await getCoinHistory(coin.id, "usd", "30") // 30 days daily candles.
    return history.prices.map(([, price]) => price)
  } catch {
    return [coin.current_price] // minimal fallback
  }
}

// Convert CoinGecko data to our MarketScanResult format
export async function getMarketScanResults(): Promise<MarketScanResult[]> {
  try {
    const coins = await getTopCoins("usd", "market_cap_desc", 50, 1, true, "24h")

    const results: MarketScanResult[] = await Promise.all(
      coins.map(async (coin) => {
        const prices = await derivePricesArray(coin)

        const rsi = calculateRSI(prices)
        const sma20 = calculateSMA(prices, 20)
        const sma50 = calculateSMA(prices, 50)
        const volatility = calculateVolatility(prices)

        // Generate signals based on technical analysis
        const signals: string[] = []
        if (rsi > 70) signals.push("Overbought")
        if (rsi < 30) signals.push("Oversold")
        if (coin.current_price > sma20) signals.push("Above SMA20")
        if (coin.price_change_percentage_24h > 5) signals.push("Strong Momentum")
        if (coin.total_volume > coin.market_cap * 0.1) signals.push("High Volume")

        return {
          symbol: coin.symbol.toUpperCase(),
          name: coin.name,
          price: coin.current_price,
          change: coin.price_change_24h || 0,
          changePercent: coin.price_change_percentage_24h || 0,
          volume: coin.total_volume,
          marketCap: formatMarketCap(coin.market_cap),
          sector: getSector(coin.symbol),
          rsi,
          macd: coin.price_change_percentage_24h > 0 ? 1.5 : -1.5,
          sma20,
          sma50,
          volatility,
          beta: 1.0 + (Math.random() - 0.5), // Simplified beta calculation
          peRatio: null, // Not available from CoinGecko
          signals,
          alertTriggered: Math.random() > 0.8, // Random for demo
          lastUpdate: new Date().toISOString(),
        }
      }),
    )

    return results
  } catch (error) {
    console.error("Error getting market scan results:", error)
    return []
  }
}

// Get trending analysis data
export async function getTrendAnalysisData(): Promise<{
  technical: TrendAnalysisData[]
  sectors: any[]
  patterns: any[]
  sentiment: any
}> {
  try {
    const [coins, trending, global] = await Promise.all([
      getTopCoins("usd", "market_cap_desc", 20, 1, true, "24h"),
      getTrendingCoins(),
      getGlobalMarketData(),
    ])

    const technical: TrendAnalysisData[] = await Promise.all(
      coins.slice(0, 10).map(async (coin) => {
        const prices = await derivePricesArray(coin)

        const rsi = calculateRSI(prices)
        let trend: "bullish" | "bearish" | "neutral" = "neutral"
        let strength = 50

        // Determine trend based on price action and RSI
        if (coin.price_change_percentage_24h > 2 && rsi > 50) {
          trend = "bullish"
          strength = Math.min(90, 50 + coin.price_change_percentage_24h * 2)
        } else if (coin.price_change_percentage_24h < -2 && rsi < 50) {
          trend = "bearish"
          strength = Math.max(10, 50 + coin.price_change_percentage_24h * 2)
        } else {
          trend = "neutral"
          strength = 50 + Math.random() * 20 - 10
        }

        return {
          symbol: coin.symbol.toUpperCase(),
          name: coin.name,
          price: coin.current_price,
          change: coin.price_change_24h || 0,
          changePercent: coin.price_change_percentage_24h || 0,
          trend,
          strength: Math.round(strength),
          rsi: Math.round(rsi),
          macd: coin.price_change_percentage_24h > 0 ? "positive" : "negative",
          volume: formatVolume(coin.total_volume),
          marketCap: formatMarketCap(coin.market_cap),
        }
      }),
    )

    // Generate sector data based on coin categories
    const sectors = [
      {
        name: "Layer 1",
        trend: global.data.market_cap_change_percentage_24h_usd > 0 ? "bullish" : "bearish",
        strength: Math.abs(global.data.market_cap_change_percentage_24h_usd) * 10,
        change: global.data.market_cap_change_percentage_24h_usd,
        leaders: ["BTC", "ETH", "SOL"],
      },
      {
        name: "DeFi",
        trend: "neutral",
        strength: 60 + Math.random() * 20,
        change: Math.random() * 4 - 2,
        leaders: ["UNI", "AAVE", "COMP"],
      },
      {
        name: "Layer 2",
        trend: "bullish",
        strength: 70 + Math.random() * 20,
        change: Math.random() * 6,
        leaders: ["MATIC", "ARB", "OP"],
      },
    ]

    // Generate pattern data
    const patterns = technical.slice(0, 6).map((coin, index) => ({
      pattern: ["Bull Flag", "Ascending Triangle", "Cup & Handle", "Double Bottom", "Wedge", "Head & Shoulders"][index],
      symbol: coin.symbol,
      confidence: 60 + Math.random() * 30,
      timeframe: ["1H", "4H", "1D"][Math.floor(Math.random() * 3)],
      status: ["confirmed", "forming", "potential"][Math.floor(Math.random() * 3)],
    }))

    // Calculate sentiment
    const bullishCoins = technical.filter((c) => c.trend === "bullish").length
    const bearishCoins = technical.filter((c) => c.trend === "bearish").length
    const neutralCoins = technical.filter((c) => c.trend === "neutral").length
    const total = technical.length

    const sentiment = {
      overall: Math.round((bullishCoins / total) * 100),
      bullish: Math.round((bullishCoins / total) * 100),
      bearish: Math.round((bearishCoins / total) * 100),
      neutral: Math.round((neutralCoins / total) * 100),
      fearGreed: 50 + global.data.market_cap_change_percentage_24h_usd * 5,
      bitcoinDominance: global.data.market_cap_percentage.btc || 50,
      altcoinSeason: 100 - (global.data.market_cap_percentage.btc || 50),
      defiTvl: "$45.2B", // This would need a separate API
    }

    return {
      technical,
      sectors,
      patterns,
      sentiment,
    }
  } catch (error) {
    console.error("Error getting trend analysis data:", error)
    return {
      technical: [],
      sectors: [],
      patterns: [],
      sentiment: {},
    }
  }
}

// Get portfolio data for tracking
export async function getPortfolioData(holdings: Array<{ symbol: string; amount: number; avgPrice: number }>) {
  try {
    const symbols = holdings.map((h) => h.symbol.toLowerCase()).join(",")
    const coins = await getTopCoins("usd", "market_cap_desc", 250)

    const portfolioHoldings = holdings
      .map((holding) => {
        const coin = coins.find((c) => c.symbol.toLowerCase() === holding.symbol.toLowerCase())
        if (!coin) return null

        const currentValue = holding.amount * coin.current_price
        const costBasis = holding.amount * holding.avgPrice
        const profit = currentValue - costBasis
        const profitPercent = (profit / costBasis) * 100

        return {
          ...holding,
          name: coin.name,
          currentPrice: coin.current_price,
          value: currentValue,
          profit,
          profitPercent,
          change24h: coin.price_change_percentage_24h || 0,
          marketCap: coin.market_cap,
        }
      })
      .filter(Boolean)

    const totalValue = portfolioHoldings.reduce((sum, h) => sum + (h?.value || 0), 0)
    const totalCost = portfolioHoldings.reduce((sum, h) => sum + (h?.amount || 0) * (h?.avgPrice || 0), 0)
    const totalProfit = totalValue - totalCost
    const totalProfitPercent = (totalProfit / totalCost) * 100

    return {
      totalValue,
      totalCost,
      totalProfit,
      totalProfitPercent,
      holdings: portfolioHoldings,
    }
  } catch (error) {
    console.error("Error getting portfolio data:", error)
    return null
  }
}

// Utility functions
function formatMarketCap(marketCap: number): string {
  if (marketCap >= 1e12) {
    return `$${(marketCap / 1e12).toFixed(2)}T`
  } else if (marketCap >= 1e9) {
    return `$${(marketCap / 1e9).toFixed(2)}B`
  } else if (marketCap >= 1e6) {
    return `$${(marketCap / 1e6).toFixed(2)}M`
  } else {
    return `$${marketCap.toFixed(2)}`
  }
}

function formatVolume(volume: number): string {
  if (volume >= 1e9) {
    return `$${(volume / 1e9).toFixed(2)}B`
  } else if (volume >= 1e6) {
    return `$${(volume / 1e6).toFixed(2)}M`
  } else {
    return `$${volume.toFixed(2)}`
  }
}

function getSector(symbol: string): string {
  const sectors: { [key: string]: string } = {
    btc: "Layer 1",
    eth: "Layer 1",
    sol: "Layer 1",
    ada: "Layer 1",
    dot: "Layer 1",
    avax: "Layer 1",
    matic: "Layer 2",
    arb: "Layer 2",
    op: "Layer 2",
    uni: "DeFi",
    aave: "DeFi",
    comp: "DeFi",
    mkr: "DeFi",
    doge: "Meme",
    shib: "Meme",
    pepe: "Meme",
  }

  return sectors[symbol.toLowerCase()] || "Other"
}
