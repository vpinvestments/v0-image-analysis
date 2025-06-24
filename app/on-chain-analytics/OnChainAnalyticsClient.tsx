"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Shield,
  Coins,
  Database,
  AlertTriangle,
  CheckCircle,
  ExternalLink,
  RefreshCw,
} from "lucide-react"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

interface OnChainMetrics {
  network: string
  transactions24h: number
  activeAddresses: number
  hashRate?: string
  difficulty?: string
  blockTime: number
  fees: {
    average: number
    median: number
    high: number
  }
  tvl?: number
  dexVolume24h?: number
  nftVolume24h?: number
  stakingRatio?: number
  validatorCount?: number
  exchangeInflows: number
  exchangeOutflows: number
  whaleTransactions: number
  socialSentiment: number
  networkValue: number
  realizedCap?: number
  mvrv?: number
  dormancy?: number
}

interface DeFiProtocol {
  name: string
  tvl: number
  change24h: number
  category: string
  chain: string
}

interface WhaleTransaction {
  hash: string
  value: number
  from: string
  to: string
  timestamp: number
  type: "exchange_deposit" | "exchange_withdrawal" | "whale_to_whale" | "unknown"
}

interface AnalyticsData {
  networks: OnChainMetrics[]
  defiProtocols: DeFiProtocol[]
  whaleTransactions: WhaleTransaction[]
  totalTVL: number
  totalDEXVolume: number
  totalNFTVolume: number
  fearGreedIndex: number
  lastUpdated: number
}

const NETWORK_COLORS = {
  bitcoin: "#F7931A",
  ethereum: "#627EEA",
  binance: "#F3BA2F",
  solana: "#9945FF",
  polygon: "#8247E5",
}

const NETWORK_NAMES = {
  bitcoin: "Bitcoin",
  ethereum: "Ethereum",
  binance: "BNB Chain",
  solana: "Solana",
  polygon: "Polygon",
}

