"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Activity,
  DollarSign,
  BarChart3,
  Zap,
  Target,
  RefreshCw,
  Flame,
  ArrowUpDown,
  PieChartIcon,
  LineChartIcon,
} from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"

interface DerivativesData {
  interval: string
  lastUpdated: string
  summary: {
    totalOpenInterest: number
    totalVolume24h: number
    avgFundingRate: number
    totalLiquidations24h: number
    longShortRatio: number
    optionsVolume24h: number
    fearGreedIndex: number
  }
  timeSeries: Array<{
    timestamp: string
    date: string
    openInterest: number
    volume: number
    fundingRate: number
    longShortRatio: number
    liquidations: number
    basis: number
    volatility: number
    optionsVolume: number
  }>
  exchanges: Array<{
    name: string
    openInterest: number
    volume24h: number
    fundingRate: number
    longShortRatio: number
    marketShare: number
    liquidations24h: number
  }>
  contracts: Array<{
    symbol: string
    type: string
    openInterest: number
    volume24h: number
    fundingRate: number | null
    basis: number | null
    price: number
    change24h: number
    expiry: string | null
  }>
  options: {
    totalVolume24h: number
    totalOpenInterest: number
    putCallRatio: number
    impliedVolatility: number
    maxPain: number
    gammaExposure: number
    deltaHedging: number
  }
  liquidations: Array<{
    timestamp: string
    hour: number
    longLiquidations: number
    shortLiquidations: number
    totalLiquidations: number
  }>
  volatilitySurface: Array<{
    expiry: string
    data: Array<{
      strike: number
      callIV: number
      putIV: number
      callVolume: number
      putVolume: number
    }>
  }>
  termStructure: Array<{
    expiry: string
    rate: number
  }>
  topMovers: Array<{
    symbol: string
    change: number
    volume: number
  }>
}

const INTERVALS = [
  { key: "1D", label: "1 Day" },
  { key: "7D", label: "7 Days" },
  { key: "30D", label: "30 Days" },
  { key: "90D", label: "90 Days" },
  { key: "180D", label: "180 Days" },
]

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#06B6D4", "#84CC16", "#F97316"]

