import { NextResponse } from "next/server"

interface CoinGeckoMarketData {
  id: string
  symbol: string
  name: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  price_change_percentage_24h: number
  price_change_percentage_7d: number
  price_change_percentage_30d: number
  total_volume: number
  circulating_supply: number
}

interface TrendingCoin {
  id: string
  name: string
  symbol: string
  market_cap_rank: number
  thumb: string
  score: number
}

async function fetchCoinGeckoData() {
  try {
    // Fetch top 10 cryptocurrencies by market cap
    const marketResponse = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h%2C7d%2C30d",
      {
        headers: {
          Accept: "application/json",
        },
      },
    )

    if (!marketResponse.ok) {
      throw new Error("Failed to fetch market data")
    }

    const marketData: CoinGeckoMarketData[] = await marketResponse.json()

    // Fetch trending coins
    const trendingResponse = await fetch("https://api.coingecko.com/api/v3/search/trending", {
      headers: {
        Accept: "application/json",
      },
    })

    let trendingData: { coins: { item: TrendingCoin }[] } = { coins: [] }
    if (trendingResponse.ok) {
      trendingData = await trendingResponse.json()
    }

    return {
      marketData,
      trendingCoins: trendingData.coins.map((coin) => coin.item),
    }
  } catch (error) {
    console.error("Error fetching CoinGecko data:", error)
    throw error
  }
}

function analyzeMarketData(marketData: CoinGeckoMarketData[], trendingCoins: TrendingCoin[]) {
  // Calculate market sentiment
  const positiveMovers = marketData.filter((coin) => coin.price_change_percentage_24h > 0).length
  const totalCoins = marketData.length
  const bullishPercentage = (positiveMovers / totalCoins) * 100

  // Determine market outlook
  let marketOutlook: "bullish" | "bearish" | "neutral"
  let confidence: number

  if (bullishPercentage >= 70) {
    marketOutlook = "bullish"
    confidence = Math.min(95, 70 + (bullishPercentage - 70))
  } else if (bullishPercentage <= 30) {
    marketOutlook = "bearish"
    confidence = Math.min(95, 70 + (30 - bullishPercentage))
  } else {
    marketOutlook = "neutral"
    confidence = 60 + Math.random() * 20
  }

  // Generate insights based on real data
  const keyInsights: string[] = []

  // Bitcoin analysis
  const bitcoin = marketData.find((coin) => coin.symbol === "btc")
  if (bitcoin) {
    if (bitcoin.price_change_percentage_7d > 5) {
      keyInsights.push(
        `Bitcoin showing strong momentum with ${bitcoin.price_change_percentage_7d.toFixed(1)}% weekly gains`,
      )
    } else if (bitcoin.price_change_percentage_7d < -5) {
      keyInsights.push(
        `Bitcoin experiencing correction with ${Math.abs(bitcoin.price_change_percentage_7d).toFixed(1)}% weekly decline`,
      )
    }

    keyInsights.push(
      `Bitcoin trading at $${bitcoin.current_price.toLocaleString()} with market cap of $${(bitcoin.market_cap / 1e9).toFixed(0)}B`,
    )
  }

  // Ethereum analysis
  const ethereum = marketData.find((coin) => coin.symbol === "eth")
  if (ethereum) {
    keyInsights.push(
      `Ethereum at $${ethereum.current_price.toLocaleString()} showing ${ethereum.price_change_percentage_24h > 0 ? "positive" : "negative"} momentum`,
    )
  }

  // Market cap analysis
  const totalMarketCap = marketData.reduce((sum, coin) => sum + coin.market_cap, 0)
  keyInsights.push(`Top 10 cryptocurrencies represent $${(totalMarketCap / 1e12).toFixed(2)} trillion in market value`)

  // Trending analysis
  if (trendingCoins.length > 0) {
    keyInsights.push(
      `Trending coins include ${trendingCoins
        .slice(0, 3)
        .map((coin) => coin.name)
        .join(", ")} showing increased search interest`,
    )
  }

  // Volume analysis
  const highVolumeCoins = marketData.filter((coin) => coin.total_volume > coin.market_cap * 0.1).length
  if (highVolumeCoins > 5) {
    keyInsights.push(
      `High trading volume across ${highVolumeCoins} major cryptocurrencies indicates active market participation`,
    )
  }

  return {
    marketOutlook,
    confidence: Math.round(confidence),
    keyInsights,
    marketData,
    trendingCoins,
    bullishPercentage,
  }
}