export default function OnChainAnalyticsClient() {
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [selectedNetwork, setSelectedNetwork] = useState<string>("all")
  const [loading, setLoading] = useState(true)
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date())
  const [autoRefresh, setAutoRefresh] = useState(true)

  const fetchData = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/on-chain-analytics?network=${selectedNetwork}`)
      if (!response.ok) throw new Error("Failed to fetch data")

      const result = await response.json()
      setData(result)
      setLastRefresh(new Date())
    } catch (error) {
      console.error("Error fetching on-chain data:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [selectedNetwork])

  useEffect(() => {
    if (!autoRefresh) return

    const interval = setInterval(() => {
      fetchData()
    }, 30000) // Refresh every 30 seconds

    return () => clearInterval(interval)
  }, [autoRefresh, selectedNetwork])

  // Converts large numbers to a compact K/M/B/T format, returns an em-dash for invalid inputs
  const formatNumber = (value?: number, decimals = 0) => {
    if (value === undefined || value === null || !Number.isFinite(value)) {
      return "—"
    }
    const num = value
    if (num >= 1e12) return `${(num / 1e12).toFixed(decimals)}T`
    if (num >= 1e9) return `${(num / 1e9).toFixed(decimals)}B`
    if (num >= 1e6) return `${(num / 1e6).toFixed(decimals)}M`
    if (num >= 1e3) return `${(num / 1e3).toFixed(decimals)}K`
    return num.toFixed(decimals)
  }

  const formatCurrency = (value?: number, decimals = 2) => {
    if (value === undefined || value === null || !Number.isFinite(value)) {
      return "—"
    }
    return `$${formatNumber(value, decimals)}`
  }

  const safeFixed = (value?: number, decimals = 2) =>
    value !== undefined && value !== null && Number.isFinite(value) ? value.toFixed(decimals) : "—"

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const getTransactionTypeColor = (type: WhaleTransaction["type"]) => {
    switch (type) {
      case "exchange_deposit":
        return "bg-red-100 text-red-800"
      case "exchange_withdrawal":
        return "bg-green-100 text-green-800"
      case "whale_to_whale":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTransactionTypeLabel = (type: WhaleTransaction["type"]) => {
    switch (type) {
      case "exchange_deposit":
        return "Exchange Deposit"
      case "exchange_withdrawal":
        return "Exchange Withdrawal"
      case "whale_to_whale":
        return "Whale Transfer"
      default:
        return "Unknown"
    }
  }

  const getFearGreedColor = (index = 0) => {
    if (index >= 75) return "text-green-600"
    if (index >= 55) return "text-yellow-600"
    if (index >= 35) return "text-orange-600"
    return "text-red-600"
  }

  const getFearGreedLabel = (index = 0) => {
    if (index >= 75) return "Extreme Greed"
    if (index >= 55) return "Greed"
    if (index >= 45) return "Neutral"
    if (index >= 25) return "Fear"
    return "Extreme Fear"
  }

  // Generate chart data
  const generateChartData = () => {
    const days = 7
    const chartData = []

    for (let i = days; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)

      chartData.push({
        date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        transactions: 1200000 + Math.random() * 400000,
        activeAddresses: 450000 + Math.random() * 100000,
        fees: 20 + Math.random() * 15,
        tvl: 45000000000 + Math.random() * 5000000000,
      })
    }

    return chartData
  }

  const chartData = generateChartData()

  if (loading && !data) {
    // -------------------------------------------------------------------
    // Handle both API response shapes:
    //  • { networks: [...] }              (when ?network=all)
    //  • { network: { … } }              (when ?network=bitcoin etc.)
    // -------------------------------------------------------------------
    const networksArray: OnChainMetrics[] =
      (data as any)?.networks ?? ((data as any)?.network ? [(data as any).network as OnChainMetrics] : [])

    const defiProtocolsArray: DeFiProtocol[] = (data as any)?.defiProtocols ?? []

    const whaleTxArray: WhaleTransaction[] = (data as any)?.whaleTransactions ?? []
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading on-chain analytics...</p>
        </div>
      </div>
    )
  }

  // -------------------------------------------------------------------
  // Handle both API response shapes:
  //  • { networks: [...] }              (when ?network=all)
  //  • { network: { … } }              (when ?network=bitcoin etc.)
  // -------------------------------------------------------------------
  const networksArray: OnChainMetrics[] =
    (data as any)?.networks ?? ((data as any)?.network ? [(data as any).network as OnChainMetrics] : [])

  const defiProtocolsArray: DeFiProtocol[] = (data as any)?.defiProtocols ?? []

  const whaleTxArray: WhaleTransaction[] = (data as any)?.whaleTransactions ?? []

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="w-full px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">On-Chain Analytics</h1>
              <p className="text-gray-600">Comprehensive blockchain metrics and network analysis</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <div
                  className={`w-2 h-2 rounded-full ${autoRefresh ? "bg-green-500 animate-pulse" : "bg-gray-400"}`}
                ></div>
                <span>Last updated: {lastRefresh.toLocaleTimeString()}</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAutoRefresh(!autoRefresh)}
                className={autoRefresh ? "border-green-500 text-green-600" : ""}
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${autoRefresh ? "animate-spin" : ""}`} />
                {autoRefresh ? "Auto" : "Manual"}
              </Button>
              <Button variant="outline" size="sm" onClick={fetchData} disabled={loading}>
                <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Network Selector */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedNetwork === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedNetwork("all")}
            >
              All Networks
            </Button>
            {Object.entries(NETWORK_NAMES).map(([key, name]) => (
              <Button
                key={key}
                variant={selectedNetwork === key ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedNetwork(key)}
                className="flex items-center space-x-2"
              >
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: NETWORK_COLORS[key as keyof typeof NETWORK_COLORS] }}
                ></div>
                <span>{name}</span>
              </Button>
            ))}
          </div>
        </div>

        {data && (
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="defi">DeFi Analytics</TabsTrigger>
              <TabsTrigger value="whales">Whale Tracking</TabsTrigger>
              <TabsTrigger value="network">Network Health</TabsTrigger>
              <TabsTrigger value="sentiment">Market Sentiment</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Global Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Total TVL</CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{formatCurrency(data.totalTVL)}</div>
                    <p className="text-xs text-muted-foreground">
                      <TrendingUp className="inline h-3 w-3 mr-1" />
                      +2.5% from yesterday
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">DEX Volume (24h)</CardTitle>
                    <BarChart3 className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{formatCurrency(data.totalDEXVolume)}</div>
                    <p className="text-xs text-muted-foreground">
                      <TrendingDown className="inline h-3 w-3 mr-1" />
                      -1.2% from yesterday
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">NFT Volume (24h)</CardTitle>
                    <Coins className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{formatCurrency(data.totalNFTVolume)}</div>
                    <p className="text-xs text-muted-foreground">
                      <TrendingUp className="inline h-3 w-3 mr-1" />
                      +8.7% from yesterday
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Fear & Greed Index</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className={`text-2xl font-bold ${getFearGreedColor(data.fearGreedIndex)}`}>
                      {data.fearGreedIndex}
                    </div>
                    <p className="text-xs text-muted-foreground">{getFearGreedLabel(data.fearGreedIndex)}</p>
                  </CardContent>
                </Card>
              </div>

              {/* Network Metrics */}
              {selectedNetwork === "all" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Network Activity (24h)</CardTitle>
                      <CardDescription>Transaction volume across major networks</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={networksArray}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis
                            dataKey="network"
                            tickFormatter={(value) => NETWORK_NAMES[value as keyof typeof NETWORK_NAMES]}
                          />
                          <YAxis tickFormatter={(value) => formatNumber(value)} />
                          <Tooltip
                            formatter={(value: number) => [formatNumber(value), "Transactions"]}
                            labelFormatter={(label) => NETWORK_NAMES[label as keyof typeof NETWORK_NAMES]}
                          />
                          <Bar dataKey="transactions24h" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Active Addresses</CardTitle>
                      <CardDescription>Daily active addresses by network</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="date" />
                          <YAxis tickFormatter={(value) => formatNumber(value)} />
                          <Tooltip formatter={(value: number) => [formatNumber(value), "Active Addresses"]} />
                          <Area
                            type="monotone"
                            dataKey="activeAddresses"
                            stroke="#10B981"
                            fill="#10B981"
                            fillOpacity={0.3}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Network Details Table */}
              <Card>
                <CardHeader>
                  <CardTitle>Network Overview</CardTitle>
                  <CardDescription>Key metrics for major blockchain networks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4">Network</th>
                          <th className="text-right py-3 px-4">Transactions (24h)</th>
                          <th className="text-right py-3 px-4">Active Addresses</th>
                          <th className="text-right py-3 px-4">Avg Fee</th>
                          <th className="text-right py-3 px-4">Block Time</th>
                          <th className="text-right py-3 px-4">Network Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        {networksArray.map((network) => (
                          <tr key={network.network} className="border-b hover:bg-gray-50">
                            <td className="py-3 px-4">
                              <div className="flex items-center space-x-3">
                                <div
                                  className="w-4 h-4 rounded-full"
                                  style={{
                                    backgroundColor: NETWORK_COLORS[network.network as keyof typeof NETWORK_COLORS],
                                  }}
                                ></div>
                                <span className="font-medium">
                                  {NETWORK_NAMES[network.network as keyof typeof NETWORK_NAMES]}
                                </span>
                              </div>
                            </td>
                            <td className="text-right py-3 px-4">{formatNumber(network.transactions24h)}</td>
                            <td className="text-right py-3 px-4">{formatNumber(network.activeAddresses)}</td>
                            <td className="text-right py-3 px-4">${safeFixed(network.fees?.average, 4)}</td>
                            <td className="text-right py-3 px-4">{safeFixed(network.blockTime, 1)}s</td>
                            <td className="text-right py-3 px-4">{formatCurrency(network.networkValue)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="defi" className="space-y-6">
              {/* DeFi Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Top DeFi Protocols by TVL</CardTitle>
                    <CardDescription>Total Value Locked in major protocols</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {defiProtocolsArray.slice(0, 8).map((protocol, index) => (
                        <div key={protocol.name} className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                              {index + 1}
                            </div>
                            <div>
                              <div className="font-medium">{protocol.name}</div>
                              <div className="text-sm text-gray-500 flex items-center space-x-2">
                                <Badge variant="secondary" className="text-xs">
                                  {protocol.category}
                                </Badge>
                                <span>{protocol.chain}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">{formatCurrency(protocol.tvl)}</div>
                            <div
                              className={`text-sm flex items-center ${protocol.change24h >= 0 ? "text-green-600" : "text-red-600"}`}
                            >
                              {protocol.change24h >= 0 ? (
                                <ArrowUpRight className="h-3 w-3 mr-1" />
                              ) : (
                                <ArrowDownRight className="h-3 w-3 mr-1" />
                              )}
                              {Math.abs(protocol.change24h).toFixed(2)}%
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>DeFi Categories</CardTitle>
                    <CardDescription>TVL distribution by protocol type</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={[
                            { name: "Lending", value: 15200, color: "#3B82F6" },
                            { name: "DEX", value: 12800, color: "#10B981" },
                            { name: "Staking", value: 15200, color: "#8B5CF6" },
                            { name: "CDP", value: 5800, color: "#F59E0B" },
                            { name: "Others", value: 3200, color: "#EF4444" },
                          ]}
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {[
                            { name: "Lending", value: 15200, color: "#3B82F6" },
                            { name: "DEX", value: 12800, color: "#10B981" },
                            { name: "Staking", value: 15200, color: "#8B5CF6" },
                            { name: "CDP", value: 5800, color: "#F59E0B" },
                            { name: "Others", value: 3200, color: "#EF4444" },
                          ].map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value: number) => [`$${formatNumber(value * 1000000)}`, "TVL"]} />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* TVL Trend */}
              <Card>
                <CardHeader>
                  <CardTitle>Total Value Locked Trend</CardTitle>
                  <CardDescription>7-day TVL movement across all protocols</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis tickFormatter={(value) => formatCurrency(value)} />
                      <Tooltip formatter={(value: number) => [formatCurrency(value), "TVL"]} />
                      <Line
                        type="monotone"
                        dataKey="tvl"
                        stroke="#8B5CF6"
                        strokeWidth={3}
                        dot={{ fill: "#8B5CF6", strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="whales" className="space-y-6">
              {/* Whale Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Large Transactions (24h)</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{whaleTxArray.length}</div>
                    <p className="text-xs text-muted-foreground">Transactions &gt; $1M</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Exchange Inflows</CardTitle>
                    <ArrowDownRight className="h-4 w-4 text-red-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-red-600">
                      {formatCurrency(networksArray.reduce((sum, n) => sum + n.exchangeInflows, 0))}
                    </div>
                    <p className="text-xs text-muted-foreground">Potential selling pressure</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Exchange Outflows</CardTitle>
                    <ArrowUpRight className="h-4 w-4 text-green-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(networksArray.reduce((sum, n) => sum + n.exchangeOutflows, 0))}
                    </div>
                    <p className="text-xs text-muted-foreground">Potential accumulation</p>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Whale Transactions */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Large Transactions</CardTitle>
                  <CardDescription>Transactions over $1M in the last 24 hours</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {whaleTxArray.slice(0, 10).map((tx) => (
                      <div
                        key={tx.hash}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="flex flex-col">
                            <div className="flex items-center space-x-2">
                              <Badge className={getTransactionTypeColor(tx.type)}>
                                {getTransactionTypeLabel(tx.type)}
                              </Badge>
                              <span className="text-sm text-gray-500">
                                {new Date(tx.timestamp).toLocaleTimeString()}
                              </span>
                            </div>
                            <div className="text-sm text-gray-600 mt-1">
                              {formatAddress(tx.from)} → {formatAddress(tx.to)}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-lg">{formatCurrency(tx.value)}</div>
                          <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-800">
                            <ExternalLink className="h-3 w-3 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="network" className="space-y-6">
              {/* Network Health Indicators */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Network Uptime</CardTitle>
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">99.98%</div>
                    <p className="text-xs text-muted-foreground">Last 30 days</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Avg Block Time</CardTitle>
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {selectedNetwork === "all"
                        ? "—"
                        : `${safeFixed(networksArray.find((n) => n.network === selectedNetwork)?.blockTime, 1)}s`}
                    </div>
                    <p className="text-xs text-muted-foreground">Network average</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Network Security</CardTitle>
                    <Shield className="h-4 w-4 text-green-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">High</div>
                    <p className="text-xs text-muted-foreground">Decentralization score</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Congestion Level</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-yellow-600">Medium</div>
                    <p className="text-xs text-muted-foreground">Current network load</p>
                  </CardContent>
                </Card>
              </div>

              {/* Fee Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle>Transaction Fee Analysis</CardTitle>
                  <CardDescription>7-day fee trends across networks</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis tickFormatter={(value) => `$${value.toFixed(2)}`} />
                      <Tooltip formatter={(value: number) => [`$${value.toFixed(4)}`, "Avg Fee"]} />
                      <Line
                        type="monotone"
                        dataKey="fees"
                        stroke="#F59E0B"
                        strokeWidth={3}
                        dot={{ fill: "#F59E0B", strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="sentiment" className="space-y-6">
              {/* Sentiment Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Fear & Greed Index</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className={`text-3xl font-bold ${getFearGreedColor(data.fearGreedIndex)}`}>
                      {data.fearGreedIndex}
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">{getFearGreedLabel(data.fearGreedIndex)}</p>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                      <div
                        className={`h-2 rounded-full ${
                          data.fearGreedIndex >= 75
                            ? "bg-green-500"
                            : data.fearGreedIndex >= 55
                              ? "bg-yellow-500"
                              : data.fearGreedIndex >= 35
                                ? "bg-orange-500"
                                : "bg-red-500"
                        }`}
                        style={{ width: `${data.fearGreedIndex}%` }}
                      ></div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Social Sentiment</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-blue-600">72%</div>
                    <p className="text-sm text-muted-foreground mt-2">Positive mentions</p>
                    <div className="flex items-center space-x-2 mt-3">
                      <Badge variant="secondary">Twitter</Badge>
                      <Badge variant="secondary">Reddit</Badge>
                      <Badge variant="secondary">News</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Developer Activity</CardTitle>
                    <Database className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-green-600">High</div>
                    <p className="text-sm text-muted-foreground mt-2">GitHub commits (7d)</p>
                    <div className="text-sm text-gray-600 mt-2">2,847 commits across top projects</div>
                  </CardContent>
                </Card>
              </div>

              {/* Sentiment Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Sentiment Sources</CardTitle>
                    <CardDescription>Breakdown by data source</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { source: "Twitter/X", sentiment: 68, volume: 15420 },
                        { source: "Reddit", sentiment: 74, volume: 8930 },
                        { source: "News Articles", sentiment: 71, volume: 2340 },
                        { source: "Telegram", sentiment: 76, volume: 12100 },
                        { source: "Discord", sentiment: 69, volume: 5670 },
                      ].map((item) => (
                        <div key={item.source} className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">{item.source}</div>
                            <div className="text-sm text-gray-500">{formatNumber(item.volume)} mentions</div>
                          </div>
                          <div className="text-right">
                            <div className={`font-bold ${getFearGreedColor(item.sentiment)}`}>{item.sentiment}%</div>
                            <div className="w-20 bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${
                                  item.sentiment >= 70
                                    ? "bg-green-500"
                                    : item.sentiment >= 50
                                      ? "bg-yellow-500"
                                      : "bg-red-500"
                                }`}
                                style={{ width: `${item.sentiment}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Market Indicators</CardTitle>
                    <CardDescription>Technical and fundamental signals</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { indicator: "RSI (14)", value: 58, status: "Neutral" },
                        { indicator: "MACD", value: 0.12, status: "Bullish" },
                        { indicator: "Moving Avg (50)", value: 1.05, status: "Above" },
                        { indicator: "Volume Profile", value: 0.85, status: "High" },
                        { indicator: "Funding Rates", value: 0.02, status: "Positive" },
                      ].map((item) => (
                        <div key={item.indicator} className="flex items-center justify-between">
                          <div className="font-medium">{item.indicator}</div>
                          <div className="flex items-center space-x-2">
                            <Badge
                              variant={
                                item.status === "Bullish" ||
                                item.status === "High" ||
                                item.status === "Above" ||
                                item.status === "Positive"
                                  ? "default"
                                  : item.status === "Neutral"
                                    ? "secondary"
                                    : "destructive"
                              }
                            >
                              {item.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  )
}
