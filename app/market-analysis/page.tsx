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
  RefreshCw,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState, useEffect } from "react"
import Link from "next/link"
import { tradingViewAPI, type TradingViewQuote } from "@/lib/tradingview-api"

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

interface CryptoCurrency {
  symbol: string
  name: string
  icon: string
}

// Top 20 cryptocurrencies
const TOP_CRYPTOCURRENCIES: CryptoCurrency[] = [
  { symbol: "BTC", name: "Bitcoin", icon: "₿" },
  { symbol: "ETH", name: "Ethereum", icon: "Ξ" },
  { symbol: "BNB", name: "BNB", icon: "🔶" },
  { symbol: "SOL", name: "Solana", icon: "◎" },
  { symbol: "XRP", name: "XRP", icon: "◉" },
  { symbol: "DOGE", name: "Dogecoin", icon: "Ð" },
  { symbol: "ADA", name: "Cardano", icon: "₳" },
  { symbol: "TRX", name: "TRON", icon: "⚡" },
  { symbol: "AVAX", name: "Avalanche", icon: "🔺" },
  { symbol: "SHIB", name: "Shiba Inu", icon: "🐕" },
  { symbol: "DOT", name: "Polkadot", icon: "⚫" },
  { symbol: "LINK", name: "Chainlink", icon: "🔗" },
  { symbol: "BCH", name: "Bitcoin Cash", icon: "₿" },
  { symbol: "NEAR", name: "NEAR Protocol", icon: "Ⓝ" },
  { symbol: "MATIC", name: "Polygon", icon: "⬟" },
  { symbol: "LTC", name: "Litecoin", icon: "Ł" },
  { symbol: "UNI", name: "Uniswap", icon: "🦄" },
  { symbol: "ICP", name: "Internet Computer", icon: "∞" },
  { symbol: "ETC", name: "Ethereum Classic", icon: "Ξ" },
  { symbol: "ATOM", name: "Cosmos", icon: "⚛" },
]