function generatePredictions(analysis: any) {
  const { marketOutlook, confidence, bullishPercentage } = analysis

  const oneMonthDirection = marketOutlook
  const threeMonthDirection = marketOutlook

  // Adjust probabilities based on confidence
  const baseProb = confidence
  const oneMonthProb = Math.max(55, Math.min(90, baseProb - 5))
  const threeMonthProb = Math.max(60, Math.min(85, baseProb))

  // Generate price targets based on current Bitcoin price
  const bitcoin = analysis.marketData.find((coin: CoinGeckoMarketData) => coin.symbol === "btc")
  let oneMonthTarget = ""
  let threeMonthTarget = ""

  if (bitcoin) {
    const currentPrice = bitcoin.current_price

    if (marketOutlook === "bullish") {
      const oneMonthHigh = Math.round(currentPrice * 1.15)
      const oneMonthLow = Math.round(currentPrice * 1.05)
      const threeMonthHigh = Math.round(currentPrice * 1.35)
      const threeMonthLow = Math.round(currentPrice * 1.15)

      oneMonthTarget = `BTC: $${oneMonthLow.toLocaleString()} - $${oneMonthHigh.toLocaleString()}`
      threeMonthTarget = `BTC: $${threeMonthLow.toLocaleString()} - $${threeMonthHigh.toLocaleString()}`
    } else if (marketOutlook === "bearish") {
      const oneMonthHigh = Math.round(currentPrice * 0.95)
      const oneMonthLow = Math.round(currentPrice * 0.85)
      const threeMonthHigh = Math.round(currentPrice * 0.85)
      const threeMonthLow = Math.round(currentPrice * 0.65)

      oneMonthTarget = `BTC: $${oneMonthLow.toLocaleString()} - $${oneMonthHigh.toLocaleString()}`
      threeMonthTarget = `BTC: $${threeMonthLow.toLocaleString()} - $${threeMonthHigh.toLocaleString()}`
    } else {
      const oneMonthHigh = Math.round(currentPrice * 1.08)
      const oneMonthLow = Math.round(currentPrice * 0.92)
      const threeMonthHigh = Math.round(currentPrice * 1.15)
      const threeMonthLow = Math.round(currentPrice * 0.85)

      oneMonthTarget = `BTC: $${oneMonthLow.toLocaleString()} - $${oneMonthHigh.toLocaleString()}`
      threeMonthTarget = `BTC: $${threeMonthLow.toLocaleString()} - $${threeMonthHigh.toLocaleString()}`
    }
  }

  return {
    oneMonth: {
      direction: oneMonthDirection.charAt(0).toUpperCase() + oneMonthDirection.slice(1),
      probability: oneMonthProb,
      priceTarget: oneMonthTarget,
    },
    threeMonth: {
      direction: threeMonthDirection.charAt(0).toUpperCase() + threeMonthDirection.slice(1),
      probability: threeMonthProb,
      priceTarget: threeMonthTarget,
    },
  }
}

function generateRisksAndRecommendations(analysis: any) {
  const { marketOutlook, marketData } = analysis

  const riskFactors = [
    "Regulatory uncertainty in major markets could impact cryptocurrency adoption",
    "Macroeconomic factors including inflation and interest rates affecting risk assets",
    "Market volatility remains high with potential for significant price swings",
    "Geopolitical tensions could influence global cryptocurrency sentiment",
  ]

  // Add specific risks based on current market conditions
  const bitcoin = marketData.find((coin: CoinGeckoMarketData) => coin.symbol === "btc")
  if (bitcoin && bitcoin.price_change_percentage_7d < -10) {
    riskFactors.push("Recent Bitcoin decline may indicate broader market weakness")
  }

  const recommendations = []

  if (marketOutlook === "bullish") {
    recommendations.push(
      "Consider dollar-cost averaging into major cryptocurrencies during market strength",
      "Maintain diversified portfolio with 60% BTC, 25% ETH, 15% quality altcoins",
      "Set trailing stop-losses to protect gains during upward momentum",
      "Monitor key resistance levels for potential profit-taking opportunities",
    )
  } else if (marketOutlook === "bearish") {
    recommendations.push(
      "Consider reducing position sizes and increasing cash reserves",
      "Focus on high-quality cryptocurrencies with strong fundamentals",
      "Set tight stop-losses to limit downside risk",
      "Wait for clear reversal signals before increasing exposure",
    )
  } else {
    recommendations.push(
      "Maintain balanced approach with regular portfolio rebalancing",
      "Focus on accumulating during market dips",
      "Monitor key technical levels for directional breakouts",
      "Keep some cash reserves for potential opportunities",
    )
  }

  recommendations.push("Always conduct thorough research before making investment decisions")

  return { riskFactors, recommendations }
}

export async function GET() {
  try {
    const { marketData, trendingCoins } = await fetchCoinGeckoData()
    const analysis = analyzeMarketData(marketData, trendingCoins)
    const predictions = generatePredictions(analysis)
    const { riskFactors, recommendations } = generateRisksAndRecommendations(analysis)

    const fullAnalysis = {
      id: `analysis_${Date.now()}`,
      timestamp: new Date().toISOString(),
      marketOutlook: analysis.marketOutlook,
      confidence: analysis.confidence,
      summary: `Based on real-time analysis of CoinGecko market data, the cryptocurrency market shows ${analysis.marketOutlook} sentiment with ${analysis.bullishPercentage.toFixed(0)}% of top cryptocurrencies showing positive 24-hour performance. Current market conditions suggest ${analysis.marketOutlook === "bullish" ? "continued upward momentum" : analysis.marketOutlook === "bearish" ? "potential further decline" : "sideways consolidation"} in the near term.`,
      keyInsights: analysis.keyInsights,
      predictions,
      riskFactors,
      recommendations,
      dataSource: "CoinGecko API - Real-time Market Data",
      aiModel: "VP Investments Analysis Engine",
    }

    return NextResponse.json({
      success: true,
      analysis: fullAnalysis,
    })
  } catch (error) {
    console.error("Error generating analysis:", error)
    return NextResponse.json({ success: false, error: "Failed to generate analysis" }, { status: 500 })
  }
}

export async function POST() {
  // Same logic for POST requests
  return GET()
}
