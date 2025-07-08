"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Activity,
  BarChart3,
  PieChart,
  Target,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap,
  Eye,
  Settings,
  Download,
  Share,
  Search,
  Globe,
  Layers,
  Bitcoin,
  Coins,
  Loader2,
} from "lucide-react"
import Link from "next/link"
import { getTrendAnalysisData } from "@/lib/api/market-data"

export default function CryptoTrendAnalyzer() {
  const [activeTab, setActiveTab] = useState("technical")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedSymbol, setSelectedSymbol] = useState("BTC")
  const [timeframe, setTimeframe] = useState("1D")
  const [analysisDepth, setAnalysisDepth] = useState([75])
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [error, setError] = useState<string | null>(null)

  // Data state
  const [trendData, setTrendData] = useState<any>({
    technical: [],
    sectors: [],
    patterns: [],
    sentiment: {},
  })

  // Load initial data
  useEffect(() => {
    loadTrendData()
  }, [])

  // Auto-refresh effect
  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        loadTrendData()
      }, 30000) // Refresh every 30 seconds
      return () => clearInterval(interval)
    }
  }, [autoRefresh])

  const loadTrendData = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const data = await getTrendAnalysisData()
      setTrendData(data)
    } catch (error) {
      console.error("Error loading trend data:", error)
      setError("Failed to load trend analysis data. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const runAnalysis = () => {
    setIsAnalyzing(true)
    loadTrendData().finally(() => {
      setTimeout(() => {
        setIsAnalyzing(false)
      }, 2000)
    })
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "bullish":
        return <TrendingUp className="h-4 w-4 text-green-500" />
      case "bearish":
        return <TrendingDown className="h-4 w-4 text-red-500" />
      default:
        return <Activity className="h-4 w-4 text-yellow-500" />
    }
  }

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "bullish":
        return "text-green-500"
      case "bearish":
        return "text-red-500"
      default:
        return "text-yellow-500"
    }
  }

  const getStrengthColor = (strength: number) => {
    if (strength >= 80) return "bg-green-500"
    if (strength >= 60) return "bg-yellow-500"
    return "bg-red-500"
  }

  const filteredTechnicalData = trendData.technical.filter(
    (item: any) =>
      item.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Bitcoin className="h-6 w-6 text-orange-500" />
                  Crypto Trend Analyzer
                </h1>
                <p className="text-gray-400">Advanced cryptocurrency trend analysis and pattern recognition</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Switch
                  checked={autoRefresh}
                  onCheckedChange={setAutoRefresh}
                  className="data-[state=checked]:bg-blue-600"
                />
                <Label className="text-sm text-gray-400">Auto Refresh</Label>
              </div>
              <Button
                onClick={runAnalysis}
                disabled={isAnalyzing || isLoading}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isAnalyzing || isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4 mr-2" />
                    Run Analysis
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {/* Analysis Controls */}
        <Card className="bg-gray-800 border-gray-700 mb-8">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Crypto Analysis Configuration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="space-y-2">
                <Label className="text-gray-300">Primary Cryptocurrency</Label>
                <Select value={selectedSymbol} onValueChange={setSelectedSymbol}>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    {trendData.technical.map((item: any) => (
                      <SelectItem key={item.symbol} value={item.symbol} className="text-white hover:bg-gray-600">
                        {item.symbol} - {item.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Timeframe</Label>
                <Select value={timeframe} onValueChange={setTimeframe}>
                  <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-700 border-gray-600">
                    <SelectItem value="1m" className="text-white hover:bg-gray-600">
                      1 Minute
                    </SelectItem>
                    <SelectItem value="5m" className="text-white hover:bg-gray-600">
                      5 Minutes
                    </SelectItem>
                    <SelectItem value="15m" className="text-white hover:bg-gray-600">
                      15 Minutes
                    </SelectItem>
                    <SelectItem value="1H" className="text-white hover:bg-gray-600">
                      1 Hour
                    </SelectItem>
                    <SelectItem value="4H" className="text-white hover:bg-gray-600">
                      4 Hours
                    </SelectItem>
                    <SelectItem value="1D" className="text-white hover:bg-gray-600">
                      1 Day
                    </SelectItem>
                    <SelectItem value="1W" className="text-white hover:bg-gray-600">
                      1 Week
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Analysis Depth: {analysisDepth[0]}%</Label>
                <Slider value={analysisDepth} onValueChange={setAnalysisDepth} max={100} step={5} className="w-full" />
              </div>
              <div className="space-y-2">
                <Label className="text-gray-300">Search Cryptocurrencies</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search crypto symbols..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Analysis Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-gray-800 border-gray-700">
            <TabsTrigger value="technical" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <BarChart3 className="h-4 w-4 mr-2" />
              Technical Analysis
            </TabsTrigger>
            <TabsTrigger value="sectors" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <PieChart className="h-4 w-4 mr-2" />
              Crypto Sectors
            </TabsTrigger>
            <TabsTrigger value="patterns" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Target className="h-4 w-4 mr-2" />
              Pattern Recognition
            </TabsTrigger>
            <TabsTrigger value="sentiment" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
              <Globe className="h-4 w-4 mr-2" />
              Market Sentiment
            </TabsTrigger>
          </TabsList>

          {/* Technical Analysis Tab */}
          <TabsContent value="technical" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Analysis Card */}
              <Card className="lg:col-span-2 bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Activity className="h-5 w-5" />
                      Crypto Technical Indicators
                    </span>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent"
                      >
                        <Share className="h-4 w-4 mr-2" />
                        Share
                      </Button>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="w-8 h-8 animate-spin text-blue-400" />
                      <span className="ml-2 text-gray-400">Loading technical analysis...</span>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredTechnicalData.map((item: any, index: number) => (
                        <div key={item.symbol} className="p-4 bg-gray-700 rounded-lg border border-gray-600">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="flex items-center gap-2">
                                <Coins className="h-5 w-5 text-orange-500" />
                                <div>
                                  <h3 className="text-lg font-semibold text-white">{item.symbol}</h3>
                                  <p className="text-sm text-gray-400">{item.name}</p>
                                </div>
                              </div>
                              {getTrendIcon(item.trend)}
                              <Badge
                                variant={
                                  item.trend === "bullish"
                                    ? "default"
                                    : item.trend === "bearish"
                                      ? "destructive"
                                      : "secondary"
                                }
                              >
                                {item.trend.toUpperCase()}
                              </Badge>
                            </div>
                            <div className="text-right">
                              <div className="text-xl font-bold text-white">${item.price.toLocaleString()}</div>
                              <div className={`text-sm ${item.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                                {item.change >= 0 ? "+" : ""}${Math.abs(item.change).toLocaleString()} (
                                {item.changePercent >= 0 ? "+" : ""}
                                {item.changePercent}%)
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                            <div>
                              <Label className="text-xs text-gray-400">Trend Strength</Label>
                              <div className="flex items-center gap-2 mt-1">
                                <Progress value={item.strength} className="flex-1" />
                                <span className="text-sm text-white">{item.strength}%</span>
                              </div>
                            </div>
                            <div>
                              <Label className="text-xs text-gray-400">RSI</Label>
                              <div className="text-sm text-white mt-1">{item.rsi}</div>
                            </div>
                            <div>
                              <Label className="text-xs text-gray-400">MACD</Label>
                              <div
                                className={`text-sm mt-1 ${item.macd === "positive" ? "text-green-500" : "text-red-500"}`}
                              >
                                {item.macd.toUpperCase()}
                              </div>
                            </div>
                            <div>
                              <Label className="text-xs text-gray-400">24h Volume</Label>
                              <div className="text-sm text-white mt-1">{item.volume}</div>
                            </div>
                            <div>
                              <Label className="text-xs text-gray-400">Market Cap</Label>
                              <div className="text-sm text-white mt-1">{item.marketCap}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <div className="space-y-6">
                <Card className="bg-gray-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Crypto Market Overview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Bullish Signals</span>
                      <span className="text-green-500 font-semibold">{trendData.sentiment.bullish || 0}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Bearish Signals</span>
                      <span className="text-red-500 font-semibold">{trendData.sentiment.bearish || 0}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Neutral Signals</span>
                      <span className="text-yellow-500 font-semibold">{trendData.sentiment.neutral || 0}%</span>
                    </div>
                    <div className="pt-2 border-t border-gray-600">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Market Strength</span>
                        <span className="text-white font-semibold">
                          {trendData.sentiment.overall > 60
                            ? "Very Strong"
                            : trendData.sentiment.overall > 40
                              ? "Strong"
                              : "Weak"}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Analysis Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-300">Technical Analysis Complete</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-300">Pattern Recognition Active</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm text-gray-300">Sentiment Analysis Running</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="h-4 w-4 text-blue-500" />
                      <span className="text-sm text-gray-300">Monitoring {trendData.technical.length}+ Cryptos</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Crypto Sectors Tab */}
          <TabsContent value="sectors" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trendData.sectors.map((sector: any, index: number) => (
                <Card key={sector.name} className="bg-gray-800 border-gray-700">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Layers className="h-5 w-5" />
                        {sector.name}
                      </span>
                      {getTrendIcon(sector.trend)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Trend Strength</span>
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${getStrengthColor(sector.strength)}`}></div>
                        <span className="text-white font-semibold">{sector.strength}%</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">24h Change</span>
                      <span className={`font-semibold ${sector.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                        {sector.change >= 0 ? "+" : ""}
                        {sector.change}%
                      </span>
                    </div>

                    <div>
                      <Label className="text-gray-400 text-sm">Top Performers</Label>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {sector.leaders.map((leader: string) => (
                          <Badge key={leader} variant="outline" className="border-gray-600 text-gray-300">
                            {leader}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Progress value={sector.strength} className="w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Pattern Recognition Tab */}
          <TabsContent value="patterns" className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Detected Crypto Patterns
                </CardTitle>
                <CardDescription className="text-gray-400">
                  AI-powered pattern recognition across cryptocurrency markets
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trendData.patterns.map((pattern: any, index: number) => (
                    <div key={index} className="p-4 bg-gray-700 rounded-lg border border-gray-600">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <h3 className="text-lg font-semibold text-white">{pattern.pattern}</h3>
                          <Badge variant="outline" className="border-blue-500 text-blue-400">
                            {pattern.symbol}
                          </Badge>
                          <Badge variant="outline" className="border-gray-500 text-gray-300">
                            {pattern.timeframe}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          {pattern.status === "confirmed" && <CheckCircle className="h-4 w-4 text-green-500" />}
                          {pattern.status === "forming" && <Clock className="h-4 w-4 text-yellow-500" />}
                          {pattern.status === "potential" && <AlertTriangle className="h-4 w-4 text-orange-500" />}
                          <span className="text-sm text-gray-300 capitalize">{pattern.status}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="text-xs text-gray-400">Confidence Level</Label>
                          <div className="flex items-center gap-2 mt-1">
                            <Progress value={pattern.confidence} className="w-32" />
                            <span className="text-sm text-white">{pattern.confidence}%</span>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-gray-600 text-gray-300 hover:bg-gray-600 bg-transparent"
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Chart
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Market Sentiment Tab */}
          <TabsContent value="sentiment" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    Crypto Market Sentiment
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-white mb-2">{trendData.sentiment.overall || 0}%</div>
                    <div className="text-gray-400">Market Confidence</div>
                    <Progress value={trendData.sentiment.overall || 0} className="w-full mt-3" />
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-green-500">{trendData.sentiment.bullish || 0}%</div>
                      <div className="text-xs text-gray-400">Bullish</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-red-500">{trendData.sentiment.bearish || 0}%</div>
                      <div className="text-xs text-gray-400">Bearish</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-yellow-500">{trendData.sentiment.neutral || 0}%</div>
                      <div className="text-xs text-gray-400">Neutral</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Crypto Market Indicators</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Fear & Greed Index</span>
                    <div className="flex items-center gap-2">
                      <Progress value={trendData.sentiment.fearGreed || 50} className="w-20" />
                      <span className="text-white font-semibold">
                        {Math.round(trendData.sentiment.fearGreed || 50)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Bitcoin Dominance</span>
                    <span className="text-white font-semibold">
                      {trendData.sentiment.bitcoinDominance?.toFixed(1) || 50}%
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Altcoin Season Index</span>
                    <div className="flex items-center gap-2">
                      <Progress value={trendData.sentiment.altcoinSeason || 50} className="w-20" />
                      <span className="text-white font-semibold">
                        {Math.round(trendData.sentiment.altcoinSeason || 50)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">DeFi TVL</span>
                    <span className="text-white font-semibold">{trendData.sentiment.defiTvl || "$45.2B"}</span>
                  </div>

                  <div className="pt-4 border-t border-gray-600">
                    <div className="text-center">
                      <div className="text-lg font-semibold text-green-500 mb-1">
                        {trendData.sentiment.fearGreed > 75
                          ? "EXTREME GREED"
                          : trendData.sentiment.fearGreed > 55
                            ? "GREED"
                            : trendData.sentiment.fearGreed > 45
                              ? "NEUTRAL"
                              : trendData.sentiment.fearGreed > 25
                                ? "FEAR"
                                : "EXTREME FEAR"}
                      </div>
                      <div className="text-sm text-gray-400">
                        {trendData.sentiment.fearGreed > 60
                          ? "Crypto market showing strong bullish sentiment"
                          : "Market sentiment is cautious"}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