export default function DerivativesFuturesClient() {
  const [data, setData] = useState<DerivativesData | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedInterval, setSelectedInterval] = useState("7D")
  const [activeTab, setActiveTab] = useState("overview")
  const [autoRefresh, setAutoRefresh] = useState(true)

  const fetchData = async (interval: string) => {
    try {
      setLoading(true)
      const response = await fetch(`/api/derivatives-futures?interval=${interval}`)
      const result = await response.json()
      setData(result)
    } catch (error) {
      console.error("Error fetching derivatives data:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData(selectedInterval)
  }, [selectedInterval])

  useEffect(() => {
    if (!autoRefresh) return

    const interval = setInterval(() => {
      fetchData(selectedInterval)
    }, 30000)

    return () => clearInterval(interval)
  }, [autoRefresh, selectedInterval])

  const formatNumber = (num: number | undefined | null): string => {
    if (num === undefined || num === null || isNaN(num)) return "0"
    if (num >= 1e12) return `${(num / 1e12).toFixed(2)}T`
    if (num >= 1e9) return `${(num / 1e9).toFixed(2)}B`
    if (num >= 1e6) return `${(num / 1e6).toFixed(2)}M`
    if (num >= 1e3) return `${(num / 1e3).toFixed(2)}K`
    return num.toFixed(2)
  }

  const formatCurrency = (num: number | undefined | null): string => {
    if (num === undefined || num === null || isNaN(num)) return "$0"
    return `$${formatNumber(num)}`
  }

  const formatPercentage = (num: number | undefined | null): string => {
    if (num === undefined || num === null || isNaN(num)) return "0%"
    return `${(num * 100).toFixed(3)}%`
  }

  if (loading && !data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <FluidContainer>
          <div className="py-8 flex items-center justify-center">
            <div className="text-center space-y-4">
              <RefreshCw className="h-8 w-8 animate-spin mx-auto text-blue-600" />
              <p className="text-gray-300">Loading derivatives data...</p>
            </div>
          </div>
        </FluidContainer>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <FluidContainer>
        <div className="py-8 space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              Derivatives & Futures Analytics
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive analysis of cryptocurrency derivatives markets with real-time data across multiple exchanges
              and timeframes
            </p>
            <div className="flex items-center justify-center space-x-4 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${autoRefresh ? "bg-green-500 animate-pulse" : "bg-gray-400"}`} />
                <span>Last updated: {new Date(data.lastUpdated).toLocaleTimeString()}</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={autoRefresh ? "border-green-500 text-green-600" : "border-gray-300"}
              >
                <RefreshCw className={`h-4 w-4 mr-1 ${autoRefresh ? "animate-spin" : ""}`} />
                Auto Refresh
              </Button>
            </div>
          </div>

          {/* Time Interval Selector */}
          <div className="flex justify-center">
            <div className="flex space-x-2 bg-gray-800 p-1 rounded-lg">
              {INTERVALS.map((interval) => (
                <Button
                  key={interval.key}
                  variant={selectedInterval === interval.key ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setSelectedInterval(interval.key)}
                  className={selectedInterval === interval.key ? "bg-blue-600 text-white" : ""}
                >
                  {interval.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-l-4 border-l-blue-500 bg-gray-800/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-300 flex items-center">
                  <DollarSign className="h-4 w-4 mr-2" />
                  Total Open Interest
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{formatCurrency(data.summary.totalOpenInterest)}</div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-green-500 bg-gray-800/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-300 flex items-center">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  24h Volume
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{formatCurrency(data.summary.totalVolume24h)}</div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-orange-500 bg-gray-800/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-300 flex items-center">
                  <Zap className="h-4 w-4 mr-2" />
                  Avg Funding Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className={`text-2xl font-bold ${data.summary.avgFundingRate >= 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {formatPercentage(data.summary.avgFundingRate)}
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-red-500 bg-gray-800/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-300 flex items-center">
                  <Flame className="h-4 w-4 mr-2" />
                  24h Liquidations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {formatCurrency(data.summary.totalLiquidations24h)}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="exchanges">Exchanges</TabsTrigger>
              <TabsTrigger value="contracts">Contracts</TabsTrigger>
              <TabsTrigger value="options">Options</TabsTrigger>
              <TabsTrigger value="liquidations">Liquidations</TabsTrigger>
              <TabsTrigger value="volatility">Volatility</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Open Interest Chart */}
                <Card className="bg-gray-800/50">
                  <CardHeader>
                    <CardTitle className="flex items-center text-gray-300">
                      <LineChartIcon className="h-5 w-5 mr-2" />
                      Open Interest Trend
                    </CardTitle>
                    <CardDescription className="text-gray-400">
                      Total open interest over {selectedInterval.toLowerCase()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={data.timeSeries || []}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#666" />
                        <XAxis dataKey="date" stroke="#666" />
                        <YAxis tickFormatter={formatCurrency} stroke="#666" />
                        <Tooltip formatter={(value) => [formatCurrency(Number(value)), "Open Interest"]} />
                        <Area
                          type="monotone"
                          dataKey="openInterest"
                          stroke="#3B82F6"
                          fill="#3B82F6"
                          fillOpacity={0.3}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Volume Chart */}
                <Card className="bg-gray-800/50">
                  <CardHeader>
                    <CardTitle className="flex items-center text-gray-300">
                      <BarChart3 className="h-5 w-5 mr-2" />
                      Trading Volume
                    </CardTitle>
                    <CardDescription className="text-gray-400">
                      Daily trading volume over {selectedInterval.toLowerCase()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={data.timeSeries || []}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#666" />
                        <XAxis dataKey="date" stroke="#666" />
                        <YAxis tickFormatter={formatCurrency} stroke="#666" />
                        <Tooltip formatter={(value) => [formatCurrency(Number(value)), "Volume"]} />
                        <Bar dataKey="volume" fill="#10B981" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Funding Rate Chart */}
                <Card className="bg-gray-800/50">
                  <CardHeader>
                    <CardTitle className="flex items-center text-gray-300">
                      <Zap className="h-5 w-5 mr-2" />
                      Funding Rate History
                    </CardTitle>
                    <CardDescription className="text-gray-400">Average funding rates across exchanges</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={data.timeSeries || []}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#666" />
                        <XAxis dataKey="date" stroke="#666" />
                        <YAxis tickFormatter={formatPercentage} stroke="#666" />
                        <Tooltip formatter={(value) => [formatPercentage(Number(value)), "Funding Rate"]} />
                        <Line type="monotone" dataKey="fundingRate" stroke="#F59E0B" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Long/Short Ratio */}
                <Card className="bg-gray-800/50">
                  <CardHeader>
                    <CardTitle className="flex items-center text-gray-300">
                      <ArrowUpDown className="h-5 w-5 mr-2" />
                      Long/Short Ratio
                    </CardTitle>
                    <CardDescription className="text-gray-400">Market sentiment indicator</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={data.timeSeries || []}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#666" />
                        <XAxis dataKey="date" stroke="#666" />
                        <YAxis stroke="#666" />
                        <Tooltip formatter={(value) => [Number(value).toFixed(3), "Long/Short Ratio"]} />
                        <Area
                          type="monotone"
                          dataKey="longShortRatio"
                          stroke="#8B5CF6"
                          fill="#8B5CF6"
                          fillOpacity={0.3}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Market Sentiment */}
              <Card className="bg-gray-800/50">
                <CardHeader>
                  <CardTitle className="flex items-center text-gray-300">
                    <Target className="h-5 w-5 mr-2" />
                    Market Sentiment Indicators
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center space-y-2">
                      <div className="text-sm text-gray-300">Fear & Greed Index</div>
                      <div className="text-3xl font-bold text-blue-600">{Math.round(data.summary.fearGreedIndex)}</div>
                      <Progress value={data.summary.fearGreedIndex} className="w-full" />
                      <div className="text-xs text-gray-400">
                        {data.summary.fearGreedIndex < 25
                          ? "Extreme Fear"
                          : data.summary.fearGreedIndex < 45
                            ? "Fear"
                            : data.summary.fearGreedIndex < 55
                              ? "Neutral"
                              : data.summary.fearGreedIndex < 75
                                ? "Greed"
                                : "Extreme Greed"}
                      </div>
                    </div>
                    <div className="text-center space-y-2">
                      <div className="text-sm text-gray-300">Long/Short Ratio</div>
                      <div className="text-3xl font-bold text-green-600">{data.summary.longShortRatio.toFixed(3)}</div>
                      <Progress value={data.summary.longShortRatio * 100} className="w-full" />
                      <div className="text-xs text-gray-400">
                        {data.summary.longShortRatio > 0.6
                          ? "Bullish"
                          : data.summary.longShortRatio > 0.4
                            ? "Neutral"
                            : "Bearish"}
                      </div>
                    </div>
                    <div className="text-center space-y-2">
                      <div className="text-sm text-gray-300">Options Volume</div>
                      <div className="text-3xl font-bold text-purple-600">
                        {formatCurrency(data.summary.optionsVolume24h)}
                      </div>
                      <div className="text-xs text-gray-400">24h Options Trading</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Exchanges Tab */}
            <TabsContent value="exchanges" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Exchange Market Share */}
                <Card className="bg-gray-800/50">
                  <CardHeader>
                    <CardTitle className="flex items-center text-gray-300">
                      <PieChartIcon className="h-5 w-5 mr-2" />
                      Market Share by Exchange
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={data.exchanges || []}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, marketShare }) => `${name}: ${marketShare.toFixed(1)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="marketShare"
                        >
                          {(data.exchanges || []).map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Exchange Comparison */}
                <Card className="bg-gray-800/50">
                  <CardHeader>
                    <CardTitle className="text-gray-300">Exchange Metrics Comparison</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {(data.exchanges || []).slice(0, 6).map((exchange, index) => (
                        <div
                          key={exchange.name}
                          className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg"
                        >
                          <div className="flex items-center space-x-3">
                            <div
                              className="w-4 h-4 rounded-full"
                              style={{ backgroundColor: COLORS[index % COLORS.length] }}
                            />
                            <div>
                              <div className="font-medium text-gray-200">{exchange.name}</div>
                              <div className="text-sm text-gray-400">{formatCurrency(exchange.volume24h)} volume</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium text-gray-200">{formatCurrency(exchange.openInterest)}</div>
                            <div className={`text-sm ${exchange.fundingRate >= 0 ? "text-green-600" : "text-red-600"}`}>
                              {formatPercentage(exchange.fundingRate)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Detailed Exchange Table */}
              <Card className="bg-gray-800/50">
                <CardHeader>
                  <CardTitle className="text-gray-300">Detailed Exchange Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-700">
                          <th className="text-left p-2 text-gray-300">Exchange</th>
                          <th className="text-right p-2 text-gray-300">Open Interest</th>
                          <th className="text-right p-2 text-gray-300">24h Volume</th>
                          <th className="text-right p-2 text-gray-300">Funding Rate</th>
                          <th className="text-right p-2 text-gray-300">Long/Short</th>
                          <th className="text-right p-2 text-gray-300">Market Share</th>
                          <th className="text-right p-2 text-gray-300">24h Liquidations</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(data.exchanges || []).map((exchange) => (
                          <tr key={exchange.name} className="border-b border-gray-700 hover:bg-gray-700/50">
                            <td className="p-2 font-medium text-gray-200">{exchange.name}</td>
                            <td className="p-2 text-right text-gray-300">{formatCurrency(exchange.openInterest)}</td>
                            <td className="p-2 text-right text-gray-300">{formatCurrency(exchange.volume24h)}</td>
                            <td
                              className={`p-2 text-right ${exchange.fundingRate >= 0 ? "text-green-600" : "text-red-600"}`}
                            >
                              {formatPercentage(exchange.fundingRate)}
                            </td>
                            <td className="p-2 text-right text-gray-300">{exchange.longShortRatio.toFixed(3)}</td>
                            <td className="p-2 text-right text-gray-300">{exchange.marketShare.toFixed(1)}%</td>
                            <td className="p-2 text-right text-red-600">{formatCurrency(exchange.liquidations24h)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Contracts Tab */}
            <TabsContent value="contracts" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Contract Types Distribution */}
                <Card className="bg-gray-800/50">
                  <CardHeader>
                    <CardTitle className="text-gray-300">Contract Types</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={[
                            {
                              name: "Perpetual",
                              value: (data.contracts || []).filter((c) => c.type === "Perpetual").length,
                            },
                            {
                              name: "Quarterly",
                              value: (data.contracts || []).filter((c) => c.type === "Quarterly").length,
                            },
                          ]}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, value }) => `${name}: ${value}`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          <Cell fill="#3B82F6" />
                          <Cell fill="#10B981" />
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                {/* Top Movers */}
                <Card className="bg-gray-800/50">
                  <CardHeader>
                    <CardTitle className="flex items-center text-gray-300">
                      <TrendingUp className="h-5 w-5 mr-2" />
                      Top Movers (24h)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {(data.topMovers || []).map((mover) => (
                        <div
                          key={mover.symbol}
                          className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg"
                        >
                          <div>
                            <div className="font-medium text-gray-200">{mover.symbol}</div>
                            <div className="text-sm text-gray-400">{formatCurrency(mover.volume)} volume</div>
                          </div>
                          <div className={`text-right ${mover.change >= 0 ? "text-green-600" : "text-red-600"}`}>
                            <div className="font-medium flex items-center text-gray-200">
                              {mover.change >= 0 ? (
                                <TrendingUp className="h-4 w-4 mr-1" />
                              ) : (
                                <TrendingDown className="h-4 w-4 mr-1" />
                              )}
                              {mover.change.toFixed(1)}%
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Contracts Table */}
              <Card className="bg-gray-800/50">
                <CardHeader>
                  <CardTitle className="text-gray-300">All Contracts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-700">
                          <th className="text-left p-2 text-gray-300">Symbol</th>
                          <th className="text-left p-2 text-gray-300">Type</th>
                          <th className="text-right p-2 text-gray-300">Price</th>
                          <th className="text-right p-2 text-gray-300">24h Change</th>
                          <th className="text-right p-2 text-gray-300">Open Interest</th>
                          <th className="text-right p-2 text-gray-300">24h Volume</th>
                          <th className="text-right p-2 text-gray-300">Funding/Basis</th>
                          <th className="text-right p-2 text-gray-300">Expiry</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(data.contracts || []).map((contract) => (
                          <tr key={contract.symbol} className="border-b border-gray-700 hover:bg-gray-700/50">
                            <td className="p-2 font-medium text-gray-200">{contract.symbol}</td>
                            <td className="p-2">
                              <Badge variant={contract.type === "Perpetual" ? "default" : "secondary"}>
                                {contract.type}
                              </Badge>
                            </td>
                            <td className="p-2 text-right text-gray-300">${contract.price.toFixed(2)}</td>
                            <td
                              className={`p-2 text-right ${contract.change24h >= 0 ? "text-green-600" : "text-red-600"}`}
                            >
                              {contract.change24h.toFixed(2)}%
                            </td>
                            <td className="p-2 text-right text-gray-300">{formatCurrency(contract.openInterest)}</td>
                            <td className="p-2 text-right text-gray-300">{formatCurrency(contract.volume24h)}</td>
                            <td className="p-2 text-right text-gray-300">
                              {contract.fundingRate !== null
                                ? formatPercentage(contract.fundingRate)
                                : contract.basis !== null
                                  ? `$${contract.basis.toFixed(2)}`
                                  : "-"}
                            </td>
                            <td className="p-2 text-right text-gray-300">{contract.expiry || "-"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Options Tab */}
            <TabsContent value="options" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
                <Card className="bg-gray-800/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-gray-300">Total Volume (24h)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">
                      {formatCurrency(data.options.totalVolume24h)}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-gray-300">Open Interest</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(data.options.totalOpenInterest)}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-gray-300">Put/Call Ratio</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-purple-600">{data.options.putCallRatio.toFixed(3)}</div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-gray-300">Implied Volatility</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-orange-600">
                      {formatPercentage(data.options.impliedVolatility)}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gray-800/50">
                  <CardHeader>
                    <CardTitle className="text-gray-300">Options Greeks</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Max Pain</span>
                        <span className="font-medium text-gray-200">${data.options.maxPain.toFixed(0)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Gamma Exposure</span>
                        <span
                          className={`font-medium ${data.options.gammaExposure >= 0 ? "text-green-600" : "text-red-600"}`}
                        >
                          {formatCurrency(data.options.gammaExposure)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Delta Hedging</span>
                        <span className="font-medium text-gray-200">{formatCurrency(data.options.deltaHedging)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50">
                  <CardHeader>
                    <CardTitle className="text-gray-300">Term Structure</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={200}>
                      <LineChart data={data.termStructure || []}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#666" />
                        <XAxis dataKey="expiry" stroke="#666" />
                        <YAxis tickFormatter={formatPercentage} stroke="#666" />
                        <Tooltip formatter={(value) => [formatPercentage(Number(value)), "Rate"]} />
                        <Line type="monotone" dataKey="rate" stroke="#8B5CF6" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Liquidations Tab */}
            <TabsContent value="liquidations" className="space-y-6">
              <Card className="bg-gray-800/50">
                <CardHeader>
                  <CardTitle className="flex items-center text-gray-300">
                    <Flame className="h-5 w-5 mr-2" />
                    24h Liquidation Heatmap
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Hourly liquidation data showing long vs short positions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <ComposedChart data={data.liquidations || []}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#666" />
                      <XAxis dataKey="hour" stroke="#666" />
                      <YAxis tickFormatter={formatCurrency} stroke="#666" />
                      <Tooltip formatter={(value, name) => [formatCurrency(Number(value)), name]} />
                      <Legend />
                      <Bar dataKey="longLiquidations" stackId="a" fill="#EF4444" name="Long Liquidations" />
                      <Bar dataKey="shortLiquidations" stackId="a" fill="#10B981" name="Short Liquidations" />
                      <Line type="monotone" dataKey="totalLiquidations" stroke="#3B82F6" strokeWidth={2} name="Total" />
                    </ComposedChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gray-800/50">
                  <CardHeader>
                    <CardTitle className="text-gray-300">Liquidation Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Total 24h Liquidations</span>
                        <span className="font-medium text-red-600">
                          {formatCurrency(data.summary.totalLiquidations24h)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Long Liquidations</span>
                        <span className="font-medium text-red-600">
                          {formatCurrency(
                            (data.liquidations || []).reduce((sum, item) => sum + item.longLiquidations, 0),
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Short Liquidations</span>
                        <span className="font-medium text-green-600">
                          {formatCurrency(
                            (data.liquidations || []).reduce((sum, item) => sum + item.shortLiquidations, 0),
                          )}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50">
                  <CardHeader>
                    <CardTitle className="text-gray-300">Liquidation Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={200}>
                      <PieChart>
                        <Pie
                          data={[
                            {
                              name: "Long Liquidations",
                              value: (data.liquidations || []).reduce((sum, item) => sum + item.longLiquidations, 0),
                            },
                            {
                              name: "Short Liquidations",
                              value: (data.liquidations || []).reduce((sum, item) => sum + item.shortLiquidations, 0),
                            },
                          ]}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          <Cell fill="#EF4444" />
                          <Cell fill="#10B981" />
                        </Pie>
                        <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Volatility Tab */}
            <TabsContent value="volatility" className="space-y-6">
              <Card className="bg-gray-800/50">
                <CardHeader>
                  <CardTitle className="flex items-center text-gray-300">
                    <Activity className="h-5 w-5 mr-2" />
                    Volatility Surface
                  </CardTitle>
                  <CardDescription className="text-gray-400">
                    Implied volatility across different strikes and expiries
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {(data.volatilitySurface || []).map((surface) => (
                      <div key={surface.expiry}>
                        <h4 className="font-medium mb-3 text-gray-200">{surface.expiry} Expiry</h4>
                        <ResponsiveContainer width="100%" height={200}>
                          <LineChart data={surface.data || []}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#666" />
                            <XAxis dataKey="strike" stroke="#666" />
                            <YAxis tickFormatter={formatPercentage} stroke="#666" />
                            <Tooltip formatter={(value) => [formatPercentage(Number(value)), "IV"]} />
                            <Legend />
                            <Line type="monotone" dataKey="callIV" stroke="#3B82F6" name="Call IV" />
                            <Line type="monotone" dataKey="putIV" stroke="#EF4444" name="Put IV" />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gray-800/50">
                  <CardHeader>
                    <CardTitle className="text-gray-300">Historical Volatility</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={data.timeSeries || []}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#666" />
                        <XAxis dataKey="date" stroke="#666" />
                        <YAxis tickFormatter={formatPercentage} stroke="#666" />
                        <Tooltip formatter={(value) => [formatPercentage(Number(value)), "Volatility"]} />
                        <Area type="monotone" dataKey="volatility" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.3} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/50">
                  <CardHeader>
                    <CardTitle className="text-gray-300">Volatility Metrics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Current IV</span>
                        <span className="font-medium text-gray-200">
                          {formatPercentage(data.options.impliedVolatility)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">30D Realized Vol</span>
                        <span className="font-medium text-gray-200">
                          {formatPercentage(
                            (data.timeSeries || []).slice(-30).reduce((sum, item) => sum + item.volatility, 0) / 30,
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Vol of Vol</span>
                        <span className="font-medium text-gray-200">
                          {formatPercentage(
                            Math.sqrt(
                              (data.timeSeries || []).slice(-30).reduce((sum, item, index, arr) => {
                                if (index === 0) return 0
                                const change = item.volatility - arr[index - 1].volatility
                                return sum + change * change
                              }, 0) / 29,
                            ),
                          )}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </FluidContainer>
    </div>
  )
}
