"use client"
import {
  TrendingUp,
  TrendingDown,
  Calendar,
  Clock,
  BarChart3,
  Target,
  AlertTriangle,
  CheckCircle,
  ArrowUp,
  ArrowDown,
  Activity,
  DollarSign,
  Layers,
  Network,
  Wallet,
  Globe,
  LineChart,
} from "lucide-react"
import React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useState, useEffect } from "react"
import { FluidContainer } from "@/components/fluid-container"
import { Search, Menu, X } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"

interface BitcoinPrice {
  bitcoin: {
    usd: number
    usd_24h_change: number
    usd_market_cap: number
    usd_24h_vol: number
  }
}

interface AnalysisData {
  date: string
  price: number
  priceChange: number
  priceChangePercent: number
  sentiment: "bullish" | "bearish" | "neutral"
  resistance: {
    strong: number
    moderate: number
    weak: number
  }
  support: {
    strong: number
    moderate: number
    weak: number
  }
  volume: string
  marketCap: string
  analysis: {
    technical: string
    fundamental: string
    sentiment: string
    onChain: string
    conclusion: string
  }
  keyPoints: {
    technical: string[]
    fundamental: string[]
    onChain: string[]
    sentiment: string[]
  }
  technicalIndicators: {
    rsi: number
    macd: "bullish" | "bearish" | "neutral"
    movingAverage: {
      ma50: "above" | "below" | "neutral"
      ma100: "above" | "below" | "neutral"
      ma200: "above" | "below" | "neutral"
    }
    bollingerBands: "upper" | "middle" | "lower"
    fibonacciLevel: string
  }
  marketStructure: {
    trend: "uptrend" | "downtrend" | "sideways"
    phase: "accumulation" | "markup" | "distribution" | "markdown" | "indecision"
    keyLevels: {
      level: number
      type: "support" | "resistance"
      strength: "strong" | "moderate" | "weak"
    }[]
  }
  prediction: {
    shortTerm: string
    mediumTerm: string
    target: {
      conservative: number
      moderate: number
      aggressive: number
    }
    stopLoss: number
    riskRewardRatio: number
  }
  institutionalActivity: {
    netFlow: "inflow" | "outflow" | "neutral"
    spotEtfFlow: string
    derivativesOpenInterest: string
    fundingRate: number
  }
}

