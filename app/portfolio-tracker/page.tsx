"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Navigation } from "@/components/navigation"
import {
  ArrowLeft,
  TrendingUp,
  DollarSign,
  PieChart,
  BarChart3,
  Plus,
  Search,
  Download,
  RefreshCw,
  Eye,
  Edit,
  Trash2,
  Target,
  Activity,
  Wallet,
  Clock,
  Star,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Loader2,
} from "lucide-react"
import Link from "next/link"
import { getPortfolioData } from "@/lib/api/market-data"

// Sample holdings for demo - in real app this would come from user data
const SAMPLE_HOLDINGS = [
  { symbol: "BTC", amount: 2.5, avgPrice: 28500 },
  { symbol: "ETH", amount: 18.5, avgPrice: 1850 },
  { symbol: "SOL", amount: 450, avgPrice: 45 },
  { symbol: "ADA", amount: 12500, avgPrice: 0.35 },
  { symbol: "MATIC", amount: 8500, avgPrice: 0.85 },
  { symbol: "AVAX", amount: 185, avgPrice: 22.5 },
]

export default function PortfolioTrackerPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("value")
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [showAddHolding, setShowAddHolding] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Portfolio data state
  const [portfolioData, setPortfolioData] = useState<any>(null)
  const [newHolding, setNewHolding] = useState({
    symbol: "",
    quantity: "",
    avgPrice: "",
  })

  // Load portfolio data
  useEffect(() => {
    loadPortfolioData()
  }, [])

  // Auto-refresh functionality
  useEffect(() => {
    const interval = setInterval(() => {
      loadPortfolioData()
    }, 30000) // 30 seconds

    return () => clearInterval(interval)
  }, [])

  const loadPortfolioData = async () => {
    try {
      setError(null)
      const data = await getPortfolioData(SAMPLE_HOLDINGS)
      setPortfolioData(data)
    } catch (error) {
      console.error("Error loading portfolio data:", error)
      setError("Failed to load portfolio data. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleRefresh = () => {
    setIsRefreshing(true)
    loadPortfolioData().finally(() => {
      setTimeout(() => {
        setIsRefreshing(false)
      }, 1000)
    })
  }

  const handleAddHolding = () => {
    if (newHolding.symbol && newHolding.quantity && newHolding.avgPrice) {
      // Add new holding logic here
      setNewHolding({ symbol: "", quantity: "", avgPrice: "" })
      setShowAddHolding(false)
    }
  }

  const getColorClasses = (color: string) => {
    const colors = {
      orange: "text-orange-400 bg-orange-500/10 border-orange-500/20",
      blue: "text-blue-400 bg-blue-500/10 border-blue-500/20",
      purple: "text-purple-400 bg-purple-500/10 border-purple-500/20",
      cyan: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
      indigo: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
      red: "text-red-400 bg-red-500/10 border-red-500/20",
    }
    return colors[color as keyof typeof colors] || colors.orange
  }

  const filteredHoldings =
    portfolioData?.holdings
      ?.filter(
        (holding: any) =>
          holding.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
          holding.name.toLowerCase().includes(searchTerm.toLowerCase()),
      )
      .sort((a: any, b: any) => {
        switch (sortBy) {
          case "value":
            return b.value - a.value
          case "profit":
            return b.profit - a.profit
          case "change24h":
            return b.change24h - a.change24h
          default:
            return 0
        }
      }) || []

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
          <span className="text-white">Loading portfolio data...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

      <Navigation />

      <main className="relative py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-white flex items-center">
                  <PieChart className="w-8 h-8 mr-3 text-cyan-400" />
                  Portfolio Tracker
                </h1>
                <p className="text-slate-400">Real-time portfolio monitoring and analysis</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                onClick={handleRefresh}
                variant="outline"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 bg-transparent"
                disabled={isRefreshing}
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
                Refresh
              </Button>
              <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
              <p className="text-red-400">{error}</p>
            </div>
          )}

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="bg-slate-900/50 border-slate-700/50">
              <TabsTrigger
                value="overview"
                className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
              >
                Overview
              </TabsTrigger>
              <TabsTrigger
                value="holdings"
                className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
              >
                Holdings
              </TabsTrigger>
              <TabsTrigger
                value="performance"
                className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
              >
                Performance
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Portfolio Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Wallet className="w-8 h-8 text-green-400" />
                      <ArrowUpRight className="w-4 h-4 text-green-400" />
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">
                      ${portfolioData?.totalValue?.toLocaleString() || "0"}
                    </div>
                    <div className="text-slate-400 text-sm">Total Portfolio Value</div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <TrendingUp className="w-8 h-8 text-cyan-400" />
                      <div
                        className={`flex items-center text-sm ${
                          (portfolioData?.totalProfit || 0) >= 0 ? "text-green-400" : "text-red-400"
                        }`}
                      >
                        {(portfolioData?.totalProfit || 0) >= 0 ? (
                          <ArrowUpRight className="w-4 h-4" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4" />
                        )}
                        {portfolioData?.totalProfitPercent?.toFixed(2) || 0}%
                      </div>
                    </div>
                    <div
                      className={`text-2xl font-bold mb-1 ${
                        (portfolioData?.totalProfit || 0) >= 0 ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {(portfolioData?.totalProfit || 0) >= 0 ? "+" : ""}$
                      {Math.abs(portfolioData?.totalProfit || 0).toLocaleString()}
                    </div>
                    <div className="text-slate-400 text-sm">Total P&L</div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Target className="w-8 h-8 text-purple-400" />
                      <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">
                        {portfolioData?.holdings?.length || 0} Assets
                      </Badge>
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">
                      ${portfolioData?.totalCost?.toLocaleString() || "0"}
                    </div>
                    <div className="text-slate-400 text-sm">Total Invested</div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <DollarSign className="w-8 h-8 text-blue-400" />
                      <Activity className="w-4 h-4 text-blue-400" />
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">{portfolioData?.holdings?.length || 0}</div>
                    <div className="text-slate-400 text-sm">Active Holdings</div>
                  </CardContent>
                </Card>
              </div>

              {/* Top Holdings */}
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Star className="w-5 h-5 mr-2 text-cyan-400" />
                    Top Holdings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {portfolioData?.holdings?.slice(0, 5).map((holding: any, index: number) => (
                      <div
                        key={holding.symbol}
                        className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold bg-orange-500/20 text-orange-400">
                            {holding.symbol.slice(0, 2)}
                          </div>
                          <div>
                            <div className="text-white font-medium">{holding.symbol}</div>
                            <div className="text-slate-400 text-sm">{holding.name}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-white font-medium">${holding.value?.toLocaleString()}</div>
                          <div
                            className={`text-sm ${(holding.change24h || 0) >= 0 ? "text-green-400" : "text-red-400"}`}
                          >
                            {(holding.change24h || 0) >= 0 ? "+" : ""}
                            {(holding.change24h || 0).toFixed(2)}%
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-slate-400 text-sm">
                            {((holding.value / portfolioData.totalValue) * 100).toFixed(1)}%
                          </div>
                          <div className="w-16 h-2 bg-slate-700 rounded-full mt-1">
                            <div
                              className="h-full bg-cyan-500 rounded-full"
                              style={{ width: `${Math.min((holding.value / portfolioData.totalValue) * 100, 100)}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Holdings Tab */}
            <TabsContent value="holdings" className="space-y-6">
              {/* Controls */}
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <Input
                      placeholder="Search holdings..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-slate-800/50 border-slate-700 text-white w-64"
                    />
                  </div>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-40 bg-slate-800/50 border-slate-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      <SelectItem value="value">Sort by Value</SelectItem>
                      <SelectItem value="profit">Sort by P&L</SelectItem>
                      <SelectItem value="change24h">Sort by 24h Change</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  onClick={() => setShowAddHolding(true)}
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Holding
                </Button>
              </div>

              {/* Holdings Table */}
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b border-slate-700">
                        <tr className="text-slate-400 text-sm">
                          <th className="text-left p-4">Asset</th>
                          <th className="text-right p-4">Quantity</th>
                          <th className="text-right p-4">Avg Price</th>
                          <th className="text-right p-4">Current Price</th>
                          <th className="text-right p-4">Value</th>
                          <th className="text-right p-4">24h Change</th>
                          <th className="text-right p-4">P&L</th>
                          <th className="text-right p-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredHoldings.map((holding: any) => (
                          <tr key={holding.symbol} className="border-b border-slate-800/50 hover:bg-slate-800/30">
                            <td className="p-4">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold bg-orange-500/20 text-orange-400">
                                  {holding.symbol.slice(0, 2)}
                                </div>
                                <div>
                                  <div className="text-white font-medium">{holding.symbol}</div>
                                  <div className="text-slate-400 text-xs">{holding.name}</div>
                                </div>
                              </div>
                            </td>
                            <td className="text-right p-4 text-white">{holding.amount?.toLocaleString()}</td>
                            <td className="text-right p-4 text-slate-300">${holding.avgPrice?.toLocaleString()}</td>
                            <td className="text-right p-4 text-white">${holding.currentPrice?.toLocaleString()}</td>
                            <td className="text-right p-4 text-white font-medium">
                              ${holding.value?.toLocaleString()}
                            </td>
                            <td
                              className={`text-right p-4 ${
                                (holding.change24h || 0) >= 0 ? "text-green-400" : "text-red-400"
                              }`}
                            >
                              {(holding.change24h || 0) >= 0 ? "+" : ""}
                              {(holding.change24h || 0).toFixed(2)}%
                            </td>
                            <td
                              className={`text-right p-4 ${(holding.profit || 0) >= 0 ? "text-green-400" : "text-red-400"}`}
                            >
                              {(holding.profit || 0) >= 0 ? "+" : ""}${Math.abs(holding.profit || 0).toLocaleString()}
                              <div className="text-xs">
                                ({(holding.profit || 0) >= 0 ? "+" : ""}
                                {(holding.profitPercent || 0).toFixed(1)}%)
                              </div>
                            </td>
                            <td className="text-right p-4">
                              <div className="flex items-center justify-end space-x-2">
                                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="text-slate-400 hover:text-red-400">
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* Add Holding Modal */}
              {showAddHolding && (
                <Card className="bg-slate-900/50 backdrop-blur-xl border-cyan-500/20">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center justify-between">
                      <span>Add New Holding</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowAddHolding(false)}
                        className="text-slate-400 hover:text-white"
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="symbol" className="text-slate-300">
                          Symbol
                        </Label>
                        <Input
                          id="symbol"
                          placeholder="e.g., BTC"
                          value={newHolding.symbol}
                          onChange={(e) => setNewHolding({ ...newHolding, symbol: e.target.value })}
                          className="bg-slate-800/50 border-slate-700 text-white"
                        />
                      </div>
                      <div>
                        <Label htmlFor="quantity" className="text-slate-300">
                          Quantity
                        </Label>
                        <Input
                          id="quantity"
                          type="number"
                          placeholder="0.00"
                          value={newHolding.quantity}
                          onChange={(e) => setNewHolding({ ...newHolding, quantity: e.target.value })}
                          className="bg-slate-800/50 border-slate-700 text-white"
                        />
                      </div>
                      <div>
                        <Label htmlFor="avgPrice" className="text-slate-300">
                          Average Price
                        </Label>
                        <Input
                          id="avgPrice"
                          type="number"
                          placeholder="0.00"
                          value={newHolding.avgPrice}
                          onChange={(e) => setNewHolding({ ...newHolding, avgPrice: e.target.value })}
                          className="bg-slate-800/50 border-slate-700 text-white"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end space-x-3">
                      <Button
                        variant="outline"
                        onClick={() => setShowAddHolding(false)}
                        className="border-slate-600 text-slate-300 hover:bg-slate-800"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={handleAddHolding}
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
                      >
                        Add Holding
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Performance Tab */}
            <TabsContent value="performance" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Clock className="w-6 h-6 text-cyan-400" />
                      <div className="text-green-400 text-sm">+2.4%</div>
                    </div>
                    <div className="text-xl font-bold mb-1 text-green-400">
                      +${Math.abs(portfolioData?.totalProfit || 0).toLocaleString()}
                    </div>
                    <div className="text-slate-400 text-sm">All Time</div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <BarChart3 className="w-6 h-6 text-green-400" />
                      <div className="text-green-400 text-sm">89.3%</div>
                    </div>
                    <div className="text-xl font-bold mb-1 text-green-400">2.14</div>
                    <div className="text-slate-400 text-sm">Sharpe Ratio</div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <Target className="w-6 h-6 text-red-400" />
                      <div className="text-red-400 text-sm">Max</div>
                    </div>
                    <div className="text-xl font-bold mb-1 text-red-400">-4.2%</div>
                    <div className="text-slate-400 text-sm">Drawdown</div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2 text-cyan-400" />
                    Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-cyan-400 mb-2">2.14</div>
                      <div className="text-slate-400">Sharpe Ratio</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-400 mb-2">89.3%</div>
                      <div className="text-slate-400">Win Rate</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-red-400 mb-2">-4.2%</div>
                      <div className="text-slate-400">Max Drawdown</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