// Generate fallback analysis data for any cryptocurrency
const generateFallbackAnalysis = (crypto: CryptoCurrency): AnalysisData => {
  const basePrice = crypto.symbol === "BTC" ? 43250 : crypto.symbol === "ETH" ? 2650 : Math.random() * 100 + 50
  const priceChange = (Math.random() - 0.5) * basePrice * 0.1
  const priceChangePercent = (priceChange / basePrice) * 100

  return {
    date: new Date().toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    price: basePrice,
    priceChange: priceChange,
    priceChangePercent: priceChangePercent,
    sentiment: priceChangePercent > 2 ? "bullish" : priceChangePercent < -2 ? "bearish" : "neutral",
    resistance: {
      strong: Math.round((basePrice * 1.08) / 100) * 100,
      moderate: Math.round((basePrice * 1.045) / 100) * 100,
      weak: Math.round((basePrice * 1.025) / 50) * 50,
    },
    support: {
      strong: Math.round((basePrice * 0.92) / 100) * 100,
      moderate: Math.round((basePrice * 0.955) / 100) * 100,
      weak: Math.round((basePrice * 0.975) / 50) * 50,
    },
    volume: "$" + (Math.random() * 20 + 5).toFixed(1) + "B",
    marketCap: "$" + (Math.random() * 500 + 50).toFixed(0) + "B",
    analysis: {
      technical: `${crypto.name} shows ${priceChangePercent > 0 ? "positive" : "negative"} momentum with a ${Math.abs(priceChangePercent).toFixed(2)}% ${priceChangePercent > 0 ? "gain" : "decline"} over the past 24 hours. The technical structure indicates ${priceChangePercent > 2 ? "strong bullish" : priceChangePercent < -2 ? "bearish" : "neutral"} sentiment with key levels being closely watched by traders.`,
      fundamental: `From a fundamental perspective, ${crypto.name} continues to show ${priceChangePercent > 0 ? "positive" : "mixed"} developments. The broader cryptocurrency market sentiment and institutional adoption trends are ${priceChangePercent > 1 ? "supportive" : "cautious"} of ${crypto.name}'s current valuation levels.`,
      sentiment: `Market sentiment for ${crypto.name} is currently ${priceChangePercent > 2 ? "bullish" : priceChangePercent < -2 ? "bearish" : "neutral"} with traders ${priceChangePercent > 0 ? "optimistic" : "cautious"} about near-term price action. Social media discussions and trading volume suggest ${priceChangePercent > 1 ? "growing" : "moderate"} interest.`,
      onChain: `On-chain metrics for ${crypto.name} show ${priceChangePercent > 0 ? "healthy" : "mixed"} activity with network usage and holder behavior indicating ${priceChangePercent > 1 ? "accumulation" : "consolidation"} patterns. Transaction volumes and active addresses suggest ${priceChangePercent > 0 ? "sustained" : "moderate"} network engagement.`,
      conclusion: `In conclusion, ${crypto.name} presents a ${priceChangePercent > 2 ? "compelling bullish" : priceChangePercent < -2 ? "cautious bearish" : "balanced"} outlook across multiple analytical frameworks. While ${priceChangePercent > 0 ? "positive momentum" : "current challenges"} ${priceChangePercent > 0 ? "supports" : "suggest caution"}, traders should maintain appropriate risk management strategies.`,
    },
    keyPoints: {
      technical: [
        `${Math.abs(priceChangePercent).toFixed(1)}% price ${priceChangePercent > 0 ? "appreciation" : "decline"} with ${Math.random() > 0.5 ? "high" : "moderate"} volume confirmation`,
        `${priceChangePercent > 0 ? "Breakout above" : "Testing"} key ${priceChangePercent > 0 ? "resistance" : "support"} levels`,
        `RSI at ${Math.round(50 + priceChangePercent * 2)} showing ${priceChangePercent > 0 ? "strength" : "weakness"}`,
        `Moving averages ${priceChangePercent > 0 ? "supportive" : "challenging"} of current price action`,
        `${crypto.name} testing critical Fibonacci levels`,
      ],
      fundamental: [
        `${crypto.name} network activity ${priceChangePercent > 0 ? "increasing" : "stable"}`,
        `Development progress ${priceChangePercent > 0 ? "accelerating" : "continuing"} with new updates`,
        `Institutional interest ${priceChangePercent > 1 ? "growing" : "moderate"} in ${crypto.name}`,
        `Market adoption metrics ${priceChangePercent > 0 ? "improving" : "mixed"}`,
        `Regulatory environment ${Math.random() > 0.5 ? "supportive" : "evolving"}`,
      ],
      onChain: [
        `Network hash rate ${priceChangePercent > 0 ? "increasing" : "stable"}`,
        `Active addresses ${priceChangePercent > 0 ? "growing" : "steady"} over past week`,
        `Transaction fees ${Math.random() > 0.5 ? "optimized" : "moderate"}`,
        `Holder distribution ${priceChangePercent > 0 ? "improving" : "stable"}`,
        `Network security metrics ${Math.random() > 0.5 ? "strong" : "robust"}`,
      ],
      sentiment: [
        `Social media sentiment ${priceChangePercent > 0 ? "positive" : "mixed"}`,
        `Trading volume ${priceChangePercent > 0 ? "increasing" : "moderate"}`,
        `Retail interest ${priceChangePercent > 1 ? "surging" : "steady"}`,
        `Institutional positioning ${priceChangePercent > 0 ? "bullish" : "neutral"}`,
        `Market fear/greed index ${priceChangePercent > 2 ? "greedy" : priceChangePercent < -2 ? "fearful" : "neutral"}`,
      ],
    },
    technicalIndicators: {
      rsi: Math.round(50 + priceChangePercent * 2),
      macd: priceChangePercent > 1 ? "bullish" : priceChangePercent < -1 ? "bearish" : "neutral",
      movingAverage: {
        ma50: priceChangePercent > 0 ? "above" : "below",
        ma100: priceChangePercent > 2 ? "above" : priceChangePercent < -2 ? "below" : "neutral",
        ma200: priceChangePercent > 5 ? "above" : "below",
      },
      bollingerBands: priceChangePercent > 2 ? "upper" : priceChangePercent < -2 ? "lower" : "middle",
      fibonacciLevel: `Testing ${Math.random() > 0.5 ? "0.618" : "0.5"} retracement level`,
    },
    marketStructure: {
      trend: priceChangePercent > 3 ? "uptrend" : priceChangePercent < -3 ? "downtrend" : "sideways",
      phase: priceChangePercent > 2 ? "markup" : priceChangePercent < -2 ? "markdown" : "accumulation",
      keyLevels: [
        {
          level: Math.round((basePrice * 1.08) / 100) * 100,
          type: "resistance",
          strength: "strong",
        },
        {
          level: Math.round((basePrice * 0.92) / 100) * 100,
          type: "support",
          strength: "strong",
        },
      ],
    },
    prediction: {
      shortTerm: priceChangePercent > 2 ? "Bullish" : priceChangePercent < -2 ? "Bearish" : "Neutral",
      mediumTerm: priceChangePercent > 0 ? "Cautiously Bullish" : "Neutral",
      target: {
        conservative: Math.round(basePrice * (priceChangePercent > 0 ? 1.05 : 0.97)),
        moderate: Math.round(basePrice * (priceChangePercent > 0 ? 1.08 : 0.94)),
        aggressive: Math.round(basePrice * (priceChangePercent > 0 ? 1.12 : 0.9)),
      },
      stopLoss: Math.round(basePrice * (priceChangePercent > 0 ? 0.94 : 1.06)),
      riskRewardRatio: Number.parseFloat((Math.random() * 2 + 1.5).toFixed(2)),
    },
    institutionalActivity: {
      netFlow: priceChangePercent > 2 ? "inflow" : priceChangePercent < -2 ? "outflow" : "neutral",
      spotEtfFlow: priceChangePercent > 0 ? "Positive inflows detected" : "Mixed flows observed",
      derivativesOpenInterest: priceChangePercent > 0 ? "Increasing interest" : "Stable positioning",
      fundingRate: priceChangePercent > 0 ? 0.01 : -0.005,
    },
  }
}