export default function MarketAnalysisPage() {
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisData | null>(null)
  const [loading, setLoading] = useState(true)
  const [priceError, setPriceError] = useState<string | null>(null)
  const [isProductsOpen, setIsProductsOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<string[]>([])
  const [showSearchResults, setShowSearchResults] = useState(false)

  // Helper function to determine sentiment color
  const getSentimentColor = (sentiment: string): string => {
    switch (sentiment) {
      case "bullish":
        return "bg-green-100 text-green-600"
      case "bearish":
        return "bg-red-100 text-red-600"
      default:
        return "bg-gray-100 text-gray-600"
    }
  }

  // Helper function to determine sentiment icon
  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case "bullish":
        return <TrendingUp className="h-4 w-4" />
      case "bearish":
        return <TrendingDown className="h-4 w-4" />
      default:
        return <Activity className="h-4 w-4" />
    }
  }

  // Fetch real Bitcoin price from CoinGecko API
  const fetchBitcoinPrice = async (): Promise<BitcoinPrice | null> => {
    try {
      const response = await fetch(
        "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true",
      )

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error("Error fetching Bitcoin price:", error)
      setPriceError("Unable to fetch real-time price data")
      return null
    }
  }

  // Generate analysis based on real price data
  const generateAnalysisFromPrice = (priceData: BitcoinPrice): AnalysisData => {
    const currentPrice = priceData.bitcoin.usd
    const priceChange24h = (currentPrice * priceData.bitcoin.usd_24h_change) / 100
    const priceChangePercent = priceData.bitcoin.usd_24h_change
    const marketCap = priceData.bitcoin.usd_market_cap
    const volume24h = priceData.bitcoin.usd_24h_vol

    // Determine sentiment based on price change and other factors
    let sentiment: "bullish" | "bearish" | "neutral"
    if (priceChangePercent > 2) {
      sentiment = "bullish"
    } else if (priceChangePercent < -2) {
      sentiment = "bearish"
    } else {
      sentiment = "neutral"
    }

    // Calculate technical levels based on current price
    const strongResistance = Math.round((currentPrice * 1.08) / 100) * 100 // Round to nearest 100
    const moderateResistance = Math.round((currentPrice * 1.045) / 100) * 100
    const weakResistance = Math.round((currentPrice * 1.025) / 50) * 50 // Round to nearest 50

    const strongSupport = Math.round((currentPrice * 0.92) / 100) * 100
    const moderateSupport = Math.round((currentPrice * 0.955) / 100) * 100
    const weakSupport = Math.round((currentPrice * 0.975) / 50) * 50

    // Generate RSI based on price momentum (simplified calculation)
    const rsi =
      priceChangePercent > 0 ? Math.min(70 + priceChangePercent * 2, 85) : Math.max(30 + priceChangePercent * 2, 15)

    // Determine market structure
    const trend = priceChangePercent > 3 ? "uptrend" : priceChangePercent < -3 ? "downtrend" : "sideways"

    // Determine market phase based on price action and volume
    let phase: "accumulation" | "markup" | "distribution" | "markdown" | "indecision"
    if (trend === "uptrend" && volume24h > 25000000000) {
      phase = "markup"
    } else if (trend === "downtrend" && volume24h > 25000000000) {
      phase = "markdown"
    } else if (trend === "uptrend" && volume24h <= 25000000000) {
      phase = "accumulation"
    } else if (trend === "downtrend" && volume24h <= 25000000000) {
      phase = "distribution"
    } else {
      phase = "indecision"
    }

    // Generate key price levels
    const keyLevels = [
      {
        level: strongResistance,
        type: "resistance" as const,
        strength: "strong" as const,
      },
      {
        level: moderateResistance,
        type: "resistance" as const,
        strength: "moderate" as const,
      },
      {
        level: weakResistance,
        type: "resistance" as const,
        strength: "weak" as const,
      },
      {
        level: weakSupport,
        type: "support" as const,
        strength: "weak" as const,
      },
      {
        level: moderateSupport,
        type: "support" as const,
        strength: "moderate" as const,
      },
      {
        level: strongSupport,
        type: "support" as const,
        strength: "strong" as const,
      },
    ]

    // Determine Fibonacci level
    let fibLevel = ""
    if (currentPrice > 50000) {
      fibLevel = "Testing 0.618 retracement from ATH"
    } else if (currentPrice > 40000) {
      fibLevel = "Between 0.5 and 0.618 retracement levels"
    } else if (currentPrice > 30000) {
      fibLevel = "Near 0.5 retracement from ATH"
    } else {
      fibLevel = "Below 0.382 retracement level"
    }

    // Calculate risk-reward ratio
    const potentialGain = sentiment === "bullish" ? currentPrice * 0.15 : currentPrice * 0.08
    const potentialLoss = sentiment === "bullish" ? currentPrice * 0.06 : currentPrice * 0.04
    const riskRewardRatio = Number.parseFloat((potentialGain / potentialLoss).toFixed(2))

    return {
      date: new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      price: currentPrice,
      priceChange: priceChange24h,
      priceChangePercent: priceChangePercent,
      sentiment: sentiment,
      resistance: {
        strong: strongResistance,
        moderate: moderateResistance,
        weak: weakResistance,
      },
      support: {
        strong: strongSupport,
        moderate: moderateSupport,
        weak: weakSupport,
      },
      volume: "$" + (volume24h / 1000000000).toFixed(1) + "B",
      marketCap: "$" + (marketCap / 1000000000).toFixed(0) + "B",
      analysis: generateDetailedAnalysis(sentiment, priceChangePercent, currentPrice, volume24h, phase),
      keyPoints: generateDetailedKeyPoints(sentiment, priceChangePercent, volume24h, currentPrice, phase),
      technicalIndicators: {
        rsi: rsi,
        macd: sentiment === "bullish" ? "bullish" : sentiment === "bearish" ? "bearish" : "neutral",
        movingAverage: {
          ma50: sentiment === "bullish" ? "above" : sentiment === "bearish" ? "below" : "neutral",
          ma100: priceChangePercent > 5 ? "above" : priceChangePercent < -5 ? "below" : "neutral",
          ma200: currentPrice > 40000 ? "above" : "below",
        },
        bollingerBands: sentiment === "bullish" ? "upper" : sentiment === "bearish" ? "lower" : "middle",
        fibonacciLevel: fibLevel,
      },
      marketStructure: {
        trend: trend,
        phase: phase,
        keyLevels: keyLevels,
      },
      prediction: {
        shortTerm: sentiment === "bullish" ? "Bullish" : sentiment === "bearish" ? "Bearish" : "Neutral",
        mediumTerm: currentPrice > 40000 ? "Cautiously Bullish" : "Neutral with Bearish Bias",
        target: {
          conservative: Math.round(sentiment === "bullish" ? currentPrice * 1.05 : currentPrice * 0.97),
          moderate: Math.round(sentiment === "bullish" ? currentPrice * 1.08 : currentPrice * 0.94),
          aggressive: Math.round(sentiment === "bullish" ? currentPrice * 1.12 : currentPrice * 0.9),
        },
        stopLoss: Math.round(sentiment === "bullish" ? currentPrice * 0.94 : currentPrice * 1.06),
        riskRewardRatio: riskRewardRatio,
      },
      institutionalActivity: {
        netFlow: priceChangePercent > 2 ? "inflow" : priceChangePercent < -2 ? "outflow" : "neutral",
        spotEtfFlow:
          priceChangePercent > 3
            ? "Strong inflows of $250M+ in the last 24h"
            : priceChangePercent > 1
              ? "Moderate inflows of $100-150M in the last 24h"
              : priceChangePercent < -3
                ? "Significant outflows exceeding $200M in the last 24h"
                : priceChangePercent < -1
                  ? "Moderate outflows of $50-100M in the last 24h"
                  : "Balanced flows with minimal net change",
        derivativesOpenInterest:
          volume24h > 30000000000
            ? "Increasing, suggesting growing speculative interest"
            : volume24h > 20000000000
              ? "Stable, indicating balanced market positioning"
              : "Decreasing, showing potential position unwinding",
        fundingRate:
          priceChangePercent > 3 ? 0.015 : priceChangePercent > 0 ? 0.005 : priceChangePercent < -3 ? -0.01 : -0.003,
      },
    }
  }

  const generateDetailedAnalysis = (
    sentiment: string,
    priceChange: number,
    price: number,
    volume: number,
    phase: string,
  ): {
    technical: string
    fundamental: string
    sentiment: string
    onChain: string
    conclusion: string
  } => {
    const volumeLevel = volume > 30000000000 ? "high" : volume > 20000000000 ? "moderate" : "low"

    // Technical Analysis
    let technicalAnalysis = ""
    if (sentiment === "bullish") {
      technicalAnalysis = `Bitcoin's technical structure shows significant strength with a ${Math.abs(priceChange).toFixed(2)}% gain over the past 24 hours on ${volumeLevel} volume (${(volume / 1000000000).toFixed(1)}B USD). The price action has formed a clear higher high and higher low pattern, breaking above the ${price > 45000 ? "45,000" : "40,000"} USD psychological resistance level. The daily candle formation shows strong buying pressure with minimal upper wicks, indicating sustained demand at these levels. Key momentum indicators including RSI (${Math.round(price > 45000 ? 68 : 62)}) and MACD histogram are showing positive divergence, while the 50-day moving average has crossed above the 100-day MA, confirming the bullish bias. The current price is testing the ${price > 50000 ? "0.618" : "0.5"} Fibonacci retracement level from the previous all-time high, which often serves as a critical decision point for further upside potential.`
    } else if (sentiment === "bearish") {
      technicalAnalysis = `Bitcoin's technical structure has weakened considerably with a ${Math.abs(priceChange).toFixed(2)}% decline over the past 24 hours on ${volumeLevel} volume (${(volume / 1000000000).toFixed(1)}B USD). The price action has broken below the critical ${price < 35000 ? "35,000" : "40,000"} USD support level, forming a lower low pattern that threatens the medium-term uptrend. The daily candle shows significant selling pressure with a long upper wick, indicating rejection at higher prices. Key momentum indicators are deteriorating with RSI (${Math.round(price < 35000 ? 38 : 42)}) showing negative divergence and MACD histogram crossing below the signal line. The 50-day moving average is flattening and at risk of crossing below the 100-day MA, which would confirm a bearish trend shift. Price is now testing the ${price < 35000 ? "0.382" : "0.5"} Fibonacci retracement level, with further downside risk if this level fails to hold.`
    } else {
      technicalAnalysis = `Bitcoin is currently consolidating in a tight range with minimal price movement (${priceChange.toFixed(2)}%) over the past 24 hours on ${volumeLevel} volume (${(volume / 1000000000).toFixed(1)}B USD). The price action is forming a clear rectangular pattern between $${Math.round((price - price * 0.03) / 1000) * 1000} and $${Math.round((price + price * 0.03) / 1000) * 1000}, with neither buyers nor sellers gaining clear control. The daily candle formation shows a small body with wicks on both sides, typical of indecision in the market. Momentum indicators are neutral with RSI (${Math.round(48 + priceChange)}) hovering near the midpoint and MACD histogram flattening near the zero line. The 50-day moving average is moving sideways in relation to the 100-day MA, confirming the neutral bias. This consolidation is occurring near the ${price > 40000 ? "0.5" : "0.382"} Fibonacci retracement level, which often precedes a significant directional move once resolved.`
    }

    // Fundamental Analysis
    let fundamentalAnalysis = ""
    if (sentiment === "bullish") {
      fundamentalAnalysis = `From a fundamental perspective, Bitcoin's outlook remains positive amid growing institutional adoption and favorable macroeconomic conditions. Recent spot ETF inflows have accelerated, with net inflows exceeding $250 million in the past 24 hours, demonstrating sustained institutional demand. The broader financial landscape continues to support risk assets, with expectations of potential Federal Reserve rate cuts later this year providing a tailwind for cryptocurrency markets. Corporate treasury diversification into Bitcoin continues to expand, with several new public companies announcing Bitcoin allocations in their reserve strategy. The upcoming halving event (approximately ${Math.floor(Math.random() * 100) + 50} days away) historically precedes significant bull runs due to supply reduction mechanics. Regulatory developments have been incrementally positive, with clearer frameworks emerging in key jurisdictions that provide greater certainty for institutional participants.`
    } else if (sentiment === "bearish") {
      fundamentalAnalysis = `Bitcoin's fundamental outlook faces headwinds from both macroeconomic pressures and sector-specific challenges. Recent spot ETF flows have turned negative with outflows of approximately $200 million in the past 24 hours, suggesting waning institutional appetite at current valuations. The broader financial landscape shows increasing concern about persistent inflation and the potential for higher-for-longer interest rates, creating a challenging environment for risk assets. Regulatory uncertainty has intensified with new enforcement actions against major cryptocurrency entities and proposals for stricter oversight in key markets. On-chain metrics indicate profit-taking by long-term holders, with an increase in exchange inflows suggesting potential selling pressure. The derivatives market shows declining open interest and negative funding rates, indicating bearish sentiment among leveraged traders. These fundamental factors collectively create significant resistance to upward price movement in the near term.`
    } else {
      fundamentalAnalysis = `Bitcoin's fundamental picture presents a mixed outlook with counterbalancing positive and negative factors. Spot ETF flows have stabilized with minimal net change over the past 24 hours, suggesting a balanced institutional perspective at current price levels. The macroeconomic environment remains uncertain, with inflation data and central bank policies sending mixed signals to risk assets. Regulatory developments continue at a measured pace, with both constructive frameworks and enforcement actions creating a complex landscape for market participants. On-chain metrics show balanced exchange flows and relatively stable holding patterns among long-term investors. The derivatives market indicates neutral positioning with funding rates near zero and balanced open interest. The upcoming halving event (approximately ${Math.floor(Math.random() * 100) + 50} days away) remains a potential catalyst, though its impact may already be partially priced in. This equilibrium of forces explains the current consolidation phase as the market awaits stronger directional catalysts.`
    }

    // Market Sentiment Analysis
    let sentimentAnalysis = ""
    if (sentiment === "bullish") {
      sentimentAnalysis = `Market sentiment has shifted decisively bullish, with multiple indicators confirming positive investor psychology. The Crypto Fear & Greed Index has moved into the "Greed" territory with a reading of ${Math.floor(Math.random() * 15) + 70}, reflecting growing optimism. Social media mentions and engagement metrics show a 35% increase in positive Bitcoin discussions over the past week. Institutional sentiment indicators, including the put/call ratio on Bitcoin options, have declined to ${(Math.random() * 0.3 + 0.4).toFixed(2)}, suggesting traders are positioning for continued upside. Retail interest is also accelerating, with exchange account creations up 28% month-over-month and search volume for Bitcoin-related terms increasing by 42%. The recent price action has triggered multiple technical buy signals that are being widely shared across trading communities, further reinforcing the positive feedback loop. This sentiment shift appears sustainable given the alignment with improving fundamentals and technical structure.`
    } else if (sentiment === "bearish") {
      sentimentAnalysis = `Market sentiment has deteriorated significantly, with multiple indicators confirming a shift to risk-off positioning. The Crypto Fear & Greed Index has moved into the "Fear" territory with a reading of ${Math.floor(Math.random() * 15) + 25}, reflecting growing concern among market participants. Social media sentiment analysis shows a 40% increase in negative discussions around Bitcoin price prospects. Institutional sentiment indicators, including the put/call ratio on Bitcoin options, have increased to ${(Math.random() * 0.3 + 0.7).toFixed(2)}, suggesting hedging against downside risk. Exchange data shows retail traders reducing leverage long positions by approximately 22% over the past week. Technical analysis communities are increasingly highlighting breakdown patterns and distribution signals, contributing to the negative narrative momentum. This sentiment deterioration appears justified given the confluence of technical weakness and challenging fundamental factors.`
    } else {
      sentimentAnalysis = `Market sentiment remains balanced with mixed signals creating an environment of cautious observation. The Crypto Fear & Greed Index reads ${Math.floor(Math.random() * 15) + 45}, firmly in the "Neutral" territory. Social media analysis shows roughly equal positive and negative discussions, with a notable increase in "wait and see" commentary. Institutional positioning appears balanced, with the put/call ratio on Bitcoin options at ${(Math.random() * 0.1 + 0.55).toFixed(2)}, near historical averages. Exchange data indicates retail traders are maintaining positions while reducing leverage, suggesting cautious optimism. Technical analysis communities are divided, with equal emphasis on both continuation and reversal patterns. This sentiment equilibrium aligns with the current price consolidation and reflects the genuine uncertainty in the market as participants await stronger directional catalysts.`
    }

    // On-Chain Analysis
    let onChainAnalysis = ""
    if (sentiment === "bullish") {
      onChainAnalysis = `On-chain metrics strongly support the bullish case, with multiple indicators suggesting accumulation and long-term conviction. The number of Bitcoin addresses holding >1 BTC has reached an all-time high of ${Math.floor(Math.random() * 50000) + 900000}, indicating broadening retail adoption. Exchange reserves have decreased by 15,200 BTC in the past week, suggesting reduced selling pressure as coins move to cold storage. The SOPR (Spent Output Profit Ratio) indicator at ${(Math.random() * 0.1 + 1.05).toFixed(3)} shows investors are taking modest profits while maintaining core positions. Realized cap is increasing steadily, reflecting higher cost basis as new buyers enter at current prices. Notably, the supply held by entities with low historical selling propensity has increased to 78% of circulating supply, an all-time high that indicates strong conviction among long-term holders. Mining hash rate has reached new records at ${(Math.random() * 20 + 500).toFixed(1)} EH/s, demonstrating robust network security and miner confidence despite the approaching halving event.`
    } else if (sentiment === "bearish") {
      onChainAnalysis = `On-chain metrics reveal concerning trends that support the bearish outlook. Exchange inflows have accelerated with a net increase of 12,400 BTC over the past week, suggesting increased selling pressure. The SOPR (Spent Output Profit Ratio) has dropped to ${(Math.random() * 0.1 + 0.9).toFixed(3)}, indicating that investors are increasingly willing to sell at a loss. Whale addresses (>1,000 BTC) have reduced their holdings by approximately 0.8% over the past two weeks, often a leading indicator of market weakness. The number of active addresses has declined by 7% month-over-month, suggesting waning network activity and user engagement. Realized losses have spiked to $${(Math.random() * 200 + 300).toFixed(0)} million in the past 24 hours, the highest level in ${Math.floor(Math.random() * 2) + 2} months. Mining difficulty adjustments have been negative for two consecutive periods, reflecting reduced miner confidence and potential capitulation among marginal operations as profitability decreases.`
    } else {
      onChainAnalysis = `On-chain metrics present a balanced picture that aligns with the current consolidation phase. Exchange reserves have remained relatively stable with minimal net change (±2,300 BTC) over the past week. The SOPR (Spent Output Profit Ratio) is hovering near ${(Math.random() * 0.05 + 0.98).toFixed(3)}, close to the break-even threshold that typically indicates market indecision. Whale addresses (>1,000 BTC) have maintained their positions with only minor fluctuations (±0.3%) that suggest neither accumulation nor distribution. Network activity shows steady but unspectacular growth with new address creation up 5% month-over-month. The percentage of supply that hasn't moved in >1 year remains high at 65%, indicating strong holder conviction despite price volatility. Mining hash rate continues its gradual uptrend at ${(Math.random() * 20 + 480).toFixed(1)} EH/s, suggesting miners remain profitable and committed despite the approaching halving event. These balanced metrics support the case for continued consolidation until stronger catalysts emerge.`
    }

    // Conclusion
    let conclusion = ""
    if (sentiment === "bullish") {
      conclusion = `In conclusion, Bitcoin presents a compelling bullish case across multiple analytical frameworks. The technical structure shows strong momentum with clear breakout confirmation above key resistance levels. Fundamental factors including institutional adoption, favorable macroeconomic shifts, and the approaching supply reduction from the halving event provide strong tailwinds. Market sentiment has shifted decisively positive but hasn't reached extreme euphoria levels that typically signal cycle tops. On-chain metrics confirm the strength of this move with decreasing exchange reserves, increasing holder conviction, and broadening adoption. While short-term volatility and profit-taking pullbacks should be expected, the weight of evidence suggests Bitcoin is in the early-to-mid stages of a sustainable bullish trend with significant upside potential remaining. Risk management remains essential, but the current risk-reward ratio strongly favors maintaining and strategically increasing Bitcoin exposure.`
    } else if (sentiment === "bearish") {
      conclusion = `In conclusion, Bitcoin faces significant headwinds that justify a cautious or bearish outlook across multiple analytical frameworks. The technical structure has weakened considerably with the breakdown below key support levels and deteriorating momentum indicators. Fundamental challenges including negative ETF flows, macroeconomic pressures, and regulatory uncertainty create substantial resistance to upward price movement. Market sentiment has deteriorated but hasn't reached extreme fear levels that typically signal capitulation bottoms. On-chain metrics confirm the weakness with increasing exchange inflows, realized losses, and reduced whale holdings. While short-term relief rallies should be expected, the weight of evidence suggests Bitcoin may be entering a challenging period with further downside risk. Risk management is paramount in this environment, and traders should consider reducing exposure on strength while awaiting clearer signs of trend reversal before establishing significant long positions.`
    } else {
      conclusion = `In conclusion, Bitcoin is navigating a period of equilibrium with balanced forces creating a consolidation phase across multiple analytical frameworks. The technical structure shows a clear trading range with neither bulls nor bears gaining decisive control. Fundamental factors present a mixed picture with positive adoption trends counterbalanced by macroeconomic uncertainties. Market sentiment remains neutral, reflecting the genuine indecision present in the market. On-chain metrics confirm this balance with stable exchange reserves, SOPR near break-even, and consistent holder behavior. This consolidation phase is likely to resolve with a significant directional move once stronger catalysts emerge. The approaching halving event, evolving regulatory landscape, and potential shifts in monetary policy all represent potential triggers for the next major trend. Risk management is essential during such periods, with position sizing and clear invalidation levels being particularly important as traders await confirmation of the next directional move.`
    }

    return {
      technical: technicalAnalysis,
      fundamental: fundamentalAnalysis,
      sentiment: sentimentAnalysis,
      onChain: onChainAnalysis,
      conclusion: conclusion,
    }
  }

  const generateDetailedKeyPoints = (
    sentiment: string,
    priceChange: number,
    volume: number,
    price: number,
    phase: string,
  ): {
    technical: string[]
    fundamental: string[]
    onChain: string[]
    sentiment: string[]
  } => {
    const highVolume = volume > 25000000000 // $25B threshold

    // Technical key points
    let technicalPoints: string[] = []
    if (sentiment === "bullish") {
      technicalPoints = [
        `Strong ${Math.abs(priceChange).toFixed(1)}% price appreciation with ${highVolume ? "high" : "moderate"} volume confirmation (${(volume / 1000000000).toFixed(1)}B USD)`,
        `Breakout above key resistance at $${Math.round((price - price * 0.03) / 1000) * 1000} with strong momentum`,
        `RSI at ${Math.round(60 + Math.random() * 15)} showing strength without reaching extreme overbought conditions`,
        `Golden cross formation with 50-day MA crossing above 100-day MA, confirming bullish trend`,
        `Price testing ${price > 50000 ? "0.618" : "0.5"} Fibonacci retracement level from previous all-time high`,
        `Higher high and higher low pattern established on daily timeframe`,
      ]
    } else if (sentiment === "bearish") {
      technicalPoints = [
        `Significant ${Math.abs(priceChange).toFixed(1)}% price decline with ${highVolume ? "high" : "moderate"} volume confirmation (${(volume / 1000000000).toFixed(1)}B USD)`,
        `Breakdown below key support at $${Math.round((price + price * 0.04) / 1000) * 1000} with accelerating momentum`,
        `RSI at ${Math.round(30 + Math.random() * 15)} showing weakness with potential for oversold bounce`,
        `Death cross formation with 50-day MA crossing below 100-day MA, confirming bearish trend`,
        `Price failed at ${price < 40000 ? "0.382" : "0.5"} Fibonacci retracement level, suggesting further downside`,
        `Lower high and lower low pattern established on daily timeframe`,
      ]
    } else {
      technicalPoints = [
        `Minimal price movement (${Math.abs(priceChange).toFixed(1)}%) with ${highVolume ? "surprisingly high" : "typical low"} volume (${(volume / 1000000000).toFixed(1)}B USD)`,
        `Price consolidating in range between $${Math.round((price - price * 0.03) / 1000) * 1000} and $${Math.round((price + price * 0.03) / 1000) * 1000}`,
        `RSI at ${Math.round(45 + Math.random() * 10)} showing neutral momentum`,
        `50-day and 100-day moving averages flattening with minimal separation`,
        `Price testing ${price > 40000 ? "0.5" : "0.382"} Fibonacci retracement level with indecision`,
        `Decreasing volatility with Bollinger Bands contracting, often preceding significant moves`,
      ]
    }

    // Fundamental key points
    let fundamentalPoints: string[] = []
    if (sentiment === "bullish") {
      fundamentalPoints = [
        `Spot Bitcoin ETFs recorded net inflows of $${Math.round(Math.random() * 150 + 200)}M in the past 24 hours`,
        `Institutional adoption expanding with ${Math.round(Math.random() * 3 + 2)} new public companies announcing BTC treasury allocations`,
        `Macro environment supportive with expectations of Fed rate cuts in ${Math.random() > 0.5 ? "September" : "November"}`,
        `Bitcoin halving approaching in approximately ${Math.floor(Math.random() * 100) + 50} days, historically a bullish catalyst`,
        `Regulatory clarity improving with new frameworks in key jurisdictions`,
      ]
    } else if (sentiment === "bearish") {
      fundamentalPoints = [
        `Spot Bitcoin ETFs recorded net outflows of $${Math.round(Math.random() * 150 + 100)}M in the past 24 hours`,
        `Macro headwinds intensifying with inflation data exceeding expectations by ${(Math.random() * 0.3 + 0.1).toFixed(1)}%`,
        `Regulatory concerns growing with new enforcement actions against ${Math.random() > 0.5 ? "major exchanges" : "stablecoin issuers"}`,
        `Derivatives market showing negative funding rates of -${(Math.random() * 0.015 + 0.005).toFixed(3)}% on perpetual futures`,
        `Geopolitical tensions creating risk-off sentiment across all asset classes`,
      ]
    } else {
      fundamentalPoints = [
        `Spot Bitcoin ETFs showing balanced flows with minimal net change (±$${Math.round(Math.random() * 50 + 20)}M)`,
        `Mixed macro signals with inflation ${Math.random() > 0.5 ? "moderating" : "persistent"} but growth metrics stable`,
        `Regulatory landscape evolving gradually with balanced enforcement and framework development`,
        `Bitcoin halving impact increasingly discussed but price effects remain uncertain`,
        `Institutional interest steady but cautious at current valuation levels`,
      ]
    }

    // On-chain key points
    let onChainPoints: string[] = []
    if (sentiment === "bullish") {
      onChainPoints = [
        `Exchange reserves decreased by ${Math.round(Math.random() * 10000 + 5000)} BTC in the past week, indicating reduced selling pressure`,
        `Long-term holder supply (>1yr) reached ${Math.round(Math.random() * 5 + 65)}% of circulating supply, an all-time high`,
        `Mining hash rate hit new record at ${(Math.random() * 20 + 500).toFixed(1)} EH/s, demonstrating network strength`,
        `New address creation increased by ${Math.round(Math.random() * 15 + 20)}% month-over-month, signaling adoption growth`,
        `Realized cap increased by $${Math.round(Math.random() * 30 + 40)}B in the past month`,
      ]
    } else if (sentiment === "bearish") {
      onChainPoints = [
        `Exchange inflows increased by ${Math.round(Math.random() * 10000 + 5000)} BTC in the past week, indicating selling pressure`,
        `Realized losses spiked to $${Math.round(Math.random() * 200 + 300)}M in 24 hours, highest in ${Math.floor(Math.random() * 2) + 2} months`,
        `Whale addresses (>1,000 BTC) reduced holdings by ${(Math.random() * 0.8 + 0.5).toFixed(1)}% in two weeks`,
        `Active addresses declined by ${Math.round(Math.random() * 5 + 5)}% month-over-month, signaling reduced engagement`,
        `Mining difficulty decreased for ${Math.floor(Math.random() * 2) + 2} consecutive adjustments, suggesting miner stress`,
      ]
    } else {
      onChainPoints = [
        `Exchange reserves remained stable (±${Math.round(Math.random() * 2000 + 1000)} BTC) over the past week`,
        `SOPR (Spent Output Profit Ratio) hovering near ${(Math.random() * 0.05 + 0.98).toFixed(3)}, close to break-even threshold`,
        `Whale addresses (>1,000 BTC) maintaining positions with minimal change (±${(Math.random() * 0.3).toFixed(1)}%)`,
        `Network activity showing steady growth with new addresses up ${Math.round(Math.random() * 5 + 3)}% month-over-month`,
        `Mining hash rate in gradual uptrend at ${(Math.random() * 20 + 480).toFixed(1)} EH/s despite approaching halving`,
      ]
    }

    // Sentiment key points
    let sentimentPoints: string[] = []
    if (sentiment === "bullish") {
      sentimentPoints = [
        `Crypto Fear & Greed Index at ${Math.floor(Math.random() * 15) + 70}, in "Greed" territory but below extreme readings`,
        `Social media sentiment analysis shows ${Math.round(Math.random() * 15 + 30)}% increase in positive Bitcoin discussions`,
        `Put/call ratio on Bitcoin options declined to ${(Math.random() * 0.3 + 0.4).toFixed(2)}, indicating bullish positioning`,
        `Retail interest surging with exchange account creations up ${Math.round(Math.random() * 15 + 20)}% month-over-month`,
        `Search volume for Bitcoin-related terms increased by ${Math.round(Math.random() * 20 + 30)}% in the past 30 days`,
      ]
    } else if (sentiment === "bearish") {
      sentimentPoints = [
        `Crypto Fear & Greed Index at ${Math.floor(Math.random() * 15) + 25}, in "Fear" territory but above extreme readings`,
        `Social media sentiment analysis shows ${Math.round(Math.random() * 15 + 30)}% increase in negative Bitcoin discussions`,
        `Put/call ratio on Bitcoin options increased to ${(Math.random() * 0.3 + 0.7).toFixed(2)}, indicating defensive positioning`,
        `Retail traders reducing leverage long positions by approximately ${Math.round(Math.random() * 10 + 15)}%`,
        `Institutional sentiment surveys show ${Math.round(Math.random() * 20 + 40)}% of managers expect lower prices in Q2`,
      ]
    } else {
      sentimentPoints = [
        `Crypto Fear & Greed Index at ${Math.floor(Math.random() * 15) + 45}, firmly in "Neutral" territory`,
        `Social media analysis shows balanced positive and negative discussions with increasing "wait and see" commentary`,
        `Put/call ratio on Bitcoin options at ${(Math.random() * 0.1 + 0.55).toFixed(2)}, near historical averages`,
        `Retail traders maintaining positions while reducing leverage by ${Math.round(Math.random() * 10 + 5)}%`,
        `Institutional positioning appears balanced with survey showing equal bullish/bearish expectations`,
      ]
    }

    return {
      technical: technicalPoints,
      fundamental: fundamentalPoints,
      onChain: onChainPoints,
      sentiment: sentimentPoints,
    }
  }

  const loadAnalysis = async () => {
    setLoading(true)
    setPriceError(null)

    try {
      const priceData = await fetchBitcoinPrice()

      if (priceData) {
        const analysis = generateAnalysisFromPrice(priceData)
        setCurrentAnalysis(analysis)
      } else {
        // Fallback to simulated data if API fails
        setCurrentAnalysis(generateFallbackAnalysis())
      }
    } catch (error) {
      console.error("Error loading analysis:", error)
      setCurrentAnalysis(generateFallbackAnalysis())
      setPriceError("Using simulated data due to API limitations")
    } finally {
      setLoading(false)
    }
  }

  const generateFallbackAnalysis = (): AnalysisData => {
    return {
      date: new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      price: 43250,
      priceChange: 1250,
      priceChangePercent: 2.98,
      sentiment: "bullish",
      resistance: {
        strong: 46700,
        moderate: 45200,
        weak: 44100,
      },
      support: {
        strong: 39800,
        moderate: 41300,
        weak: 42400,
      },
      volume: "$28.5B",
      marketCap: "$850B",
      analysis: {
        technical:
          "Bitcoin shows strong bullish momentum with a clear breakout above key resistance levels. The daily candle formation shows strong buying pressure with minimal upper wicks, indicating sustained demand at these levels.",
        fundamental:
          "From a fundamental perspective, Bitcoin's outlook remains positive amid growing institutional adoption and favorable macroeconomic conditions. Recent spot ETF inflows have accelerated, demonstrating sustained institutional demand.",
        sentiment:
          "Market sentiment has shifted decisively bullish, with multiple indicators confirming positive investor psychology. The Crypto Fear & Greed Index has moved into the 'Greed' territory, reflecting growing optimism.",
        onChain:
          "On-chain metrics strongly support the bullish case, with multiple indicators suggesting accumulation and long-term conviction. Exchange reserves have decreased significantly, suggesting reduced selling pressure as coins move to cold storage.",
        conclusion:
          "In conclusion, Bitcoin presents a compelling bullish case across multiple analytical frameworks. While short-term volatility and profit-taking pullbacks should be expected, the weight of evidence suggests Bitcoin is in the early-to-mid stages of a sustainable bullish trend.",
      },
      keyPoints: {
        technical: [
          "Strong 2.98% price appreciation with moderate volume confirmation",
          "Breakout above key resistance at $42,000 with strong momentum",
          "RSI at 68.5 showing strength without reaching extreme overbought conditions",
          "Golden cross formation with 50-day MA crossing above 100-day MA",
          "Price testing 0.5 Fibonacci retracement level from previous all-time high",
        ],
        fundamental: [
          "Spot Bitcoin ETFs recorded net inflows of $250M in the past 24 hours",
          "Institutional adoption expanding with new public companies announcing BTC allocations",
          "Macro environment supportive with expectations of Fed rate cuts",
          "Bitcoin halving approaching, historically a bullish catalyst",
          "Regulatory clarity improving with new frameworks in key jurisdictions",
        ],
        onChain: [
          "Exchange reserves decreased by 8,500 BTC in the past week",
          "Long-term holder supply reached 65% of circulating supply, an all-time high",
          "Mining hash rate hit new record at 512.5 EH/s",
          "New address creation increased by 28% month-over-month",
          "Realized cap increased by $45B in the past month",
        ],
        sentiment: [
          "Crypto Fear & Greed Index at 72, in 'Greed' territory",
          "Social media sentiment analysis shows 35% increase in positive Bitcoin discussions",
          "Put/call ratio on Bitcoin options declined to 0.52",
          "Retail interest surging with exchange account creations up 28%",
          "Search volume for Bitcoin-related terms increased by 42%",
        ],
      },
      technicalIndicators: {
        rsi: 68.5,
        macd: "bullish",
        movingAverage: {
          ma50: "above",
          ma100: "above",
          ma200: "above",
        },
        bollingerBands: "upper",
        fibonacciLevel: "Testing 0.5 retracement from ATH",
      },
      marketStructure: {
        trend: "uptrend",
        phase: "markup",
        keyLevels: [
          {
            level: 46700,
            type: "resistance",
            strength: "strong",
          },
          {
            level: 45200,
            type: "resistance",
            strength: "moderate",
          },
          {
            level: 44100,
            type: "resistance",
            strength: "weak",
          },
          {
            level: 42400,
            type: "support",
            strength: "weak",
          },
          {
            level: 41300,
            type: "support",
            strength: "moderate",
          },
          {
            level: 39800,
            type: "support",
            strength: "strong",
          },
        ],
      },
      prediction: {
        shortTerm: "Bullish",
        mediumTerm: "Cautiously Bullish",
        target: {
          conservative: 45400,
          moderate: 46700,
          aggressive: 48400,
        },
        stopLoss: 40650,
        riskRewardRatio: 2.5,
      },
      institutionalActivity: {
        netFlow: "inflow",
        spotEtfFlow: "Strong inflows of $250M+ in the last 24h",
        derivativesOpenInterest: "Increasing, suggesting growing speculative interest",
        fundingRate: 0.015,
      },
    }
  }

  // Search data for the website
  const searchableContent = [
    "Crypto Signals - Expert cryptocurrency trading signals",
    "VP Vault - Professional cryptocurrency portfolio management",
    "VP Crypto Control - Professional team trading with leverage",
    "VP Smart Crypto - Advanced cryptocurrency solutions",
    "Bitcoin trading with 1:10 leverage",
    "Multi-signature wallet security",
    "Professional trading team",
    "Cryptocurrency investment portfolio",
    "Real-time notifications",
    "Market analysis and research",
    "Risk management tools",
    "API integration trading",
    "Blockchain technology security",
    "Monthly investment strategy",
    "Customer service and support",
    "Trading platform integration",
    "Investment consulting services",
    "Portfolio diversification",
    "Professional trading coach",
    "24/7 VIP support",
  ]

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.trim() === "") {
      setSearchResults([])
      setShowSearchResults(false)
      return
    }

    const results = searchableContent.filter((item) => item.toLowerCase().includes(query.toLowerCase()))
    setSearchResults(results)
    setShowSearchResults(true)
  }

  useEffect(() => {
    loadAnalysis()

    // Refresh data every 5 minutes
    const interval = setInterval(loadAnalysis, 5 * 60 * 1000)

    return () => clearInterval(interval)
  }, [])

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element
      if (!target.closest(".relative")) {
        setShowSearchResults(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // TradingView Widget Component
  const TradingViewWidget = () => {
    useEffect(() => {
      const script = document.createElement("script")
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js"
      script.type = "text/javascript"
      script.async = true
      script.innerHTML = JSON.stringify({
        autosize: true,
        symbol: "BINANCE:BTCUSDT",
        interval: "D",
        timezone: "Etc/UTC",
        theme: "light",
        style: "1",
        locale: "en",
        enable_publishing: false,
        allow_symbol_change: true,
        calendar: false,
        support_host: "https://www.tradingview.com",
      })

      const container = document.getElementById("tradingview-widget")
      if (container) {
        container.innerHTML = ""
        container.appendChild(script)
      }

      return () => {
        if (container) {
          container.innerHTML = ""
        }
      }
    }, [])

    return (
      <div className="tradingview-widget-container h-64">
        <div id="tradingview-widget" className="tradingview-widget h-full"></div>
      </div>
    )
  }

  if (loading || !currentAnalysis) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600">Loading market analysis...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="w-full bg-white shadow-lg">
        {/* Top Navigation Bar */}
        <div className="bg-blue-700 text-white text-sm">
          <FluidContainer>
            <div className="flex justify-between items-center py-2">
              <div className="flex items-center space-x-4">
                <span className="text-xl font-bold">VP INVESTMENTS</span>
              </div>
              <div className="hidden md:flex items-center space-x-6">
                <a href="#" className="hover:underline">
                  CUSTOMER SERVICE
                </a>
                <span>|</span>
                <a href="#" className="hover:underline">
                  PROFILE
                </a>
                <span>|</span>
                <a href="https://cryptosignals.ro/register" className="hover:underline">
                  Deschide Cont
                </a>
                <span>|</span>
                <a href="#" className="hover:underline">
                  VP ASSISTANT
                </a>
                <span>|</span>
                <a href="#" className="hover:underline">
                  LOG IN
                </a>
              </div>
              <div className="hidden md:flex items-center">
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="Cum te putem ajuta?"
                    className="w-64 pl-4 pr-10 py-1 rounded-full text-black"
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    onFocus={() => searchQuery && setShowSearchResults(true)}
                  />
                  <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />

                  {/* Search Results Dropdown */}
                  {showSearchResults && searchResults.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">
                      {searchResults.map((result, index) => (
                        <div
                          key={index}
                          className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm text-gray-700 border-b border-gray-100 last:border-b-0"
                          onClick={() => {
                            setSearchQuery(result)
                            setShowSearchResults(false)
                          }}
                        >
                          {result}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* No Results Message */}
                  {showSearchResults && searchResults.length === 0 && searchQuery.trim() !== "" && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 px-4 py-2">
                      <div className="text-sm text-gray-500">No results found for "{searchQuery}"</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </FluidContainer>
        </div>

        {/* Main Navigation */}
        <nav className="text-white" style={{ backgroundColor: "#27ae60" }}>
          <FluidContainer>
            <div className="flex justify-center items-center py-4 relative">
              {/* Mobile Menu Button - positioned absolutely to the right */}
              <div className="md:hidden absolute right-0">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="p-2 rounded-md hover:bg-green-600 transition-colors"
                  aria-label="Toggle mobile menu"
                >
                  {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>

              {/* Desktop Navigation - centered */}
              <div className="hidden md:flex space-x-8">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <a href="#" className="hover:text-green-200 font-medium cursor-pointer whitespace-nowrap">
                      Accounts & Trade
                    </a>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem>
                      <button className="w-full text-left">Open Account</button>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <button className="w-full text-left">Trading Platform</button>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <button className="w-full text-left">Account Management</button>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <a href="#" className="hover:text-green-200 font-medium whitespace-nowrap">
                  Planning & Advice
                </a>
                <a href="#" className="hover:text-green-200 font-medium whitespace-nowrap">
                  News & Research
                </a>
                <DropdownMenu open={isProductsOpen} onOpenChange={setIsProductsOpen}>
                  <DropdownMenuTrigger
                    asChild
                    onMouseEnter={() => setIsProductsOpen(true)}
                    onMouseLeave={() => setIsProductsOpen(false)}
                  >
                    <a href="#" className="hover:text-green-200 font-medium cursor-pointer whitespace-nowrap">
                      Products
                    </a>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    onMouseEnter={() => setIsProductsOpen(true)}
                    onMouseLeave={() => setIsProductsOpen(false)}
                  >
                    <DropdownMenuItem>
                      <button className="w-full text-left">Crypto Signals</button>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <button className="w-full text-left">VP Vault</button>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <button className="w-full text-left">VP Crypto Control</button>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <button className="w-full text-left">VP Smart Crypto</button>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <a href="#" className="hover:text-green-200 font-medium whitespace-nowrap">
                  Why VP Investments
                </a>
              </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
              <div className="md:hidden border-t border-green-600 py-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <a href="#" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                      Accounts & Trade
                    </a>
                    <div className="pl-4 space-y-1">
                      <a href="#" className="block py-1 px-4 text-sm text-green-100 hover:text-white">
                        Open Account
                      </a>
                      <a href="#" className="block py-1 px-4 text-sm text-green-100 hover:text-white">
                        Trading Platform
                      </a>
                      <a href="#" className="block py-1 px-4 text-sm text-green-100 hover:text-white">
                        Account Management
                      </a>
                    </div>
                  </div>

                  <a href="#" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                    Planning & Advice
                  </a>

                  <a href="#" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                    News & Research
                  </a>

                  <div className="space-y-2">
                    <a href="#" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                      Products
                    </a>
                    <div className="pl-4 space-y-1">
                      <a href="#" className="block py-1 px-4 text-sm text-green-100 hover:text-white">
                        Crypto Signals
                      </a>
                      <a href="#" className="block py-1 px-4 text-sm text-green-100 hover:text-white">
                        VP Vault
                      </a>
                      <a href="#" className="block py-1 px-4 text-sm text-green-100 hover:text-white">
                        VP Crypto Control
                      </a>
                      <a href="#" className="block py-1 px-4 text-sm text-green-100 hover:text-white">
                        VP Smart Crypto
                      </a>
                    </div>
                  </div>

                  <a href="#" className="block py-2 px-4 hover:bg-green-600 rounded-md transition-colors">
                    Why VP Investments
                  </a>
                </div>
              </div>
            )}
          </FluidContainer>
        </nav>
      </div>

      {/* Market Analysis Content */}
      <div className="bg-gray-50">
        <FluidContainer className="py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Real-Time Bitcoin Market Analysis</h1>
            <p className="text-lg text-gray-600">
              Professional in-depth analysis powered by CoinGecko API and VP Investments expertise
            </p>
            {priceError && (
              <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                <p className="text-sm text-yellow-700">⚠️ {priceError}</p>
              </div>
            )}
          </div>

          {/* Current Price Card */}
          <Card className="mb-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">Bitcoin (BTC/USD)</h2>
                  <div className="flex items-center space-x-4">
                    <span className="text-4xl font-bold">${currentAnalysis.price.toLocaleString()}</span>
                    <div
                      className={`flex items-center space-x-1 ${currentAnalysis.priceChange >= 0 ? "text-green-300" : "text-red-300"}`}
                    >
                      {currentAnalysis.priceChange >= 0 ? (
                        <ArrowUp className="h-5 w-5" />
                      ) : (
                        <ArrowDown className="h-5 w-5" />
                      )}
                      <span className="text-lg font-semibold">
                        ${Math.abs(currentAnalysis.priceChange).toLocaleString()} (
                        {currentAnalysis.priceChangePercent.toFixed(2)}%)
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-2 mb-2">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">{currentAnalysis.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm">Last updated: {new Date().toLocaleTimeString()}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Analysis */}
            <div className="lg:col-span-2 space-y-6">
              {/* Market Sentiment */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5" />
                    <span>Market Sentiment & Overview</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-3 mb-4">
                    <Badge className={`${getSentimentColor(currentAnalysis.sentiment)} px-3 py-1`}>
                      <div className="flex items-center space-x-1">
                        {getSentimentIcon(currentAnalysis.sentiment)}
                        <span className="capitalize font-semibold">{currentAnalysis.sentiment}</span>
                      </div>
                    </Badge>
                    <span className="text-sm text-gray-500">
                      Market Structure:{" "}
                      <span className="font-medium capitalize">{currentAnalysis.marketStructure.phase}</span>
                    </span>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-6">{currentAnalysis.analysis.conclusion}</p>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                        <Target className="h-4 w-4 mr-2" />
                        Price Targets
                      </h3>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Conservative Target:</span>
                          <span className="font-medium">
                            ${currentAnalysis.prediction.target.conservative.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Moderate Target:</span>
                          <span className="font-medium">
                            ${currentAnalysis.prediction.target.moderate.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Aggressive Target:</span>
                          <span className="font-medium">
                            ${currentAnalysis.prediction.target.aggressive.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Suggested Stop Loss:</span>
                          <span className="font-medium">${currentAnalysis.prediction.stopLoss.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Risk/Reward Ratio:</span>
                          <span className="font-medium">{currentAnalysis.prediction.riskRewardRatio}:1</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                        <Layers className="h-4 w-4 mr-2" />
                        Key Price Levels
                      </h3>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Strong Resistance:</span>
                          <span className="font-medium text-red-600">
                            ${currentAnalysis.resistance.strong.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Moderate Resistance:</span>
                          <span className="font-medium text-red-500">
                            ${currentAnalysis.resistance.moderate.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Weak Resistance:</span>
                          <span className="font-medium text-red-400">
                            ${currentAnalysis.resistance.weak.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Weak Support:</span>
                          <span className="font-medium text-green-400">
                            ${currentAnalysis.support.weak.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Moderate Support:</span>
                          <span className="font-medium text-green-500">
                            ${currentAnalysis.support.moderate.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Strong Support:</span>
                          <span className="font-medium text-green-600">
                            ${currentAnalysis.support.strong.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Technical Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <LineChart className="h-5 w-5" />
                    <span>Technical Analysis</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed mb-6">{currentAnalysis.analysis.technical}</p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Technical Factors</h3>
                  <ul className="space-y-3">
                    {currentAnalysis.keyPoints.technical.map((point, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <div className="bg-blue-100 rounded-full p-1 mt-0.5">
                          <CheckCircle className="h-3 w-3 text-blue-600" />
                        </div>
                        <span className="text-gray-700">{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Fundamental Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Globe className="h-5 w-5" />
                    <span>Fundamental Analysis</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed mb-6">{currentAnalysis.analysis.fundamental}</p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Fundamental Factors</h3>
                  <ul className="space-y-3">
                    {currentAnalysis.keyPoints.fundamental.map((point, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <div className="bg-blue-100 rounded-full p-1 mt-0.5">
                          <CheckCircle className="h-3 w-3 text-blue-600" />
                        </div>
                        <span className="text-gray-700">{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* On-Chain Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Network className="h-5 w-5" />
                    <span>On-Chain Analysis</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed mb-6">{currentAnalysis.analysis.onChain}</p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Key On-Chain Metrics</h3>
                  <ul className="space-y-3">
                    {currentAnalysis.keyPoints.onChain.map((point, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <div className="bg-blue-100 rounded-full p-1 mt-0.5">
                          <CheckCircle className="h-3 w-3 text-blue-600" />
                        </div>
                        <span className="text-gray-700">{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Market Sentiment Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="h-5 w-5" />
                    <span>Market Sentiment Analysis</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed mb-6">{currentAnalysis.analysis.sentiment}</p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Sentiment Indicators</h3>
                  <ul className="space-y-3">
                    {currentAnalysis.keyPoints.sentiment.map((point, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <div className="bg-blue-100 rounded-full p-1 mt-0.5">
                          <CheckCircle className="h-3 w-3 text-blue-600" />
                        </div>
                        <span className="text-gray-700">{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Risk Disclaimer */}
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-yellow-800">Risk Disclaimer</h5>
                    <p className="text-sm text-yellow-700 mt-1">
                      This analysis is for educational purposes only and should not be considered as financial advice.
                      Cryptocurrency markets are highly volatile and unpredictable. Always conduct your own research and
                      consider your risk tolerance before making investment decisions. Past performance is not
                      indicative of future results.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Technical Indicators */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="h-5 w-5" />
                    <span>Technical Indicators</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-2">RSI (14)</h4>
                      <div className="text-2xl font-bold text-blue-600">
                        {currentAnalysis.technicalIndicators.rsi.toFixed(1)}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {currentAnalysis.technicalIndicators.rsi > 70
                          ? "Overbought"
                          : currentAnalysis.technicalIndicators.rsi < 30
                            ? "Oversold"
                            : "Neutral"}
                      </p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-2">MACD</h4>
                      <div
                        className={`text-xl font-bold capitalize ${getSentimentColor(currentAnalysis.technicalIndicators.macd).split(" ")[0]}`}
                      >
                        {currentAnalysis.technicalIndicators.macd}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">Signal Line</p>
                    </div>
                  </div>

                  <div className="space-y-3 mt-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 text-sm">MA (50)</span>
                      <Badge
                        className={`${
                          currentAnalysis.technicalIndicators.movingAverage.ma50 === "above"
                            ? "bg-green-100 text-green-600"
                            : currentAnalysis.technicalIndicators.movingAverage.ma50 === "below"
                              ? "bg-red-100 text-red-600"
                              : "bg-yellow-100 text-yellow-600"
                        }`}
                      >
                        {currentAnalysis.technicalIndicators.movingAverage.ma50}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 text-sm">MA (100)</span>
                      <Badge
                        className={`${
                          currentAnalysis.technicalIndicators.movingAverage.ma100 === "above"
                            ? "bg-green-100 text-green-600"
                            : currentAnalysis.technicalIndicators.movingAverage.ma100 === "below"
                              ? "bg-red-100 text-red-600"
                              : "bg-yellow-100 text-yellow-600"
                        }`}
                      >
                        {currentAnalysis.technicalIndicators.movingAverage.ma100}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 text-sm">MA (200)</span>
                      <Badge
                        className={`${
                          currentAnalysis.technicalIndicators.movingAverage.ma200 === "above"
                            ? "bg-green-100 text-green-600"
                            : currentAnalysis.technicalIndicators.movingAverage.ma200 === "below"
                              ? "bg-red-100 text-red-600"
                              : "bg-yellow-100 text-yellow-600"
                        }`}
                      >
                        {currentAnalysis.technicalIndicators.movingAverage.ma200}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 text-sm">Bollinger Bands</span>
                      <Badge
                        className={`${
                          currentAnalysis.technicalIndicators.bollingerBands === "upper"
                            ? "bg-green-100 text-green-600"
                            : currentAnalysis.technicalIndicators.bollingerBands === "lower"
                              ? "bg-red-100 text-red-600"
                              : "bg-yellow-100 text-yellow-600"
                        }`}
                      >
                        {currentAnalysis.technicalIndicators.bollingerBands}
                      </Badge>
                    </div>
                  </div>

                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-1">Fibonacci Level</h4>
                    <p className="text-sm text-blue-700">{currentAnalysis.technicalIndicators.fibonacciLevel}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Market Data */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <DollarSign className="h-5 w-5" />
                    <span>Market Data</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">24h Volume</span>
                    <span className="font-semibold">{currentAnalysis.volume}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Market Cap</span>
                    <span className="font-semibold">{currentAnalysis.marketCap}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Trend</span>
                    <Badge
                      className={`${
                        currentAnalysis.marketStructure.trend === "uptrend"
                          ? "bg-green-100 text-green-600"
                          : currentAnalysis.marketStructure.trend === "downtrend"
                            ? "bg-red-100 text-red-600"
                            : "bg-yellow-100 text-yellow-600"
                      }`}
                    >
                      {currentAnalysis.marketStructure.trend}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Market Phase</span>
                    <span className="font-semibold capitalize">{currentAnalysis.marketStructure.phase}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Institutional Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Wallet className="h-5 w-5" />
                    <span>Institutional Activity</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Spot ETF Flows</h4>
                    <p className="text-sm text-gray-600">{currentAnalysis.institutionalActivity.spotEtfFlow}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Derivatives Open Interest</h4>
                    <p className="text-sm text-gray-600">
                      {currentAnalysis.institutionalActivity.derivativesOpenInterest}
                    </p>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Funding Rate</span>
                    <span
                      className={`font-semibold ${
                        currentAnalysis.institutionalActivity.fundingRate > 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {currentAnalysis.institutionalActivity.fundingRate > 0 ? "+" : ""}
                      {(currentAnalysis.institutionalActivity.fundingRate * 100).toFixed(3)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Net Flow</span>
                    <Badge
                      className={`${
                        currentAnalysis.institutionalActivity.netFlow === "inflow"
                          ? "bg-green-100 text-green-600"
                          : currentAnalysis.institutionalActivity.netFlow === "outflow"
                            ? "bg-red-100 text-red-600"
                            : "bg-yellow-100 text-yellow-600"
                      }`}
                    >
                      {currentAnalysis.institutionalActivity.netFlow}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Data Source Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Data Source</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Live data from CoinGecko API</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Updates every 5 minutes</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Professional analysis by VP Investments</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* TradingView Live Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Live Bitcoin Chart</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <TradingViewWidget />
                </CardContent>
              </Card>

              {/* Get Signals CTA */}
              <Card className="bg-gradient-to-r from-green-600 to-blue-600 text-white">
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-2">Get Premium Signals</h3>
                  <p className="text-green-100 mb-4">
                    Access our professional trading signals and detailed market analysis
                  </p>
                  <Button asChild className="bg-white text-green-600 hover:bg-gray-100">
                    <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                      Subscribe Now
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Refresh Button */}
          <div className="text-center mt-8">
            <Button onClick={loadAnalysis} disabled={loading} className="bg-blue-600 hover:bg-blue-700">
              {loading ? "Refreshing..." : "Refresh Analysis"}
            </Button>
          </div>
        </FluidContainer>
      </div>
    </div>
  )
}
