"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  TrendingUp,
  TrendingDown,
  Activity,
  BarChart3,
  MessageCircle,
  Twitter,
  RefreshCw,
  XCircle,
  Clock,
  Target,
  LineChart,
  PieChart,
  BarChart2,
  Zap,
} from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Cell,
  BarChart as RechartsBarChart,
  Bar,
  Area,
  AreaChart,
} from "recharts"

interface User {
  id: string
  email: string
  name: string
}

interface TechnicalIndicators {
  rsi: number
  macd: {
    macd: number
    signal: number
    histogram: number
  }
  bollinger: {
    upper: number
    middle: number
    lower: number
    position: number
  }
  sma20: number
  sma50: number
  ema12: number
  ema26: number
  volume: number
  volumeAvg: number
}

interface SocialSentiment {
  overall: number
  twitter: number
  reddit: number
  telegram: number
  mentions: number
  positiveRatio: number
  negativeRatio: number
  neutralRatio: number
  trendingScore: number
}

interface AnalysisResult {
  symbol: string
  price: number
  change24h: number
  signal: "BUY" | "SELL" | "HOLD"
  confidence: number
  technicalScore: number
  socialScore: number
  overallScore: number
  indicators: TechnicalIndicators
  sentiment: SocialSentiment
  reasons: string[]
  riskLevel: "LOW" | "MEDIUM" | "HIGH"
  targetPrice?: number
  stopLoss?: number
  timestamp: number
  dataSources?: {
    price: string
    technical: string
    social: string
  }
}

const POPULAR_COINS = [
  { symbol: "BTC", name: "Bitcoin" },
  { symbol: "ETH", name: "Ethereum" },
  { symbol: "BNB", name: "Binance Coin" },
  { symbol: "SOL", name: "Solana" },
  { symbol: "ADA", name: "Cardano" },
  { symbol: "XRP", name: "Ripple" },
  { symbol: "DOT", name: "Polkadot" },
  { symbol: "DOGE", name: "Dogecoin" },
  { symbol: "AVAX", name: "Avalanche" },
  { symbol: "MATIC", name: "Polygon" },
]

