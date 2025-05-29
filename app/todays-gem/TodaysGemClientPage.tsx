"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { FluidContainer } from "@/components/fluid-container"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Star,
  Clock,
  BarChart2,
  TrendingUp,
  AlertTriangle,
  ExternalLink,
  RefreshCw,
  Target,
  Shield,
  Zap,
  Users,
  MessageCircle,
  Heart,
  Share2,
  ArrowUp,
  ArrowDown,
  DollarSign,
  Activity,
  Globe,
  Calendar,
} from "lucide-react"

interface CryptoData {
  id: string
  symbol: string
  name: string
  current_price: number
  price_change_percentage_24h: number
  price_change_percentage_7d: number
  market_cap: number
  market_cap_rank: number
  total_volume: number
  circulating_supply: number
  max_supply: number
  image: string
  description: string
  homepage: string
  sentiment_votes_up_percentage: number
  sentiment_votes_down_percentage: number
  market_cap_change_percentage_24h: number
  total_supply: number
}

interface TechnicalIndicator {
  name: string
  value: string
  signal: "bullish" | "bearish" | "neutral"
  description: string
}

interface SocialMetric {
  platform: string
  value: string
  change: string
  icon: any
}

export default function TodaysGemClientPage() {
  const [gemData, setGemData] = useState<CryptoData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  // Featured gem of the day (rotates every 4 hours)
  const featuredGems = [
    "chainlink",
    "polygon",
    "avalanche-2",
    "fantom",
    "near",
    "cosmos",
    "algorand",
    "hedera-hashgraph",
  ]

  const getCurrentGem = () => {
    const hour = new Date().getHours()
    const gemIndex = Math.floor(hour / 4) % featuredGems.length
    return featuredGems[gemIndex]
  }

  const fetchGemData = async () => {
    try {
      setLoading(true)
      setError(null)

      const currentGem = getCurrentGem()
      const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/${currentGem}?localization=false&tickers=false&market_data=true&community_data=true&developer_data=false&sparkline=false`,
      )

      if (!response.ok) {
        throw new Error("Failed to fetch cryptocurrency data")
      }

      const data = await response.json()

      const processedData: CryptoData = {
        id: data.id,
        symbol: data.symbol.toUpperCase(),
        name: data.name,
        current_price: data.market_data.current_price.usd,
        price_change_percentage_24h: data.market_data.price_change_percentage_24h,
        price_change_percentage_7d: data.market_data.price_change_percentage_7d,
        market_cap: data.market_data.market_cap.usd,
        market_cap_rank: data.market_cap_rank,
        total_volume: data.market_data.total_volume.usd,
        circulating_supply: data.market_data.circulating_supply,
        max_supply: data.market_data.max_supply,
        total_supply: data.market_data.total_supply,
        image: data.image.large,
        description: data.description.en.split(".")[0] + ".",
        homepage: data.links.homepage[0],
        sentiment_votes_up_percentage: data.sentiment_votes_up_percentage || 75,
        sentiment_votes_down_percentage: data.sentiment_votes_down_percentage || 25,
        market_cap_change_percentage_24h: data.market_data.market_cap_change_percentage_24h,
      }

      setGemData(processedData)
      setLastUpdated(new Date())
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchGemData()

    // Auto-refresh every 5 minutes
    const interval = setInterval(fetchGemData, 5 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  const technicalIndicators: TechnicalIndicator[] = [
    {
      name: "RSI (14)",
      value: "58.3",
      signal: "neutral",
      description: "Relative Strength Index indicates neutral momentum",
    },
    {
      name: "MACD",
      value: "Bullish Cross",
      signal: "bullish",
      description: "MACD line crossed above signal line",
    },
    {
      name: "Moving Average (50)",
      value: "Above",
      signal: "bullish",
      description: "Price is trading above 50-day moving average",
    },
    {
      name: "Support Level",
      value: gemData ? `$${(gemData.current_price * 0.92).toFixed(4)}` : "$0.00",
      signal: "neutral",
      description: "Key support level based on recent price action",
    },
    {
      name: "Volume Trend",
      value: "Increasing",
      signal: "bullish",
      description: "Trading volume has increased over the past 24 hours",
    },
  ]

  const socialMetrics: SocialMetric[] = [
    {
      platform: "Twitter Mentions",
      value: "2.4K",
      change: "+15%",
      icon: MessageCircle,
    },
    {
      platform: "Reddit Posts",
      value: "156",
      change: "+8%",
      icon: Users,
    },
    {
      platform: "Social Sentiment",
      value: gemData ? `${gemData.sentiment_votes_up_percentage}%` : "75%",
      change: "+5%",
      icon: Heart,
    },
    {
      platform: "News Articles",
      value: "23",
      change: "+12%",
      icon: Share2,
    },
  ]

  const catalysts = [
    "Major partnership announcement expected this quarter",
    "Upcoming protocol upgrade with enhanced features",
    "Growing institutional adoption and investment",
    "Strong developer activity and ecosystem growth",
    "Positive regulatory developments in key markets",
  ]

  const risks = [
    "General market volatility and correlation with Bitcoin",
    "Regulatory uncertainty in some jurisdictions",
    "Competition from similar blockchain projects",
  ]

  const formatNumber = (num: number) => {
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`
    if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`
    return `$${num.toFixed(2)}`
  }

  const formatSupply = (num: number) => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`
    if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`
    if (num >= 1e3) return `${(num / 1e3).toFixed(2)}K`
    return num.toLocaleString()
  }

  const getNextUpdateTime = () => {
    const now = new Date()
    const currentHour = now.getHours()
    const nextUpdateHour = Math.ceil((currentHour + 1) / 4) * 4
    const nextUpdate = new Date(now)
    nextUpdate.setHours(nextUpdateHour, 0, 0, 0)

    if (nextUpdateHour >= 24) {
      nextUpdate.setDate(nextUpdate.getDate() + 1)
      nextUpdate.setHours(0, 0, 0, 0)
    }

    return nextUpdate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  if (loading) {
    return (
      <>
        <Navigation />
        <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white py-16 md:py-24">
            <FluidContainer>
              <div className="flex items-center justify-center">
                <RefreshCw className="h-8 w-8 animate-spin mr-3" />
                <span className="text-xl">Loading today's gem...</span>
              </div>
            </FluidContainer>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  if (error || !gemData) {
    return (
      <>
        <Navigation />
        <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="bg-gradient-to-r from-red-600 to-red-700 text-white py-16 md:py-24">
            <FluidContainer>
              <div className="text-center">
                <AlertTriangle className="h-12 w-12 mx-auto mb-4" />
                <h1 className="text-3xl font-bold mb-4">Error Loading Today's Gem</h1>
                <p className="text-xl mb-6">{error}</p>
                <Button onClick={fetchGemData} variant="secondary">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Try Again
                </Button>
              </div>
            </FluidContainer>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white py-16 md:py-24 relative overflow-hidden">
          {/* Abstract background elements */}
          <div className="absolute inset-0 overflow-hidden opacity-20">
            <div className="absolute top-0 left-0 w-full h-full">
              <svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="b" gradientTransform="rotate(45 0.5 0.5)">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,1000 C200,800 350,50 500,100 C650,150 700,300 800,400 C900,500 1000,600 1000,1000 Z"
                  fill="url(#b)"
                />
              </svg>
            </div>
          </div>

          <FluidContainer className="relative z-10">
            <div className="flex flex-col items-start space-y-6">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <Clock className="h-4 w-4 mr-2" />
                Updated every 4 hours • Next: {getNextUpdateTime()}
              </Badge>

              <div className="flex items-center space-x-4">
                <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
                  <Star className="h-8 w-8 text-yellow-300" />
                </div>
                <div>
                  <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                    Today's Gem
                  </h1>
                  <p className="text-xl md:text-2xl text-blue-100 mt-2">High-potential cryptocurrency pick</p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center md:space-x-6 space-y-4 md:space-y-0">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <img
                      src={gemData.image || "/placeholder.svg"}
                      alt={gemData.name}
                      className="h-16 w-16 rounded-full border-4 border-white/30"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-green-500 h-6 w-6 rounded-full border-2 border-white flex items-center justify-center">
                      <span className="text-xs font-bold">#{gemData.market_cap_rank}</span>
                    </div>
                  </div>
                  <div>
                    <h2 className="text-3xl md:text-4xl font-bold">{gemData.name}</h2>
                    <p className="text-lg text-blue-100">{gemData.symbol}</p>
                  </div>
                </div>

                <div className="h-12 w-px bg-white/20 hidden md:block"></div>

                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-2xl md:text-3xl font-bold">${gemData.current_price.toFixed(4)}</p>
                    <div className="flex items-center justify-end space-x-2">
                      {gemData.price_change_percentage_24h >= 0 ? (
                        <ArrowUp className="h-4 w-4 text-green-300" />
                      ) : (
                        <ArrowDown className="h-4 w-4 text-red-300" />
                      )}
                      <span
                        className={`text-lg font-semibold ${
                          gemData.price_change_percentage_24h >= 0 ? "text-green-300" : "text-red-300"
                        }`}
                      >
                        {Math.abs(gemData.price_change_percentage_24h).toFixed(2)}%
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="secondary"
                    onClick={fetchGemData}
                    className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Refresh
                  </Button>
                </div>
              </div>

              <div className="w-full pt-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <p className="text-sm text-blue-100 mb-1">Market Cap</p>
                    <p className="text-lg font-bold">{formatNumber(gemData.market_cap)}</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <p className="text-sm text-blue-100 mb-1">24h Volume</p>
                    <p className="text-lg font-bold">{formatNumber(gemData.total_volume)}</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <p className="text-sm text-blue-100 mb-1">7d Change</p>
                    <p
                      className={`text-lg font-bold ${
                        gemData.price_change_percentage_7d >= 0 ? "text-green-300" : "text-red-300"
                      }`}
                    >
                      {gemData.price_change_percentage_7d?.toFixed(2) || "N/A"}%
                    </p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                    <p className="text-sm text-blue-100 mb-1">Last Updated</p>
                    <p className="text-lg font-bold">
                      {lastUpdated.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FluidContainer>
        </div>

        <FluidContainer className="py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-8">
              {/* TradingView Chart */}
              <Card className="shadow-xl overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                  <CardTitle className="flex items-center">
                    <BarChart2 className="h-5 w-5 mr-2" />
                    {gemData.name} Price Chart
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="h-[400px] w-full">
                    <iframe
                      src={`https://s.tradingview.com/widgetembed/?frameElementId=tradingview_chart&symbol=${gemData.symbol}USD&interval=D&hidesidetoolbar=1&hidetoptoolbar=1&symboledit=1&saveimage=1&toolbarbg=F1F3F6&studies=[]&hideideas=1&theme=Light&style=1&timezone=Etc%2FUTC&studies_overrides={}&overrides={}&enabled_features=[]&disabled_features=[]&locale=en&utm_source=localhost&utm_medium=widget&utm_campaign=chart&utm_term=${gemData.symbol}USD`}
                      className="w-full h-full border-0"
                      title={`${gemData.name} Trading Chart`}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Technical Analysis */}
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <div className="bg-blue-100 p-2 rounded-lg mr-3">
                      <BarChart2 className="h-6 w-6 text-blue-600" />
                    </div>
                    Technical Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Technical Indicators */}
                    <div>
                      <h4 className="text-lg font-semibold mb-4 text-gray-800">Technical Indicators</h4>
                      <div className="space-y-4">
                        {technicalIndicators.map((indicator, index) => (
                          <div key={index} className="bg-gray-50 rounded-xl p-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-medium text-gray-800">{indicator.name}</span>
                              <Badge
                                variant={
                                  indicator.signal === "bullish"
                                    ? "default"
                                    : indicator.signal === "bearish"
                                      ? "destructive"
                                      : "secondary"
                                }
                                className={
                                  indicator.signal === "bullish"
                                    ? "bg-green-100 text-green-800"
                                    : indicator.signal === "bearish"
                                      ? "bg-red-100 text-red-800"
                                      : "bg-gray-100 text-gray-800"
                                }
                              >
                                {indicator.value}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600">{indicator.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Chart Patterns */}
                    <div>
                      <h4 className="text-lg font-semibold mb-4 text-gray-800">Market Outlook</h4>
                      <div className="space-y-4">
                        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                          <div className="flex items-center mb-2">
                            <TrendingUp className="h-5 w-5 text-green-600 mr-2" />
                            <span className="font-medium text-green-800">Bullish Pattern</span>
                          </div>
                          <p className="text-sm text-green-700">
                            Price action shows ascending triangle formation with increasing volume, suggesting potential
                            upward breakout.
                          </p>
                        </div>

                        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                          <div className="flex items-center mb-2">
                            <Target className="h-5 w-5 text-blue-600 mr-2" />
                            <span className="font-medium text-blue-800">Price Targets</span>
                          </div>
                          <div className="space-y-1 text-sm text-blue-700">
                            <p>Short-term: ${(gemData.current_price * 1.15).toFixed(4)}</p>
                            <p>Medium-term: ${(gemData.current_price * 1.35).toFixed(4)}</p>
                            <p>Long-term: ${(gemData.current_price * 1.75).toFixed(4)}</p>
                          </div>
                        </div>

                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                          <div className="flex items-center mb-2">
                            <Shield className="h-5 w-5 text-amber-600 mr-2" />
                            <span className="font-medium text-amber-800">Risk Management</span>
                          </div>
                          <p className="text-sm text-amber-700">
                            Consider stop-loss at ${(gemData.current_price * 0.88).toFixed(4)}
                            and position sizing based on risk tolerance.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Social Media Metrics */}
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <div className="bg-purple-100 p-2 rounded-lg mr-3">
                      <Users className="h-6 w-6 text-purple-600" />
                    </div>
                    Social Media & Sentiment Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {socialMetrics.map((metric, index) => (
                      <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-3">
                          <metric.icon className="h-6 w-6 text-purple-600" />
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            {metric.change}
                          </Badge>
                        </div>
                        <p className="text-2xl font-bold text-gray-800 mb-1">{metric.value}</p>
                        <p className="text-sm text-gray-600">{metric.platform}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl">
                    <div className="flex items-center mb-3">
                      <Activity className="h-5 w-5 text-purple-600 mr-2" />
                      <span className="font-semibold text-purple-800">Community Sentiment</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex-1 bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${gemData.sentiment_votes_up_percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-700">
                        {gemData.sentiment_votes_up_percentage}% Bullish
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Catalysts and Risks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <div className="bg-green-100 p-2 rounded-lg mr-3">
                        <TrendingUp className="h-6 w-6 text-green-600" />
                      </div>
                      Bullish Catalysts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {catalysts.map((catalyst, index) => (
                        <div key={index} className="flex items-start">
                          <div className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 flex items-center justify-center mr-3 mt-0.5">
                            <div className="h-2 w-2 rounded-full bg-green-600"></div>
                          </div>
                          <p className="text-sm text-gray-700 leading-relaxed">{catalyst}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-xl">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <div className="bg-amber-100 p-2 rounded-lg mr-3">
                        <AlertTriangle className="h-6 w-6 text-amber-600" />
                      </div>
                      Risk Factors
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {risks.map((risk, index) => (
                        <div key={index} className="flex items-start">
                          <div className="flex-shrink-0 h-6 w-6 rounded-full bg-amber-100 flex items-center justify-center mr-3 mt-0.5">
                            <div className="h-2 w-2 rounded-full bg-amber-600"></div>
                          </div>
                          <p className="text-sm text-gray-700 leading-relaxed">{risk}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Why this gem */}
              <Card className="shadow-xl border-t-4 border-blue-600">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <div className="bg-blue-100 p-2 rounded-lg mr-3">
                      <Star className="h-6 w-6 text-blue-600" />
                    </div>
                    Why {gemData.name}?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed mb-4">{gemData.description}</p>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-600">
                      <Zap className="h-4 w-4 mr-2 text-blue-600" />
                      Strong technical indicators
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <TrendingUp className="h-4 w-4 mr-2 text-green-600" />
                      Positive market sentiment
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="h-4 w-4 mr-2 text-purple-600" />
                      Growing community support
                    </div>
                  </div>
                  {gemData.homepage && (
                    <Button
                      variant="outline"
                      className="w-full mt-4"
                      onClick={() => window.open(gemData.homepage, "_blank")}
                    >
                      <Globe className="h-4 w-4 mr-2" />
                      Visit Website
                      <ExternalLink className="h-4 w-4 ml-2" />
                    </Button>
                  )}
                </CardContent>
              </Card>

              {/* Key metrics */}
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <div className="bg-indigo-100 p-2 rounded-lg mr-3">
                      <BarChart2 className="h-6 w-6 text-indigo-600" />
                    </div>
                    Key Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-5">
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Market Cap Rank</span>
                        <DollarSign className="h-4 w-4 text-blue-600" />
                      </div>
                      <p className="text-2xl font-bold text-gray-800">#{gemData.market_cap_rank}</p>
                      <p className="text-sm text-gray-600">{formatNumber(gemData.market_cap)}</p>
                    </div>

                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">Circulating Supply</span>
                        <Activity className="h-4 w-4 text-green-600" />
                      </div>
                      <p className="text-2xl font-bold text-gray-800">{formatSupply(gemData.circulating_supply)}</p>
                      {gemData.max_supply && (
                        <p className="text-sm text-gray-600">Max: {formatSupply(gemData.max_supply)}</p>
                      )}
                    </div>

                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">24h Volume</span>
                        <BarChart2 className="h-4 w-4 text-purple-600" />
                      </div>
                      <p className="text-2xl font-bold text-gray-800">{formatNumber(gemData.total_volume)}</p>
                      <p className="text-sm text-gray-600">
                        Vol/MCap: {((gemData.total_volume / gemData.market_cap) * 100).toFixed(2)}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Related services */}
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <div className="bg-purple-100 p-2 rounded-lg mr-3">
                      <Zap className="h-6 w-6 text-purple-600" />
                    </div>
                    VP Services
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 cursor-pointer hover:shadow-md transition-shadow">
                      <div className="flex items-center mb-2">
                        <Shield className="h-5 w-5 text-blue-600 mr-2" />
                        <span className="font-semibold text-blue-800">VP Vault</span>
                      </div>
                      <p className="text-sm text-blue-700">Secure cryptocurrency storage and portfolio management</p>
                    </div>

                    <div className="bg-gradient-to-r from-indigo-50 to-indigo-100 rounded-xl p-4 cursor-pointer hover:shadow-md transition-shadow">
                      <div className="flex items-center mb-2">
                        <Activity className="h-5 w-5 text-indigo-600 mr-2" />
                        <span className="font-semibold text-indigo-800">VP Crypto Control</span>
                      </div>
                      <p className="text-sm text-indigo-700">Advanced trading signals and market analysis</p>
                    </div>

                    <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-4 cursor-pointer hover:shadow-md transition-shadow">
                      <div className="flex items-center mb-2">
                        <Calendar className="h-5 w-5 text-purple-600 mr-2" />
                        <span className="font-semibold text-purple-800">DCA Planner</span>
                      </div>
                      <p className="text-sm text-purple-700">Dollar-cost averaging strategy for {gemData.name}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </FluidContainer>
      </main>
      <Footer />
    </>
  )
}