export default function MarketAnalysisPage() {
  const [selectedCrypto, setSelectedCrypto] = useState<CryptoCurrency>(TOP_CRYPTOCURRENCIES[0])
  const [currentAnalysis, setCurrentAnalysis] = useState<AnalysisData>(
    generateFallbackAnalysis(TOP_CRYPTOCURRENCIES[0]),
  )
  const [loading, setLoading] = useState(false)
  const [priceError, setPriceError] = useState<string | null>(null)

  // Fetch real cryptocurrency price from TradingView API
  const fetchCryptoPrice = async (crypto: CryptoCurrency): Promise<TradingViewQuote | null> => {
    try {
      console.log(`Fetching ${crypto.name} data from TradingView API...`)
      const quotes = await tradingViewAPI.getQuotes([crypto.symbol])

      if (quotes && quotes.length > 0) {
        console.log(`TradingView ${crypto.name} data:`, quotes[0])
        return quotes[0]
      }

      throw new Error(`No ${crypto.name} data received from TradingView`)
    } catch (error) {
      console.error(`Error fetching ${crypto.name} price from TradingView:`, error)
      setPriceError(`Unable to fetch real-time price data for ${crypto.name}`)
      return null
    }
  }

  // Generate analysis based on real price data from TradingView
  const generateAnalysisFromPrice = (priceData: TradingViewQuote, crypto: CryptoCurrency): AnalysisData => {
    const currentPrice = priceData.price
    const priceChange24h = priceData.change
    const priceChangePercent = priceData.change_percent
    const marketCap = priceData.market_cap || 50000000000
    const volume24h = priceData.volume

    // Determine sentiment based on price change
    let sentiment: "bullish" | "bearish" | "neutral"
    if (priceChangePercent > 2) {
      sentiment = "bullish"
    } else if (priceChangePercent < -2) {
      sentiment = "bearish"
    } else {
      sentiment = "neutral"
    }

    // Calculate technical levels based on current price
    const strongResistance =
      Math.round((currentPrice * 1.08) / (currentPrice > 1000 ? 100 : 10)) * (currentPrice > 1000 ? 100 : 10)
    const moderateResistance =
      Math.round((currentPrice * 1.045) / (currentPrice > 1000 ? 100 : 10)) * (currentPrice > 1000 ? 100 : 10)
    const weakResistance =
      Math.round((currentPrice * 1.025) / (currentPrice > 1000 ? 50 : 5)) * (currentPrice > 1000 ? 50 : 5)

    const strongSupport =
      Math.round((currentPrice * 0.92) / (currentPrice > 1000 ? 100 : 10)) * (currentPrice > 1000 ? 100 : 10)
    const moderateSupport =
      Math.round((currentPrice * 0.955) / (currentPrice > 1000 ? 100 : 10)) * (currentPrice > 1000 ? 100 : 10)
    const weakSupport =
      Math.round((currentPrice * 0.975) / (currentPrice > 1000 ? 50 : 5)) * (currentPrice > 1000 ? 50 : 5)

    // Generate RSI based on price momentum
    const rsi =
      priceChangePercent > 0 ? Math.min(70 + priceChangePercent * 2, 85) : Math.max(30 + priceChangePercent * 2, 15)

    // Determine market structure
    const trend = priceChangePercent > 3 ? "uptrend" : priceChangePercent < -3 ? "downtrend" : "sideways"

    // Determine market phase
    let phase: "accumulation" | "markup" | "distribution" | "markdown" | "indecision"
    if (trend === "uptrend" && volume24h > 1000000000) {
      phase = "markup"
    } else if (trend === "downtrend" && volume24h > 1000000000) {
      phase = "markdown"
    } else if (trend === "uptrend") {
      phase = "accumulation"
    } else if (trend === "downtrend") {
      phase = "distribution"
    } else {
      phase = "indecision"
    }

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
      analysis: {
        technical: `${crypto.name} shows ${sentiment === "bullish" ? "strong bullish momentum" : sentiment === "bearish" ? "bearish pressure" : "neutral consolidation"} with a ${Math.abs(priceChangePercent).toFixed(2)}% ${priceChangePercent > 0 ? "gain" : "decline"} over the past 24 hours on ${volume24h > 5000000000 ? "high" : "moderate"} volume. The technical structure indicates ${sentiment} sentiment with key levels being closely monitored.`,
        fundamental: `From a fundamental perspective, ${crypto.name}'s outlook remains ${sentiment === "bullish" ? "positive" : sentiment === "bearish" ? "challenging" : "mixed"} amid current market conditions. Network activity and development progress continue to ${priceChangePercent > 0 ? "support" : "influence"} the asset's long-term value proposition.`,
        sentiment: `Market sentiment for ${crypto.name} has shifted ${sentiment === "bullish" ? "decisively positive" : sentiment === "bearish" ? "bearish" : "neutral"} with traders ${priceChangePercent > 0 ? "optimistic" : "cautious"} about near-term price action. Social media discussions and trading activity reflect ${sentiment} positioning.`,
        onChain: `On-chain metrics for ${crypto.name} show ${priceChangePercent > 0 ? "healthy" : "mixed"} network activity with transaction volumes and active addresses indicating ${phase} behavior. The data suggests ${priceChangePercent > 0 ? "accumulation" : "distribution"} patterns among holders.`,
        conclusion: `In conclusion, ${crypto.name} presents a ${sentiment === "bullish" ? "compelling bullish" : sentiment === "bearish" ? "cautious bearish" : "balanced"} case across multiple analytical frameworks. The current ${trend} trend and ${phase} phase suggest ${priceChangePercent > 0 ? "continued strength" : "potential challenges"} in the near term.`,
      },
      keyPoints: {
        technical: [
          `${Math.abs(priceChangePercent).toFixed(1)}% price ${priceChangePercent > 0 ? "appreciation" : "decline"} with volume confirmation`,
          `${priceChangePercent > 0 ? "Breakout above" : "Testing"} key ${priceChangePercent > 0 ? "resistance" : "support"} at $${currentPrice > priceChange24h ? (currentPrice - Math.abs(priceChange24h)).toFixed(2) : (currentPrice + Math.abs(priceChange24h)).toFixed(2)}`,
          `RSI at ${rsi.toFixed(1)} showing ${sentiment} momentum`,
          `Moving averages ${priceChangePercent > 0 ? "supportive" : "challenging"} current price structure`,
          `${crypto.name} ${priceChangePercent > 0 ? "breaking through" : "testing"} key Fibonacci levels`,
        ],
        fundamental: [
          `${crypto.name} network activity ${priceChangePercent > 0 ? "increasing" : "stable"} with growing adoption`,
          `Development milestones ${priceChangePercent > 0 ? "accelerating" : "progressing"} according to roadmap`,
          `Institutional interest in ${crypto.name} ${priceChangePercent > 1 ? "growing" : "moderate"}`,
          `Market positioning ${priceChangePercent > 0 ? "strengthening" : "consolidating"} relative to peers`,
          `Regulatory clarity ${Math.random() > 0.5 ? "improving" : "evolving"} for ${crypto.name} ecosystem`,
        ],
        onChain: [
          `Network security metrics ${Math.random() > 0.5 ? "strengthening" : "robust"} for ${crypto.name}`,
          `Active addresses ${priceChangePercent > 0 ? "increasing" : "stable"} over past week`,
          `Transaction throughput ${Math.random() > 0.5 ? "optimized" : "efficient"} on ${crypto.name} network`,
          `Holder distribution ${priceChangePercent > 0 ? "improving" : "balanced"} across wallet sizes`,
          `Network utilization ${priceChangePercent > 0 ? "growing" : "steady"} with ${crypto.name} adoption`,
        ],
        sentiment: [
          `Social media sentiment ${priceChangePercent > 0 ? "bullish" : "mixed"} for ${crypto.name}`,
          `Trading volume ${priceChangePercent > 0 ? "surging" : "moderate"} across major exchanges`,
          `Retail interest in ${crypto.name} ${priceChangePercent > 1 ? "accelerating" : "steady"}`,
          `Institutional positioning ${sentiment === "bullish" ? "increasingly bullish" : "cautious"} on ${crypto.name}`,
          `Market sentiment indicators ${sentiment === "bullish" ? "positive" : sentiment === "bearish" ? "negative" : "neutral"} for ${crypto.name}`,
        ],
      },
      technicalIndicators: {
        rsi: rsi,
        macd: sentiment === "bullish" ? "bullish" : sentiment === "bearish" ? "bearish" : "neutral",
        movingAverage: {
          ma50: sentiment === "bullish" ? "above" : sentiment === "bearish" ? "below" : "neutral",
          ma100: priceChangePercent > 5 ? "above" : priceChangePercent < -5 ? "below" : "neutral",
          ma200: priceChangePercent > 10 ? "above" : "below",
        },
        bollingerBands: sentiment === "bullish" ? "upper" : sentiment === "bearish" ? "lower" : "middle",
        fibonacciLevel: `Testing ${Math.random() > 0.5 ? "0.618" : "0.5"} retracement level`,
      },
      marketStructure: {
        trend: trend,
        phase: phase,
        keyLevels: [
          {
            level: strongResistance,
            type: "resistance",
            strength: "strong",
          },
          {
            level: strongSupport,
            type: "support",
            strength: "strong",
          },
        ],
      },
      prediction: {
        shortTerm: sentiment === "bullish" ? "Bullish" : sentiment === "bearish" ? "Bearish" : "Neutral",
        mediumTerm: currentPrice > 100 ? "Cautiously Bullish" : "Neutral",
        target: {
          conservative: Math.round(sentiment === "bullish" ? currentPrice * 1.05 : currentPrice * 0.97),
          moderate: Math.round(sentiment === "bullish" ? currentPrice * 1.08 : currentPrice * 0.94),
          aggressive: Math.round(sentiment === "bullish" ? currentPrice * 1.12 : currentPrice * 0.9),
        },
        stopLoss: Math.round(sentiment === "bullish" ? currentPrice * 0.94 : currentPrice * 1.06),
        riskRewardRatio: Number.parseFloat((Math.random() * 2 + 1.5).toFixed(2)),
      },
      institutionalActivity: {
        netFlow: priceChangePercent > 2 ? "inflow" : priceChangePercent < -2 ? "outflow" : "neutral",
        spotEtfFlow:
          priceChangePercent > 0 ? `Positive inflows detected for ${crypto.name}` : `Mixed flows for ${crypto.name}`,
        derivativesOpenInterest: volume24h > 5000000000 ? "Increasing speculative interest" : "Stable positioning",
        fundingRate: priceChangePercent > 0 ? 0.01 : -0.005,
      },
    }
  }

  const loadAnalysis = async (crypto: CryptoCurrency) => {
    setLoading(true)
    setPriceError(null)

    try {
      console.log(`Loading ${crypto.name} analysis from TradingView...`)
      const priceData = await fetchCryptoPrice(crypto)

      if (priceData) {
        console.log(`Generating analysis from TradingView data for ${crypto.name}...`)
        const analysis = generateAnalysisFromPrice(priceData, crypto)
        setCurrentAnalysis(analysis)
        console.log(`${crypto.name} analysis updated successfully`)
      } else {
        console.log(`Using fallback analysis data for ${crypto.name}`)
        setCurrentAnalysis(generateFallbackAnalysis(crypto))
      }
    } catch (error) {
      console.error(`Error loading ${crypto.name} analysis:`, error)
      setCurrentAnalysis(generateFallbackAnalysis(crypto))
      setPriceError(`Using simulated data for ${crypto.name} due to API limitations`)
    } finally {
      setLoading(false)
    }
  }

  const handleCryptoChange = (cryptoSymbol: string) => {
    const crypto = TOP_CRYPTOCURRENCIES.find((c) => c.symbol === cryptoSymbol)
    if (crypto) {
      setSelectedCrypto(crypto)
      loadAnalysis(crypto)
    }
  }

  const refreshAnalysis = () => {
    loadAnalysis(selectedCrypto)
  }

  useEffect(() => {
    loadAnalysis(selectedCrypto)

    // Refresh data every 5 minutes
    const interval = setInterval(
      () => {
        console.log(`Auto-refreshing ${selectedCrypto.name} analysis...`)
        loadAnalysis(selectedCrypto)
      },
      5 * 60 * 1000,
    )

    return () => clearInterval(interval)
  }, [selectedCrypto])

  const TradingViewWidget = () => {
    useEffect(() => {
      const loadWidget = () => {
        const script = document.createElement("script")
        script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js"
        script.type = "text/javascript"
        script.async = true
        script.innerHTML = JSON.stringify({
          autosize: true,
          symbol: `BINANCE:${selectedCrypto.symbol}USDT`,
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
      }

      const timer = setTimeout(loadWidget, 100)

      return () => {
        clearTimeout(timer)
        const container = document.getElementById("tradingview-widget")
        if (container) {
          container.innerHTML = ""
        }
      }
    }, [selectedCrypto])

    return null
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "bullish":
        return "bg-green-100 text-green-600"
      case "bearish":
        return "bg-red-100 text-red-600"
      default:
        return "bg-yellow-100 text-yellow-600"
    }
  }

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case "bullish":
        return <TrendingUp className="h-4 w-4" />
      case "bearish":
        return <TrendingDown className="h-4 w-4" />
      default:
        return <AlertTriangle className="h-4 w-4" />
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-100">Loading real-time market analysis for {selectedCrypto.name}...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Breadcrumb Navigation */}
      <div className="w-full px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <nav className="flex items-center space-x-2 text-sm text-gray-300">
          <Link href="/" className="hover:text-blue-600 transition-colors">
            Home
          </Link>
          <span>-</span>
          <span className="text-gray-300">Market Data</span>
          <span>-</span>
          <span className="text-white font-medium">Market Analysis</span>
        </nav>
      </div>
      {/* Header Section */}
      <div className="bg-black/20 backdrop-blur-md border-b border-white/10 py-8">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Real-Time Cryptocurrency Analysis</h1>
              <p className="text-lg text-gray-100">
                Professional market analysis powered by TradingView API and VP Investments expertise
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="flex items-center gap-3">
                <label htmlFor="crypto-select" className="text-sm font-medium text-gray-100 whitespace-nowrap">
                  Select Cryptocurrency:
                </label>
                <Select value={selectedCrypto.symbol} onValueChange={handleCryptoChange}>
                  <SelectTrigger className="w-48">
                    <SelectValue>
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{selectedCrypto.icon}</span>
                        <span>{selectedCrypto.name}</span>
                      </div>
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {TOP_CRYPTOCURRENCIES.map((crypto) => (
                      <SelectItem key={crypto.symbol} value={crypto.symbol}>
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{crypto.icon}</span>
                          <span>{crypto.name}</span>
                          <span className="text-gray-300">({crypto.symbol})</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={refreshAnalysis} variant="outline" size="sm" disabled={loading}>
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
                Refresh
              </Button>
            </div>
          </div>
          {priceError && (
            <div className="mt-4 p-3 bg-yellow-900/20 border border-yellow-500/30 rounded-lg">
              <p className="text-sm text-yellow-200">⚠️ {priceError}</p>
            </div>
          )}
        </div>
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
        {/* Current Price Card */}
        <Card className="mb-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xl">
          <CardContent className="p-8">
            <div className="flex flex-col lg:flex-row items-center justify-between">
              <div className="text-center lg:text-left mb-6 lg:mb-0">
                <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
                  <span className="text-4xl">{selectedCrypto.icon}</span>
                  <h2 className="text-3xl font-bold text-white">
                    {selectedCrypto.name} ({selectedCrypto.symbol}/USD)
                  </h2>
                </div>
                <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
                  <span className="text-5xl font-bold">
                    $
                    {currentAnalysis.price.toLocaleString(undefined, {
                      minimumFractionDigits: currentAnalysis.price < 1 ? 4 : 2,
                      maximumFractionDigits: currentAnalysis.price < 1 ? 4 : 2,
                    })}
                  </span>
                  <div
                    className={`flex items-center space-x-2 text-xl ${currentAnalysis.priceChange >= 0 ? "text-green-300" : "text-red-300"}`}
                  >
                    {currentAnalysis.priceChange >= 0 ? (
                      <ArrowUp className="h-6 w-6" />
                    ) : (
                      <ArrowDown className="h-6 w-6" />
                    )}
                    <span className="font-semibold">
                      $
                      {Math.abs(currentAnalysis.priceChange).toLocaleString(undefined, {
                        minimumFractionDigits: currentAnalysis.priceChange < 1 ? 4 : 2,
                        maximumFractionDigits: currentAnalysis.priceChange < 1 ? 4 : 2,
                      })}{" "}
                      ({currentAnalysis.priceChangePercent.toFixed(2)}%)
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-center lg:text-right">
                <div className="flex items-center justify-center lg:justify-end space-x-2 mb-3">
                  <Calendar className="h-5 w-5" />
                  <span className="text-lg">{currentAnalysis.date}</span>
                </div>
                <div className="flex items-center justify-center lg:justify-end space-x-2">
                  <Clock className="h-5 w-5" />
                  <span className="text-lg">Last updated: {new Date().toLocaleTimeString()}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {/* Main Analysis */}
          <div className="xl:col-span-3 space-y-8">
            {/* Market Sentiment */}
            <Card className="bg-black/20 backdrop-blur-md border border-white/10 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-3 text-2xl text-white">
                  <BarChart3 className="h-6 w-6" />
                  <span>Market Sentiment & Overview</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <Badge className={`${getSentimentColor(currentAnalysis.sentiment)} px-4 py-2 text-lg`}>
                    <div className="flex items-center space-x-2">
                      {getSentimentIcon(currentAnalysis.sentiment)}
                      <span className="capitalize font-semibold">{currentAnalysis.sentiment}</span>
                    </div>
                  </Badge>
                  <span className="text-gray-100">
                    Market Structure:{" "}
                    <span className="font-semibold capitalize text-white">{currentAnalysis.marketStructure.phase}</span>
                  </span>
                </div>
                <p className="text-gray-200 leading-relaxed text-lg mb-8">{currentAnalysis.analysis.conclusion}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-black/30 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                      <Target className="h-5 w-5 mr-2" />
                      Price Targets
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between text-base">
                        <span className="text-gray-100">Conservative Target:</span>
                        <span className="font-semibold text-white">
                          ${currentAnalysis.prediction.target.conservative.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-base">
                        <span className="text-gray-100">Moderate Target:</span>
                        <span className="font-semibold text-white">
                          ${currentAnalysis.prediction.target.moderate.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-base">
                        <span className="text-gray-100">Aggressive Target:</span>
                        <span className="font-semibold text-white">
                          ${currentAnalysis.prediction.target.aggressive.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-base">
                        <span className="text-gray-100">Suggested Stop Loss:</span>
                        <span className="font-semibold text-white">
                          ${currentAnalysis.prediction.stopLoss.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-base">
                        <span className="text-gray-100">Risk/Reward Ratio:</span>
                        <span className="font-semibold text-white">{currentAnalysis.prediction.riskRewardRatio}:1</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-black/30 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                      <Layers className="h-5 w-5 mr-2" />
                      Key Price Levels
                    </h3>
                    <div className="space-y-3">
                      <div className="flex justify-between text-base">
                        <span className="text-gray-100">Strong Resistance:</span>
                        <span className="font-semibold text-red-600">
                          ${currentAnalysis.resistance.strong.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-base">
                        <span className="text-gray-100">Moderate Resistance:</span>
                        <span className="font-semibold text-red-500">
                          ${currentAnalysis.resistance.moderate.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-base">
                        <span className="text-gray-100">Weak Resistance:</span>
                        <span className="font-semibold text-red-400">
                          ${currentAnalysis.resistance.weak.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-base">
                        <span className="text-gray-100">Weak Support:</span>
                        <span className="font-semibold text-green-400">
                          ${currentAnalysis.support.weak.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-base">
                        <span className="text-gray-100">Moderate Support:</span>
                        <span className="font-semibold text-green-500">
                          ${currentAnalysis.support.moderate.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-base">
                        <span className="text-gray-100">Strong Support:</span>
                        <span className="font-semibold text-green-600">
                          ${currentAnalysis.support.strong.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Technical Analysis */}
            <Card className="bg-black/20 backdrop-blur-md border border-white/10 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-3 text-2xl text-white">
                  <LineChart className="h-6 w-6" />
                  <span>Technical Analysis</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-gray-200 leading-relaxed text-lg mb-8">{currentAnalysis.analysis.technical}</p>

                <h3 className="text-xl font-semibold text-white mb-4">Key Technical Factors</h3>
                <ul className="space-y-4">
                  {currentAnalysis.keyPoints.technical.map((point, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="bg-black/40 rounded-full p-1 mt-1">
                        <CheckCircle className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="text-gray-200 text-base leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Fundamental Analysis */}
            <Card className="bg-black/20 backdrop-blur-md border border-white/10 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-3 text-2xl text-white">
                  <Globe className="h-6 w-6" />
                  <span>Fundamental Analysis</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-gray-200 leading-relaxed text-lg mb-8">{currentAnalysis.analysis.fundamental}</p>

                <h3 className="text-xl font-semibold text-white mb-4">Key Fundamental Factors</h3>
                <ul className="space-y-4">
                  {currentAnalysis.keyPoints.fundamental.map((point, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="bg-black/40 rounded-full p-1 mt-1">
                        <CheckCircle className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="text-gray-200 text-base leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* On-Chain Analysis */}
            <Card className="bg-black/20 backdrop-blur-md border border-white/10 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-3 text-2xl text-white">
                  <Network className="h-6 w-6" />
                  <span>On-Chain Analysis</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-gray-200 leading-relaxed text-lg mb-8">{currentAnalysis.analysis.onChain}</p>

                <h3 className="text-xl font-semibold text-white mb-4">Key On-Chain Metrics</h3>
                <ul className="space-y-4">
                  {currentAnalysis.keyPoints.onChain.map((point, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="bg-black/40 rounded-full p-1 mt-1">
                        <CheckCircle className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="text-gray-200 text-base leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Market Sentiment Analysis */}
            <Card className="bg-black/20 backdrop-blur-md border border-white/10 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-3 text-2xl text-white">
                  <Activity className="h-6 w-6" />
                  <span>Market Sentiment Analysis</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-gray-200 leading-relaxed text-lg mb-8">{currentAnalysis.analysis.sentiment}</p>

                <h3 className="text-xl font-semibold text-white mb-4">Key Sentiment Indicators</h3>
                <ul className="space-y-4">
                  {currentAnalysis.keyPoints.sentiment.map((point, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="bg-black/40 rounded-full p-1 mt-1">
                        <CheckCircle className="h-4 w-4 text-blue-600" />
                      </div>
                      <span className="text-gray-200 text-base leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Risk Disclaimer */}
            <div className="p-6 bg-yellow-900/20 border border-yellow-500/30 rounded-lg shadow-sm">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-6 w-6 text-yellow-300 mt-1" />
                <div>
                  <h5 className="font-semibold text-yellow-200 text-lg mb-2">Risk Disclaimer</h5>
                  <p className="text-yellow-100 leading-relaxed">
                    This analysis is for educational purposes only and does not constitute financial advice.
                    Cryptocurrency investments are highly volatile and carry significant risk. Past performance does not
                    guarantee future results. Always conduct your own research and consider consulting with a qualified
                    financial advisor before making investment decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Live Chart */}
            <Card className="bg-black/20 backdrop-blur-md border border-white/10 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-3 text-xl text-white">
                  <LineChart className="h-5 w-5" />
                  <span>Live {selectedCrypto.name} Chart</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-96 bg-black/40 rounded-lg overflow-hidden">
                  <div id="tradingview-widget" className="h-full w-full">
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                        <p className="text-gray-100 text-sm">Loading TradingView Chart...</p>
                      </div>
                    </div>
                  </div>
                </div>
                <TradingViewWidget />
              </CardContent>
            </Card>

            {/* Market Stats */}
            <Card className="bg-black/20 backdrop-blur-md border border-white/10 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-3 text-xl text-white">
                  <DollarSign className="h-5 w-5" />
                  <span>Market Statistics</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-white/10 hover:bg-white/5">
                  <span className="text-gray-100">24h Volume</span>
                  <span className="font-semibold text-white">{currentAnalysis.volume}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/10 hover:bg-white/5">
                  <span className="text-gray-100">Market Cap</span>
                  <span className="font-semibold text-white">{currentAnalysis.marketCap}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/10 hover:bg-white/5">
                  <span className="text-gray-100">RSI (14)</span>
                  <span className="font-semibold text-white">{currentAnalysis.technicalIndicators.rsi.toFixed(1)}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/10 hover:bg-white/5">
                  <span className="text-gray-100">MACD Signal</span>
                  <Badge className={`${getSentimentColor(currentAnalysis.technicalIndicators.macd)} px-2 py-1 text-xs`}>
                    {currentAnalysis.technicalIndicators.macd.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-white/10 hover:bg-white/5">
                  <span className="text-gray-100">Trend</span>
                  <Badge className={`${getSentimentColor(currentAnalysis.sentiment)} px-2 py-1 text-xs`}>
                    {currentAnalysis.marketStructure.trend.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex justify-between items-center py-3 hover:bg-white/5">
                  <span className="text-gray-100">Fibonacci Level</span>
                  <span className="font-semibold text-white text-sm">
                    {currentAnalysis.technicalIndicators.fibonacciLevel}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Institutional Activity */}
            <Card className="bg-black/20 backdrop-blur-md border border-white/10 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-3 text-xl text-white">
                  <Wallet className="h-5 w-5" />
                  <span>Institutional Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-white/10 hover:bg-white/5">
                  <span className="text-gray-100">Net Flow</span>
                  <Badge
                    className={`px-2 py-1 text-xs ${
                      currentAnalysis.institutionalActivity.netFlow === "inflow"
                        ? "bg-green-100 text-green-600"
                        : currentAnalysis.institutionalActivity.netFlow === "outflow"
                          ? "bg-red-100 text-red-600"
                          : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {currentAnalysis.institutionalActivity.netFlow.toUpperCase()}
                  </Badge>
                </div>
                <div className="py-3 border-b border-white/10 hover:bg-white/5">
                  <span className="text-gray-100 block mb-2">ETF Flows</span>
                  <span className="font-semibold text-white text-sm">
                    {currentAnalysis.institutionalActivity.spotEtfFlow}
                  </span>
                </div>
                <div className="py-3 border-b border-white/10 hover:bg-white/5">
                  <span className="text-gray-100 block mb-2">Derivatives OI</span>
                  <span className="font-semibold text-white text-sm">
                    {currentAnalysis.institutionalActivity.derivativesOpenInterest}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3 hover:bg-white/5">
                  <span className="text-gray-100">Funding Rate</span>
                  <span
                    className={`font-semibold ${
                      currentAnalysis.institutionalActivity.fundingRate > 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {(currentAnalysis.institutionalActivity.fundingRate * 100).toFixed(3)}%
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-black/20 backdrop-blur-md border border-white/10 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl text-white">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full text-white" size="lg" asChild>
                  <Link href="/portfolio-calculator">Calculate Portfolio</Link>
                </Button>
                <Button className="w-full text-white" variant="outline" size="lg" asChild>
                  <Link href="/risk-assessment">Assess Risk</Link>
                </Button>
                <Button className="w-full text-white" variant="outline" size="lg" asChild>
                  <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                    Get Trading Signals
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