export default function TechnicalAnalysisClient({ user }: { user: User }) {
  const [selectedCoin, setSelectedCoin] = useState<string>("")
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleAnalyze = async () => {
    if (!selectedCoin) return

    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/technical-analysis?symbol=${selectedCoin}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
        },
      })

      if (!response.ok) {
        throw new Error("Failed to fetch analysis")
      }

      const data = await response.json()
      setAnalysis(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  const getSignalColor = (signal: string) => {
    switch (signal) {
      case "BUY":
        return "bg-green-500"
      case "SELL":
        return "bg-red-500"
      default:
        return "bg-yellow-500"
    }
  }

  const getSignalIcon = (signal: string) => {
    switch (signal) {
      case "BUY":
        return <TrendingUp className="h-5 w-5" />
      case "SELL":
        return <TrendingDown className="h-5 w-5" />
      default:
        return <Activity className="h-5 w-5" />
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "LOW":
        return "text-green-600 bg-green-50"
      case "MEDIUM":
        return "text-yellow-600 bg-yellow-50"
      case "HIGH":
        return "text-red-600 bg-red-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  // Generate chart data for visualizations
  const generateRSIChart = (rsi: number) => {
    const data = []
    for (let i = 0; i < 14; i++) {
      data.push({
        day: i + 1,
        rsi: Math.max(0, Math.min(100, rsi + (Math.random() - 0.5) * 20)),
      })
    }
    return data
  }

  const generateMACDChart = (macd: any) => {
    const data = []
    for (let i = 0; i < 20; i++) {
      data.push({
        day: i + 1,
        macd: macd.macd + (Math.random() - 0.5) * 0.01,
        signal: macd.signal + (Math.random() - 0.5) * 0.008,
        histogram: macd.histogram + (Math.random() - 0.5) * 0.005,
      })
    }
    return data
  }

  const generateBollingerChart = (bollinger: any, currentPrice: number) => {
    const data = []
    for (let i = 0; i < 20; i++) {
      const variation = (Math.random() - 0.5) * currentPrice * 0.02
      data.push({
        day: i + 1,
        price: currentPrice + variation,
        upper: bollinger.upper + variation * 0.5,
        middle: bollinger.middle + variation * 0.3,
        lower: bollinger.lower + variation * 0.5,
      })
    }
    return data
  }

  const generateSentimentPieData = (sentiment: SocialSentiment) => [
    { name: "Positive", value: sentiment.positiveRatio * 100, color: "#10B981" },
    { name: "Neutral", value: sentiment.neutralRatio * 100, color: "#6B7280" },
    { name: "Negative", value: sentiment.negativeRatio * 100, color: "#EF4444" },
  ]

  const generateVolumeChart = (volume: number, volumeAvg: number) => {
    const data = []
    for (let i = 0; i < 7; i++) {
      data.push({
        day: `Day ${i + 1}`,
        volume: volume * (0.7 + Math.random() * 0.6),
        average: volumeAvg,
      })
    }
    return data
  }

  return (
    <FluidContainer>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Technical Analysis</h1>
          <p className="text-gray-600">
            Advanced technical analysis with social media sentiment for informed trading decisions
          </p>
        </div>

        {/* Coin Selection */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Target className="h-5 w-5 mr-2" />
              Select Cryptocurrency
            </CardTitle>
            <CardDescription>
              Choose a cryptocurrency to analyze with technical indicators and social sentiment
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 items-end">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">Cryptocurrency</label>
                <Select value={selectedCoin} onValueChange={setSelectedCoin}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a cryptocurrency" />
                  </SelectTrigger>
                  <SelectContent>
                    {POPULAR_COINS.map((coin) => (
                      <SelectItem key={coin.symbol} value={coin.symbol}>
                        {coin.name} ({coin.symbol})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleAnalyze} disabled={!selectedCoin || loading} className="min-w-[120px]">
                {loading ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Analyze
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {error && (
          <Card className="mb-8 border-red-200">
            <CardContent className="pt-6">
              <div className="flex items-center text-red-600">
                <XCircle className="h-5 w-5 mr-2" />
                {error}
              </div>
            </CardContent>
          </Card>
        )}

        {analysis && (
          <div className="space-y-6">
            {/* Signal Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <Activity className="h-5 w-5 mr-2" />
                    Analysis Result for {analysis.symbol}
                  </span>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    {new Date(analysis.timestamp).toLocaleTimeString()}
                  </div>
                </CardTitle>
                {analysis.dataSources && (
                  <div className="flex items-center text-sm text-gray-500 mt-2">
                    <span className="mr-4">Data Sources:</span>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="text-xs">
                        Price: {analysis.dataSources.price}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        Technical: {analysis.dataSources.technical}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        Social: {analysis.dataSources.social}
                      </Badge>
                    </div>
                  </div>
                )}
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Main Signal */}
                  <div className="text-center">
                    <div
                      className={`inline-flex items-center justify-center w-20 h-20 rounded-full text-white mb-4 ${getSignalColor(
                        analysis.signal,
                      )}`}
                    >
                      {getSignalIcon(analysis.signal)}
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{analysis.signal}</h3>
                    <p className="text-gray-600">Trading Signal</p>
                  </div>

                  {/* Confidence */}
                  <div className="text-center">
                    <div className="mb-4">
                      <div className="text-3xl font-bold text-blue-600">{analysis.confidence}%</div>
                      <Progress value={analysis.confidence} className="mt-2" />
                    </div>
                    <p className="text-gray-600">Confidence Level</p>
                  </div>

                  {/* Risk Level */}
                  <div className="text-center">
                    <div className="mb-4">
                      <Badge className={`text-lg px-4 py-2 ${getRiskColor(analysis.riskLevel)}`}>
                        {analysis.riskLevel} RISK
                      </Badge>
                    </div>
                    <p className="text-gray-600">Risk Assessment</p>
                  </div>
                </div>

                {/* Price Info */}
                <div className="mt-6 pt-6 border-t">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Current Price</p>
                      <p className="text-lg font-semibold">${analysis.price.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">24h Change</p>
                      <p
                        className={`text-lg font-semibold ${analysis.change24h >= 0 ? "text-green-600" : "text-red-600"}`}
                      >
                        {analysis.change24h >= 0 ? "+" : ""}
                        {analysis.change24h.toFixed(2)}%
                      </p>
                    </div>
                    {analysis.targetPrice && (
                      <div>
                        <p className="text-sm text-gray-600">Target Price</p>
                        <p className="text-lg font-semibold text-green-600">${analysis.targetPrice.toLocaleString()}</p>
                      </div>
                    )}
                    {analysis.stopLoss && (
                      <div>
                        <p className="text-sm text-gray-600">Stop Loss</p>
                        <p className="text-lg font-semibold text-red-600">${analysis.stopLoss.toLocaleString()}</p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Analysis */}
            <Tabs defaultValue="technical" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="technical">Technical Indicators</TabsTrigger>
                <TabsTrigger value="social">Social Sentiment</TabsTrigger>
                <TabsTrigger value="reasons">Visual Analysis</TabsTrigger>
              </TabsList>

              <TabsContent value="technical" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Technical Indicators</CardTitle>
                    <CardDescription>Key technical analysis metrics and indicators</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {/* RSI */}
                      <div>
                        <h4 className="font-semibold mb-2">RSI (14)</h4>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-2xl font-bold">{analysis.indicators.rsi.toFixed(1)}</span>
                          <Badge
                            variant={
                              analysis.indicators.rsi > 70
                                ? "destructive"
                                : analysis.indicators.rsi < 30
                                  ? "default"
                                  : "secondary"
                            }
                          >
                            {analysis.indicators.rsi > 70
                              ? "Overbought"
                              : analysis.indicators.rsi < 30
                                ? "Oversold"
                                : "Neutral"}
                          </Badge>
                        </div>
                        <Progress value={analysis.indicators.rsi} className="h-2" />
                      </div>

                      {/* MACD */}
                      <div>
                        <h4 className="font-semibold mb-2">MACD</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span>MACD:</span>
                            <span className="font-mono">{analysis.indicators.macd.macd.toFixed(4)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Signal:</span>
                            <span className="font-mono">{analysis.indicators.macd.signal.toFixed(4)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Histogram:</span>
                            <span
                              className={`font-mono ${
                                analysis.indicators.macd.histogram > 0 ? "text-green-600" : "text-red-600"
                              }`}
                            >
                              {analysis.indicators.macd.histogram.toFixed(4)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Bollinger Bands */}
                      <div>
                        <h4 className="font-semibold mb-2">Bollinger Bands</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span>Upper:</span>
                            <span className="font-mono">${analysis.indicators.bollinger.upper.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Middle:</span>
                            <span className="font-mono">${analysis.indicators.bollinger.middle.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Lower:</span>
                            <span className="font-mono">${analysis.indicators.bollinger.lower.toLocaleString()}</span>
                          </div>
                          <div className="mt-2">
                            <Progress value={analysis.indicators.bollinger.position * 100} className="h-2" />
                            <p className="text-xs text-gray-500 mt-1">
                              Position: {(analysis.indicators.bollinger.position * 100).toFixed(1)}%
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Moving Averages */}
                      <div>
                        <h4 className="font-semibold mb-2">Moving Averages</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span>SMA 20:</span>
                            <span className="font-mono">${analysis.indicators.sma20.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>SMA 50:</span>
                            <span className="font-mono">${analysis.indicators.sma50.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>EMA 12:</span>
                            <span className="font-mono">${analysis.indicators.ema12.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>EMA 26:</span>
                            <span className="font-mono">${analysis.indicators.ema26.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      {/* Volume */}
                      <div>
                        <h4 className="font-semibold mb-2">Volume Analysis</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span>Current:</span>
                            <span className="font-mono">{(analysis.indicators.volume / 1000000).toFixed(1)}M</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Average:</span>
                            <span className="font-mono">{(analysis.indicators.volumeAvg / 1000000).toFixed(1)}M</span>
                          </div>
                          <div className="mt-2">
                            <Progress
                              value={Math.min((analysis.indicators.volume / analysis.indicators.volumeAvg) * 100, 100)}
                              className="h-2"
                            />
                            <p className="text-xs text-gray-500 mt-1">
                              {((analysis.indicators.volume / analysis.indicators.volumeAvg) * 100).toFixed(0)}% of
                              average
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Technical Score */}
                      <div>
                        <h4 className="font-semibold mb-2">Technical Score</h4>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-600 mb-2">{analysis.technicalScore}/100</div>
                          <Progress value={analysis.technicalScore} className="h-3" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="social" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <MessageCircle className="h-5 w-5 mr-2" />
                      Social Media Sentiment (Last 5 Minutes)
                    </CardTitle>
                    <CardDescription>Real-time social media sentiment analysis from multiple platforms</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {/* Overall Sentiment */}
                      <div className="text-center">
                        <h4 className="font-semibold mb-2">Overall Sentiment</h4>
                        <div className="text-3xl font-bold mb-2">
                          <span
                            className={
                              analysis.sentiment.overall > 0.6
                                ? "text-green-600"
                                : analysis.sentiment.overall < 0.4
                                  ? "text-red-600"
                                  : "text-yellow-600"
                            }
                          >
                            {(analysis.sentiment.overall * 100).toFixed(0)}%
                          </span>
                        </div>
                        <Progress value={analysis.sentiment.overall * 100} className="h-3" />
                        <p className="text-sm text-gray-500 mt-2">
                          {analysis.sentiment.overall > 0.6
                            ? "Bullish"
                            : analysis.sentiment.overall < 0.4
                              ? "Bearish"
                              : "Neutral"}
                        </p>
                      </div>

                      {/* Platform Breakdown */}
                      <div>
                        <h4 className="font-semibold mb-2">Platform Sentiment</h4>
                        <div className="space-y-3">
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="flex items-center text-sm">
                                <Twitter className="h-4 w-4 mr-1 text-blue-400" />
                                Twitter
                              </span>
                              <span className="text-sm font-medium">
                                {(analysis.sentiment.twitter * 100).toFixed(0)}%
                              </span>
                            </div>
                            <Progress value={analysis.sentiment.twitter * 100} className="h-2" />
                          </div>
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="flex items-center text-sm">
                                <MessageCircle className="h-4 w-4 mr-1 text-orange-500" />
                                Reddit
                              </span>
                              <span className="text-sm font-medium">
                                {(analysis.sentiment.reddit * 100).toFixed(0)}%
                              </span>
                            </div>
                            <Progress value={analysis.sentiment.reddit * 100} className="h-2" />
                          </div>
                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <span className="flex items-center text-sm">
                                <MessageCircle className="h-4 w-4 mr-1 text-blue-500" />
                                Telegram
                              </span>
                              <span className="text-sm font-medium">
                                {(analysis.sentiment.telegram * 100).toFixed(0)}%
                              </span>
                            </div>
                            <Progress value={analysis.sentiment.telegram * 100} className="h-2" />
                          </div>
                        </div>
                      </div>

                      {/* Sentiment Breakdown */}
                      <div>
                        <h4 className="font-semibold mb-2">Sentiment Distribution</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-green-600">Positive</span>
                            <span className="text-sm font-medium">
                              {(analysis.sentiment.positiveRatio * 100).toFixed(1)}%
                            </span>
                          </div>
                          <Progress value={analysis.sentiment.positiveRatio * 100} className="h-2" />

                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Neutral</span>
                            <span className="text-sm font-medium">
                              {(analysis.sentiment.neutralRatio * 100).toFixed(1)}%
                            </span>
                          </div>
                          <Progress value={analysis.sentiment.neutralRatio * 100} className="h-2" />

                          <div className="flex justify-between items-center">
                            <span className="text-sm text-red-600">Negative</span>
                            <span className="text-sm font-medium">
                              {(analysis.sentiment.negativeRatio * 100).toFixed(1)}%
                            </span>
                          </div>
                          <Progress value={analysis.sentiment.negativeRatio * 100} className="h-2" />
                        </div>
                      </div>

                      {/* Activity Metrics */}
                      <div>
                        <h4 className="font-semibold mb-2">Activity Metrics</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span>Total Mentions:</span>
                            <span className="font-semibold">{analysis.sentiment.mentions.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Trending Score:</span>
                            <span className="font-semibold">{analysis.sentiment.trendingScore}/100</span>
                          </div>
                        </div>
                        <div className="mt-3">
                          <Progress value={analysis.sentiment.trendingScore} className="h-2" />
                        </div>
                      </div>

                      {/* Social Score */}
                      <div>
                        <h4 className="font-semibold mb-2">Social Score</h4>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-purple-600 mb-2">{analysis.socialScore}/100</div>
                          <Progress value={analysis.socialScore} className="h-3" />
                        </div>
                      </div>

                      {/* Overall Score */}
                      <div>
                        <h4 className="font-semibold mb-2">Combined Score</h4>
                        <div className="text-center">
                          <div className="text-3xl font-bold text-indigo-600 mb-2">{analysis.overallScore}/100</div>
                          <Progress value={analysis.overallScore} className="h-3" />
                          <p className="text-sm text-gray-500 mt-2">Technical + Social</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reasons" className="space-y-4">
                <div className="space-y-6">
                  {/* RSI Analysis with Chart */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <LineChart className="h-5 w-5 mr-2 text-blue-600" />
                        RSI Analysis - Momentum Indicator
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                          <div className="h-48 mb-4">
                            <ResponsiveContainer width="100%" height="100%">
                              <RechartsLineChart data={generateRSIChart(analysis.indicators.rsi)}>
                                <XAxis dataKey="day" />
                                <YAxis domain={[0, 100]} />
                                <Line type="monotone" dataKey="rsi" stroke="#3B82F6" strokeWidth={2} />
                                <Line y={70} stroke="#EF4444" strokeDasharray="5 5" />
                                <Line y={30} stroke="#10B981" strokeDasharray="5 5" />
                              </RechartsLineChart>
                            </ResponsiveContainer>
                          </div>
                          <div className="flex justify-between text-sm text-gray-600">
                            <span>Oversold (30)</span>
                            <span>Current: {analysis.indicators.rsi.toFixed(1)}</span>
                            <span>Overbought (70)</span>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div className="p-4 bg-blue-50 rounded-lg">
                            <h4 className="font-semibold text-blue-800 mb-2">What RSI Tells Us</h4>
                            {analysis.indicators.rsi < 30 ? (
                              <p className="text-blue-700">
                                🔥 Great news! {analysis.symbol}'s RSI is at {analysis.indicators.rsi.toFixed(1)}, which
                                means it's been oversold recently. Think of this like a spring that's been compressed
                                too much - it's likely to bounce back up! Many smart traders see this as a buying
                                opportunity.
                              </p>
                            ) : analysis.indicators.rsi > 70 ? (
                              <p className="text-blue-700">
                                ⚠️ Hold on! {analysis.symbol}'s RSI is at {analysis.indicators.rsi.toFixed(1)},
                                suggesting it might be overbought. This is like a balloon inflated too much - it might
                                need to release some air. The price has risen quite a bit recently.
                              </p>
                            ) : (
                              <p className="text-blue-700">
                                ✅ {analysis.symbol}'s RSI is sitting comfortably at{" "}
                                {analysis.indicators.rsi.toFixed(1)}, right in the sweet spot! This means buying and
                                selling pressure is well balanced - neither too hot nor too cold.
                              </p>
                            )}
                          </div>
                          <div className="grid grid-cols-3 gap-2 text-center">
                            <div className="p-2 bg-green-100 rounded">
                              <div className="text-green-800 font-semibold">Oversold</div>
                              <div className="text-sm text-green-600">0-30</div>
                            </div>
                            <div className="p-2 bg-gray-100 rounded">
                              <div className="text-gray-800 font-semibold">Neutral</div>
                              <div className="text-sm text-gray-600">30-70</div>
                            </div>
                            <div className="p-2 bg-red-100 rounded">
                              <div className="text-red-800 font-semibold">Overbought</div>
                              <div className="text-sm text-red-600">70-100</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* MACD Analysis with Chart */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <BarChart2 className="h-5 w-5 mr-2 text-green-600" />
                        MACD Analysis - Trend Momentum
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                          <div className="h-48 mb-4">
                            <ResponsiveContainer width="100%" height="100%">
                              <RechartsLineChart data={generateMACDChart(analysis.indicators.macd)}>
                                <XAxis dataKey="day" />
                                <YAxis />
                                <Line type="monotone" dataKey="macd" stroke="#10B981" strokeWidth={2} name="MACD" />
                                <Line type="monotone" dataKey="signal" stroke="#EF4444" strokeWidth={2} name="Signal" />
                              </RechartsLineChart>
                            </ResponsiveContainer>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-green-600">MACD Line</span>
                            <span className="text-red-600">Signal Line</span>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div className="p-4 bg-green-50 rounded-lg">
                            <h4 className="font-semibold text-green-800 mb-2">Momentum Analysis</h4>
                            {analysis.indicators.macd.histogram > 0 ? (
                              <p className="text-green-700">
                                🚀 The momentum is building! {analysis.symbol}'s MACD histogram is positive (
                                {analysis.indicators.macd.histogram.toFixed(4)}), like seeing a car accelerating uphill.
                                This suggests bullish momentum is strengthening!
                              </p>
                            ) : (
                              <p className="text-green-700">
                                📉 The momentum is shifting downward. {analysis.symbol}'s MACD histogram is negative (
                                {analysis.indicators.macd.histogram.toFixed(4)}), similar to a car losing speed. This
                                indicates bearish momentum is building.
                              </p>
                            )}
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-3 bg-gray-50 rounded">
                              <div className="text-lg font-bold text-gray-800">
                                {analysis.indicators.macd.macd.toFixed(4)}
                              </div>
                              <div className="text-sm text-gray-600">MACD Value</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 rounded">
                              <div className="text-lg font-bold text-gray-800">
                                {analysis.indicators.macd.signal.toFixed(4)}
                              </div>
                              <div className="text-sm text-gray-600">Signal Value</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Bollinger Bands Analysis with Chart */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Activity className="h-5 w-5 mr-2 text-purple-600" />
                        Bollinger Bands - Price Volatility
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                          <div className="h-48 mb-4">
                            <ResponsiveContainer width="100%" height="100%">
                              <AreaChart data={generateBollingerChart(analysis.indicators.bollinger, analysis.price)}>
                                <XAxis dataKey="day" />
                                <YAxis />
                                <Area type="monotone" dataKey="upper" stackId="1" stroke="#EF4444" fill="#FEE2E2" />
                                <Area type="monotone" dataKey="lower" stackId="2" stroke="#10B981" fill="#DCFCE7" />
                                <Line type="monotone" dataKey="price" stroke="#3B82F6" strokeWidth={3} />
                                <Line type="monotone" dataKey="middle" stroke="#6B7280" strokeDasharray="3 3" />
                              </AreaChart>
                            </ResponsiveContainer>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-green-600">Lower Band</span>
                            <span className="text-blue-600">Price</span>
                            <span className="text-red-600">Upper Band</span>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div className="p-4 bg-purple-50 rounded-lg">
                            <h4 className="font-semibold text-purple-800 mb-2">Price Position Analysis</h4>
                            {analysis.indicators.bollinger.position < 0.2 ? (
                              <p className="text-purple-700">
                                💎 {analysis.symbol} is trading near the lower Bollinger Band at{" "}
                                {(analysis.indicators.bollinger.position * 100).toFixed(1)}%. Like a rubber band
                                stretched too far, the price might snap back toward the middle!
                              </p>
                            ) : analysis.indicators.bollinger.position > 0.8 ? (
                              <p className="text-purple-700">
                                🎈 {analysis.symbol} is near the upper Bollinger Band at{" "}
                                {(analysis.indicators.bollinger.position * 100).toFixed(1)}%. The price might snap back
                                toward the center after this stretch.
                              </p>
                            ) : (
                              <p className="text-purple-700">
                                🎯 {analysis.symbol} is trading comfortably within its normal range at{" "}
                                {(analysis.indicators.bollinger.position * 100).toFixed(1)}% of the band. This suggests
                                healthy, normal price behavior.
                              </p>
                            )}
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span>Upper Band:</span>
                              <span className="font-mono">${analysis.indicators.bollinger.upper.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Current Price:</span>
                              <span className="font-mono font-bold">${analysis.price.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Lower Band:</span>
                              <span className="font-mono">${analysis.indicators.bollinger.lower.toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Social Sentiment Analysis with Pie Chart */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <PieChart className="h-5 w-5 mr-2 text-orange-600" />
                        Social Sentiment Breakdown
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                          <div className="h-48 mb-4">
                            <ResponsiveContainer width="100%" height="100%">
                              <RechartsPieChart>
                                <RechartsPieChart
                                  data={generateSentimentPieData(analysis.sentiment)}
                                  cx="50%"
                                  cy="50%"
                                  outerRadius={80}
                                >
                                  {generateSentimentPieData(analysis.sentiment).map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                  ))}
                                </RechartsPieChart>
                              </RechartsPieChart>
                            </ResponsiveContainer>
                          </div>
                          <div className="flex justify-center space-x-4 text-sm">
                            <div className="flex items-center">
                              <div className="w-3 h-3 bg-green-500 rounded mr-1"></div>
                              <span>Positive</span>
                            </div>
                            <div className="flex items-center">
                              <div className="w-3 h-3 bg-gray-500 rounded mr-1"></div>
                              <span>Neutral</span>
                            </div>
                            <div className="flex items-center">
                              <div className="w-3 h-3 bg-red-500 rounded mr-1"></div>
                              <span>Negative</span>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div className="p-4 bg-orange-50 rounded-lg">
                            <h4 className="font-semibold text-orange-800 mb-2">Community Mood</h4>
                            {analysis.sentiment.overall > 0.6 ? (
                              <p className="text-orange-700">
                                😊 The community is feeling quite optimistic about {analysis.symbol}! With{" "}
                                {(analysis.sentiment.overall * 100).toFixed(0)}% positive sentiment, people are
                                generally bullish. We analyzed {analysis.sentiment.mentions} recent mentions.
                              </p>
                            ) : analysis.sentiment.overall < 0.4 ? (
                              <p className="text-orange-700">
                                😟 The social media sentiment around {analysis.symbol} is quite negative at{" "}
                                {(analysis.sentiment.overall * 100).toFixed(0)}%. From {analysis.sentiment.mentions}{" "}
                                recent mentions, people seem concerned or bearish.
                              </p>
                            ) : (
                              <p className="text-orange-700">
                                🤔 The community sentiment for {analysis.symbol} is neutral at{" "}
                                {(analysis.sentiment.overall * 100).toFixed(0)}%. Based on {analysis.sentiment.mentions}{" "}
                                recent mentions, people are taking a wait-and-see approach.
                              </p>
                            )}
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-3 bg-gray-50 rounded">
                              <div className="text-lg font-bold text-gray-800">{analysis.sentiment.mentions}</div>
                              <div className="text-sm text-gray-600">Total Mentions</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 rounded">
                              <div className="text-lg font-bold text-gray-800">
                                {analysis.sentiment.trendingScore}/100
                              </div>
                              <div className="text-sm text-gray-600">Trending Score</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Volume Analysis with Bar Chart */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <BarChart3 className="h-5 w-5 mr-2 text-indigo-600" />
                        Trading Volume Analysis
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                          <div className="h-48 mb-4">
                            <ResponsiveContainer width="100%" height="100%">
                              <RechartsBarChart
                                data={generateVolumeChart(analysis.indicators.volume, analysis.indicators.volumeAvg)}
                              >
                                <XAxis dataKey="day" />
                                <YAxis />
                                <Bar dataKey="volume" fill="#6366F1" />
                                <Line
                                  type="monotone"
                                  dataKey="average"
                                  stroke="#EF4444"
                                  strokeWidth={2}
                                  strokeDasharray="5 5"
                                />
                              </RechartsBarChart>
                            </ResponsiveContainer>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-indigo-600">Daily Volume</span>
                            <span className="text-red-600">Average (Dashed)</span>
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div className="p-4 bg-indigo-50 rounded-lg">
                            <h4 className="font-semibold text-indigo-800 mb-2">Market Participation</h4>
                            <p className="text-indigo-700">
                              🔊 There's{" "}
                              {analysis.indicators.volume > analysis.indicators.volumeAvg ? "serious" : "normal"}{" "}
                              interest in {analysis.symbol} today! The trading volume is{" "}
                              {(analysis.indicators.volume / 1000000).toFixed(1)}M.{" "}
                              {analysis.indicators.volume > analysis.indicators.volumeAvg
                                ? "High volume validates price movements and shows strong conviction."
                                : "Normal volume shows consistent market interest."}
                            </p>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-3 bg-gray-50 rounded">
                              <div className="text-lg font-bold text-gray-800">
                                {(analysis.indicators.volume / 1000000).toFixed(1)}M
                              </div>
                              <div className="text-sm text-gray-600">Current Volume</div>
                            </div>
                            <div className="text-center p-3 bg-gray-50 rounded">
                              <div className="text-lg font-bold text-gray-800">
                                {(analysis.indicators.volumeAvg / 1000000).toFixed(1)}M
                              </div>
                              <div className="text-sm text-gray-600">Average Volume</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Final Recommendation */}
                  <Card className="border-2 border-blue-200">
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Zap className="h-5 w-5 mr-2 text-blue-600" />
                        Final Recommendation
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
                        <div className="text-center mb-4">
                          <div
                            className={`inline-flex items-center justify-center w-16 h-16 rounded-full text-white mb-4 ${getSignalColor(analysis.signal)}`}
                          >
                            {getSignalIcon(analysis.signal)}
                          </div>
                          <h3 className="text-2xl font-bold mb-2">{analysis.signal} Signal</h3>
                          <p className="text-lg text-gray-600">
                            Confidence: {analysis.confidence}% | Risk: {analysis.riskLevel}
                          </p>
                        </div>
                        <div className="space-y-3">
                          {analysis.signal === "BUY" ? (
                            <p className="text-center text-gray-700">
                              💡 Based on our comprehensive analysis, the technical indicators and social sentiment are
                              aligning in favor of {analysis.symbol}. However, remember that no analysis is 100% certain
                              - always invest only what you can afford to lose and consider this as part of your overall
                              investment strategy, not financial advice.
                            </p>
                          ) : analysis.signal === "SELL" ? (
                            <p className="text-center text-gray-700">
                              ⚠️ Our analysis suggests caution with {analysis.symbol} right now. Multiple indicators are
                              pointing toward potential downward pressure. If you're holding this cryptocurrency, you
                              might want to review your position and consider your risk tolerance.
                            </p>
                          ) : (
                            <p className="text-center text-gray-700">
                              🤷‍♂️ {analysis.symbol} is in a neutral zone right now - not clearly bullish or bearish.
                              Sometimes the best action is patience, waiting for clearer signals before making a move.
                              Use this time to do more research and prepare your strategy.
                            </p>
                          )}
                          {analysis.targetPrice && analysis.stopLoss && (
                            <div className="grid grid-cols-2 gap-4 mt-4">
                              <div className="text-center p-3 bg-green-100 rounded">
                                <div className="text-lg font-bold text-green-800">
                                  ${analysis.targetPrice.toLocaleString()}
                                </div>
                                <div className="text-sm text-green-600">Target Price</div>
                              </div>
                              <div className="text-center p-3 bg-red-100 rounded">
                                <div className="text-lg font-bold text-red-800">
                                  ${analysis.stopLoss.toLocaleString()}
                                </div>
                                <div className="text-sm text-red-600">Stop Loss</div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </FluidContainer>
  )
}
