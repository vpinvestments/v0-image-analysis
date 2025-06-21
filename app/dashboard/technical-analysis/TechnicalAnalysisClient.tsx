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
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock,
  Target,
} from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"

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
                  <div className="flex items-center text-sm text-gray-500 mt-2">
                    <span className="mr-4">Data Sources:</span>
                    {analysis.dataSources && (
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
                    )}
                  </div>
                </CardTitle>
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
                <TabsTrigger value="reasons">Analysis Reasons</TabsTrigger>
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
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <AlertTriangle className="h-5 w-5 mr-2" />
                      Analysis Reasoning
                    </CardTitle>
                    <CardDescription>Key factors contributing to the {analysis.signal} signal</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {analysis.reasons.map((reason, index) => (
                        <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                          <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <p className="text-sm text-gray-700">{reason}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </FluidContainer>
  )
}
