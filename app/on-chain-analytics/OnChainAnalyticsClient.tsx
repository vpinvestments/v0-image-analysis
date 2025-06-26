"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  BarChart3,
  Database,
  AlertTriangle,
  RefreshCw,
  Zap,
  Target,
  Globe,
  Layers,
  PieChart,
  Wallet,
  Lock,
  TrendingUpIcon,
  Flame,
  Award,
  Gauge,
} from "lucide-react"
import {
  LineChart as RechartsLineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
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
  liquidations24h?: number
  openInterest?: number
  fundingRate?: number
  longShortRatio?: number
  gasUsage?: number
  bridgeVolume?: number
  defiTvlChange?: number
  activeContracts?: number
  newAddresses24h?: number
  tokenTransfers?: number
}

interface DeFiProtocol {
  name: string
  tvl: number
  change24h: number
  category: string
  chain: string
  volume24h?: number
  users24h?: number
  fees24h?: number
  yield?: number
}

interface WhaleTransaction {
  hash: string
  value: number
  from: string
  to: string
  timestamp: number
  type: "exchange_deposit" | "exchange_withdrawal" | "whale_to_whale" | "unknown"
  token?: string
  gasUsed?: number
  blockchain: string // Add this field
}

interface LiquidationData {
  exchange: string
  amount: number
  side: "long" | "short"
  timestamp: number
  symbol: string
}

interface SocialMetrics {
  platform: string
  mentions: number
  sentiment: number
  engagement: number
  influencerScore: number
}

interface GovernanceData {
  protocol: string
  activeProposals: number
  votingPower: number
  participation: number
  treasuryValue: number
}

interface AnalyticsData {
  networks: OnChainMetrics[]
  defiProtocols: DeFiProtocol[]
  whaleTransactions: WhaleTransaction[]
  liquidations: LiquidationData[]
  socialMetrics: SocialMetrics[]
  governance: GovernanceData[]
  totalTVL: number
  totalDEXVolume: number
  totalNFTVolume: number
  fearGreedIndex: number
  lastUpdated: number
  marketCap: number
  volume24h: number
  dominance: number
  volatilityIndex: number
  correlationBTC: number
  institutionalFlow: number
  retailFlow: number
  derivativesVolume: number
  optionsVolume: number
  futuresOI: number
  perpetualFunding: number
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

const getBlockchainExplorerUrl = (hash: string, blockchain: string) => {
  const explorers = {
    bitcoin: `https://blockstream.info/tx/${hash}`,
    ethereum: `https://etherscan.io/tx/${hash}`,
    binance: `https://bscscan.io/tx/${hash}`,
    solana: `https://solscan.io/tx/${hash}`,
    polygon: `https://polygonscan.io/tx/${hash}`,
  }

  return explorers[blockchain as keyof typeof explorers] || `https://etherscan.io/tx/${hash}`
}

export default function OnChainAnalyticsClient() {
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [selectedNetwork, setSelectedNetwork] = useState<string>("all")
  const [loading, setLoading] = useState(true)
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date())
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [animationKey, setAnimationKey] = useState(0)
  const [isStreaming, setIsStreaming] = useState(false)

  const fetchData = async () => {
    try {
      setLoading(true)
      setIsStreaming(true)
      const response = await fetch(`/api/on-chain-analytics?network=${selectedNetwork}`)
      if (!response.ok) throw new Error("Failed to fetch data")

      const result = await response.json()

      // Add comprehensive mock data
      const enhancedResult = {
        ...result,
        liquidations: generateLiquidations(),
        socialMetrics: generateSocialMetrics(),
        governance: generateGovernanceData(),
        whaleTransactions: (result.whaleTransactions || []).map((tx: any) => ({
          ...tx,
          blockchain: ["ethereum", "bitcoin", "binance", "solana", "polygon"][Math.floor(Math.random() * 5)],
        })),
        marketCap: 2400000000000 + Math.random() * 200000000000,
        volume24h: 85000000000 + Math.random() * 15000000000,
        dominance: 52.5 + Math.random() * 5,
        volatilityIndex: 65 + Math.random() * 20,
        correlationBTC: 0.85 + Math.random() * 0.1,
        institutionalFlow: 2500000000 + Math.random() * 500000000,
        retailFlow: 850000000 + Math.random() * 200000000,
        derivativesVolume: 125000000000 + Math.random() * 25000000000,
        optionsVolume: 8500000000 + Math.random() * 2000000000,
        futuresOI: 45000000000 + Math.random() * 10000000000,
        perpetualFunding: 0.0125 + Math.random() * 0.01,
      }

      setData(enhancedResult)
      setLastRefresh(new Date())
      setAnimationKey((prev) => prev + 1)
    } catch (error) {
      console.error("Error fetching on-chain data:", error)
    } finally {
      setLoading(false)
      setTimeout(() => setIsStreaming(false), 1000)
    }
  }

  const generateLiquidations = (): LiquidationData[] => {
    const exchanges = ["Binance", "Bybit", "OKX", "Deribit", "FTX"]
    const symbols = ["BTC", "ETH", "SOL", "BNB", "ADA"]
    const liquidations: LiquidationData[] = []

    for (let i = 0; i < 15; i++) {
      liquidations.push({
        exchange: exchanges[Math.floor(Math.random() * exchanges.length)],
        amount: 50000 + Math.random() * 2000000,
        side: Math.random() > 0.5 ? "long" : "short",
        timestamp: Date.now() - Math.floor(Math.random() * 86400000),
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
      })
    }

    return liquidations.sort((a, b) => b.timestamp - a.timestamp)
  }

  const generateSocialMetrics = (): SocialMetrics[] => {
    return [
      {
        platform: "Twitter/X",
        mentions: 45000 + Math.random() * 15000,
        sentiment: 0.68 + Math.random() * 0.2,
        engagement: 0.85 + Math.random() * 0.1,
        influencerScore: 0.72 + Math.random() * 0.15,
      },
      {
        platform: "Reddit",
        mentions: 28000 + Math.random() * 8000,
        sentiment: 0.74 + Math.random() * 0.15,
        engagement: 0.91 + Math.random() * 0.08,
        influencerScore: 0.68 + Math.random() * 0.12,
      },
      {
        platform: "Telegram",
        mentions: 35000 + Math.random() * 12000,
        sentiment: 0.71 + Math.random() * 0.18,
        engagement: 0.78 + Math.random() * 0.12,
        influencerScore: 0.75 + Math.random() * 0.1,
      },
      {
        platform: "Discord",
        mentions: 18000 + Math.random() * 6000,
        sentiment: 0.69 + Math.random() * 0.16,
        engagement: 0.88 + Math.random() * 0.09,
        influencerScore: 0.71 + Math.random() * 0.13,
      },
    ]
  }

  const generateGovernanceData = (): GovernanceData[] => {
    return [
      {
        protocol: "Uniswap",
        activeProposals: 3,
        votingPower: 0.45,
        participation: 0.28,
        treasuryValue: 2800000000,
      },
      {
        protocol: "Compound",
        activeProposals: 2,
        votingPower: 0.52,
        participation: 0.34,
        treasuryValue: 1200000000,
      },
      {
        protocol: "Aave",
        activeProposals: 4,
        votingPower: 0.48,
        participation: 0.31,
        treasuryValue: 1800000000,
      },
      {
        protocol: "MakerDAO",
        activeProposals: 5,
        votingPower: 0.41,
        participation: 0.39,
        treasuryValue: 3200000000,
      },
    ]
  }

  useEffect(() => {
    fetchData()
  }, [selectedNetwork])

  useEffect(() => {
    if (!autoRefresh) return

    const interval = setInterval(() => {
      fetchData()
    }, 15000) // Refresh every 15 seconds for more real-time feel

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

  const getPercentageColor = (value: number) => {
    if (value > 0) return "text-green-600"
    if (value < 0) return "text-red-600"
    return "text-gray-600"
  }

  // Generate comprehensive chart data
  const generateChartData = () => {
    const days = 30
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
        volume: 85000000000 + Math.random() * 15000000000,
        liquidations: 250000000 + Math.random() * 100000000,
        socialSentiment: 0.6 + Math.random() * 0.3,
        institutionalFlow: 2000000000 + Math.random() * 1000000000,
        retailFlow: 800000000 + Math.random() * 400000000,
      })
    }

    return chartData
  }

  const chartData = generateChartData()

  if (loading && !data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto mb-4"></div>
            <div
              className="absolute inset-0 rounded-full h-16 w-16 border-4 border-transparent border-r-purple-400 animate-spin mx-auto"
              style={{ animationDirection: "reverse", animationDuration: "1.5s" }}
            ></div>
          </div>
          <p className="text-gray-100 animate-pulse">Loading comprehensive analytics...</p>
          <div className="mt-4 flex justify-center space-x-1">
            <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
            <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
          </div>
        </div>
      </div>
    )
  }

  // Handle both API response shapes
  const networksArray: OnChainMetrics[] =
    (data as any)?.networks ?? ((data as any)?.network ? [(data as any).network as OnChainMetrics] : [])

  const defiProtocolsArray: DeFiProtocol[] = (data as any)?.defiProtocols ?? []
  const whaleTxArray: WhaleTransaction[] = (data as any)?.whaleTransactions ?? []
  const liquidationsArray: LiquidationData[] = (data as any)?.liquidations ?? []
  const socialMetricsArray: SocialMetrics[] = (data as any)?.socialMetrics ?? []
  const governanceArray: GovernanceData[] = (data as any)?.governance ?? []

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/30 to-purple-900/30">
      <div className="w-full px-4 py-8">
        {/* Enhanced Header with Streaming Indicator */}
        <div className="mb-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5 rounded-2xl"></div>
          <div className="relative p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <h1 className="text-4xl font-bold text-white">On-Chain Analytics</h1>
                  {isStreaming && (
                    <div className="flex items-center space-x-2 px-3 py-1 bg-green-100 rounded-full animate-pulse">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
                      <span className="text-xs font-medium text-green-700">Live</span>
                    </div>
                  )}
                </div>
                <p className="text-gray-100 text-lg">Real-time blockchain metrics and comprehensive market analysis</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-sm text-gray-200 bg-gray-800/70 backdrop-blur-sm px-4 py-2 rounded-full">
                  <div
                    className={`w-2 h-2 rounded-full ${autoRefresh ? "bg-green-500 animate-pulse" : "bg-gray-400"}`}
                  ></div>
                  <span>Updated: {lastRefresh.toLocaleTimeString()}</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setAutoRefresh(!autoRefresh)}
                  className={`transition-all duration-300 ${autoRefresh ? "border-green-500 text-green-600 bg-green-50" : ""}`}
                >
                  <RefreshCw
                    className={`h-4 w-4 mr-2 transition-transform duration-300 ${autoRefresh ? "animate-spin" : ""}`}
                  />
                  {autoRefresh ? "Auto" : "Manual"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={fetchData}
                  disabled={loading}
                  className="transition-all duration-300 hover:scale-105"
                >
                  <RefreshCw
                    className={`h-4 w-4 mr-2 transition-transform duration-300 ${loading ? "animate-spin" : ""}`}
                  />
                  Refresh
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Network Selector */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            <Button
              variant={selectedNetwork === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedNetwork("all")}
              className="transition-all duration-300 hover:scale-105"
            >
              <Globe className="h-4 w-4 mr-2" />
              All Networks
            </Button>
            {Object.entries(NETWORK_NAMES).map(([key, name]) => (
              <Button
                key={key}
                variant={selectedNetwork === key ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedNetwork(key)}
                className="flex items-center space-x-2 transition-all duration-300 hover:scale-105"
              >
                <div
                  className="w-3 h-3 rounded-full animate-pulse"
                  style={{ backgroundColor: NETWORK_COLORS[key as keyof typeof NETWORK_COLORS] }}
                ></div>
                <span>{name}</span>
              </Button>
            ))}
          </div>
        </div>

        {data && (
          <Tabs defaultValue="overview" className="space-y-8">
            <TabsList className="grid w-full grid-cols-7 bg-gray-800/70 backdrop-blur-sm border-gray-700/50">
              <TabsTrigger value="overview" className="transition-all duration-300">
                Overview
              </TabsTrigger>
              <TabsTrigger value="defi" className="transition-all duration-300">
                DeFi Analytics
              </TabsTrigger>
              <TabsTrigger value="whales" className="transition-all duration-300">
                Whale Tracking
              </TabsTrigger>
              <TabsTrigger value="derivatives" className="transition-all duration-300">
                Derivatives
              </TabsTrigger>
              <TabsTrigger value="social" className="transition-all duration-300">
                Social Sentiment
              </TabsTrigger>
              <TabsTrigger value="governance" className="transition-all duration-300">
                Governance
              </TabsTrigger>
              <TabsTrigger value="network" className="transition-all duration-300">
                Network Health
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-8">
              {/* Enhanced Global Stats with Animations */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-4">
                {[
                  {
                    title: "Market Cap",
                    value: formatCurrency(data.marketCap),
                    change: "+2.5%",
                    icon: DollarSign,
                    color: "blue",
                    trend: "up",
                  },
                  {
                    title: "24h Volume",
                    value: formatCurrency(data.volume24h),
                    change: "-1.2%",
                    icon: BarChart3,
                    color: "purple",
                    trend: "down",
                  },
                  {
                    title: "BTC Dominance",
                    value: `${data.dominance?.toFixed(1)}%`,
                    change: "+0.8%",
                    icon: Target,
                    color: "orange",
                    trend: "up",
                  },
                  {
                    title: "Fear & Greed",
                    value: data.fearGreedIndex?.toString(),
                    change: getFearGreedLabel(data.fearGreedIndex),
                    icon: Activity,
                    color: "green",
                    trend: "neutral",
                  },
                  {
                    title: "Total TVL",
                    value: formatCurrency(data.totalTVL),
                    change: "+4.2%",
                    icon: Lock,
                    color: "indigo",
                    trend: "up",
                  },
                  {
                    title: "DEX Volume",
                    value: formatCurrency(data.totalDEXVolume),
                    change: "+8.7%",
                    icon: Layers,
                    color: "pink",
                    trend: "up",
                  },
                  {
                    title: "Volatility Index",
                    value: data.volatilityIndex?.toFixed(0),
                    change: "Medium",
                    icon: Gauge,
                    color: "yellow",
                    trend: "neutral",
                  },
                  {
                    title: "Correlation BTC",
                    value: data.correlationBTC?.toFixed(2),
                    change: "Strong",
                    icon: TrendingUpIcon,
                    color: "teal",
                    trend: "up",
                  },
                ].map((stat, index) => (
                  <Card
                    key={stat.title}
                    className="group hover:shadow-lg transition-all duration-500 hover:scale-105 bg-gray-800/70 backdrop-blur-sm border-gray-700/50 shadow-sm"
                    style={{
                      animationDelay: `${index * 100}ms`,
                      animation: `fadeInUp 0.6s ease-out forwards`,
                    }}
                  >
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-gray-100">{stat.title}</CardTitle>
                      <stat.icon
                        className={`h-4 w-4 text-${stat.color}-500 group-hover:scale-110 transition-transform duration-300`}
                      />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-white group-hover:text-blue-600 transition-colors duration-300">
                        {stat.value}
                      </div>
                      <p
                        className={`text-xs flex items-center mt-1 ${getPercentageColor(stat.trend === "up" ? 1 : stat.trend === "down" ? -1 : 0)}`}
                      >
                        {stat.trend === "up" && <TrendingUp className="inline h-3 w-3 mr-1" />}
                        {stat.trend === "down" && <TrendingDown className="inline h-3 w-3 mr-1" />}
                        {stat.change}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Enhanced Flow Analysis */}
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-gray-800/90 to-gray-700/90 border-gray-600/30 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Wallet className="h-5 w-5 text-blue-600" />
                      <span>Institutional vs Retail Flow</span>
                    </CardTitle>
                    <CardDescription className="text-gray-100">Capital flow analysis by investor type</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-100">Institutional</span>
                        <span className="text-lg font-bold text-blue-600">
                          {formatCurrency(data.institutionalFlow)}
                        </span>
                      </div>
                      <Progress value={75} className="h-3" />
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-100">Retail</span>
                        <span className="text-lg font-bold text-purple-600">{formatCurrency(data.retailFlow)}</span>
                      </div>
                      <Progress value={25} className="h-3" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-gray-800/90 to-gray-700/90 border-gray-600/30 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Zap className="h-5 w-5 text-green-600" />
                      <span>Real-Time Metrics</span>
                    </CardTitle>
                    <CardDescription className="text-gray-100">Live network activity indicators</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-100">Active Addresses</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="font-bold text-white">{formatNumber(850000)}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-100">Transactions/sec</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                          <span className="font-bold text-white">{(1200 + Math.random() * 300).toFixed(0)}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-100">Gas Price (Gwei)</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                          <span className="font-bold text-white">{(25 + Math.random() * 15).toFixed(1)}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-gray-800/90 to-gray-700/90 border-gray-600/30 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Flame className="h-5 w-5 text-purple-600" />
                      <span>Market Heat Map</span>
                    </CardTitle>
                    <CardDescription className="text-gray-100">Sector performance overview</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { name: "DeFi", change: 8.5, color: "green" },
                        { name: "NFTs", change: -2.3, color: "red" },
                        { name: "Gaming", change: 12.1, color: "green" },
                        { name: "Metaverse", change: -5.7, color: "red" },
                      ].map((sector) => (
                        <div key={sector.name} className="p-2 rounded-lg bg-gray-700/50">
                          <div className="text-xs font-medium text-gray-100">{sector.name}</div>
                          <div className={`text-sm font-bold ${sector.change > 0 ? "text-green-600" : "text-red-600"}`}>
                            {sector.change > 0 ? "+" : ""}
                            {sector.change}%
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Enhanced Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gray-800/70 backdrop-blur-sm border-gray-700/50 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-white">Market Activity Trends</CardTitle>
                    <CardDescription className="text-gray-100">30-day transaction and volume analysis</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={350}>
                      <ComposedChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="date" stroke="#666" />
                        <YAxis yAxisId="left" stroke="#666" tickFormatter={(value) => formatNumber(value)} />
                        <YAxis
                          yAxisId="right"
                          orientation="right"
                          stroke="#666"
                          tickFormatter={(value) => formatCurrency(value)}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "rgba(31, 41, 55, 0.95)",
                            backdropFilter: "blur(10px)",
                            border: "none",
                            borderRadius: "12px",
                            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
                          }}
                        />
                        <Area
                          yAxisId="left"
                          type="monotone"
                          dataKey="transactions"
                          fill="url(#transactionGradient)"
                          stroke="#3B82F6"
                          strokeWidth={2}
                          fillOpacity={0.3}
                        />
                        <Line
                          yAxisId="right"
                          type="monotone"
                          dataKey="volume"
                          stroke="#10B981"
                          strokeWidth={3}
                          dot={{ fill: "#10B981", strokeWidth: 2, r: 4 }}
                        />
                        <defs>
                          <linearGradient id="transactionGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1} />
                          </linearGradient>
                        </defs>
                      </ComposedChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/70 backdrop-blur-sm border-gray-700/50 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-white">Flow Analysis</CardTitle>
                    <CardDescription className="text-gray-100">Institutional vs retail capital flows</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={350}>
                      <AreaChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="date" stroke="#666" />
                        <YAxis stroke="#666" tickFormatter={(value) => formatCurrency(value)} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "rgba(31, 41, 55, 0.95)",
                            backdropFilter: "blur(10px)",
                            border: "none",
                            borderRadius: "12px",
                            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="institutionalFlow"
                          stackId="1"
                          stroke="#8B5CF6"
                          fill="#8B5CF6"
                          fillOpacity={0.6}
                        />
                        <Area
                          type="monotone"
                          dataKey="retailFlow"
                          stackId="1"
                          stroke="#F59E0B"
                          fill="#F59E0B"
                          fillOpacity={0.6}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Enhanced Network Overview Table */}
              <Card className="bg-gray-800/70 backdrop-blur-sm border-gray-700/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-white">
                    <Database className="h-5 w-5" />
                    <span>Comprehensive Network Metrics</span>
                  </CardTitle>
                  <CardDescription className="text-gray-100">Real-time blockchain network statistics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-700">
                          <th className="text-left py-4 px-4 font-semibold text-gray-100">Network</th>
                          <th className="text-right py-4 px-4 font-semibold text-gray-100">Transactions (24h)</th>
                          <th className="text-right py-4 px-4 font-semibold text-gray-100">Active Addresses</th>
                          <th className="text-right py-4 px-4 font-semibold text-gray-100">Avg Fee</th>
                          <th className="text-right py-4 px-4 font-semibold text-gray-100">TVL</th>
                          <th className="text-right py-4 px-4 font-semibold text-gray-100">DEX Volume</th>
                          <th className="text-right py-4 px-4 font-semibold text-gray-100">Network Value</th>
                        </tr>
                      </thead>
                      <tbody>
                        {networksArray.map((network, index) => (
                          <tr
                            key={network.network}
                            className="border-b border-gray-700/50 hover:bg-blue-900/30 transition-all duration-300 group"
                            style={{
                              animationDelay: `${index * 100}ms`,
                              animation: `fadeInUp 0.6s ease-out forwards`,
                            }}
                          >
                            <td className="py-4 px-4">
                              <div className="flex items-center space-x-3">
                                <div
                                  className="w-4 h-4 rounded-full group-hover:scale-110 transition-transform duration-300"
                                  style={{
                                    backgroundColor: NETWORK_COLORS[network.network as keyof typeof NETWORK_COLORS],
                                  }}
                                ></div>
                                <span className="font-medium group-hover:text-blue-600 transition-colors duration-300 text-gray-100">
                                  {NETWORK_NAMES[network.network as keyof typeof NETWORK_NAMES]}
                                </span>
                              </div>
                            </td>
                            <td className="text-right py-4 px-4 font-mono text-gray-100">
                              {formatNumber(network.transactions24h)}
                            </td>
                            <td className="text-right py-4 px-4 font-mono text-gray-100">
                              {formatNumber(network.activeAddresses)}
                            </td>
                            <td className="text-right py-4 px-4 font-mono text-gray-100">
                              ${safeFixed(network.fees?.average, 4)}
                            </td>
                            <td className="text-right py-4 px-4 font-mono text-gray-100">
                              {formatCurrency(network.tvl)}
                            </td>
                            <td className="text-right py-4 px-4 font-mono text-gray-100">
                              {formatCurrency(network.dexVolume24h)}
                            </td>
                            <td className="text-right py-4 px-4 font-mono text-gray-100">
                              {formatCurrency(network.networkValue)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="derivatives" className="space-y-6">
              {/* Derivatives Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-gradient-to-br from-gray-800/70 to-gray-700/70 border-0 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-100">Total Liquidations (24h)</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-red-600">
                      {formatCurrency(liquidationsArray.reduce((sum, liq) => sum + liq.amount, 0))}
                    </div>
                    <p className="text-xs text-gray-300">
                      <TrendingUp className="inline h-3 w-3 mr-1" />
                      +15.2% from yesterday
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-gray-800/70 to-gray-700/70 border-0 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-100">Futures Open Interest</CardTitle>
                    <BarChart3 className="h-4 w-4 text-blue-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">{formatCurrency(data.futuresOI)}</div>
                    <p className="text-xs text-gray-300">
                      <TrendingUp className="inline h-3 w-3 mr-1" />
                      +3.8% from yesterday
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-gray-800/70 to-gray-700/70 border-0 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-100">Options Volume</CardTitle>
                    <PieChart className="h-4 w-4 text-green-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">{formatCurrency(data.optionsVolume)}</div>
                    <p className="text-xs text-gray-300">
                      <TrendingDown className="inline h-3 w-3 mr-1" />
                      -2.1% from yesterday
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-gray-800/70 to-gray-700/70 border-0 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-100">Funding Rate</CardTitle>
                    <Activity className="h-4 w-4 text-purple-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-purple-600">
                      {(data.perpetualFunding * 100).toFixed(3)}%
                    </div>
                    <p className="text-xs text-gray-300">8h weighted average</p>
                  </CardContent>
                </Card>
              </div>

              {/* Liquidations Heatmap */}
              <Card className="bg-gray-800/70 backdrop-blur-sm border-gray-700/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-white">
                    <Flame className="h-5 w-5 text-red-500" />
                    <span>Recent Liquidations</span>
                  </CardTitle>
                  <CardDescription className="text-gray-100">Major liquidation events across exchanges</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {liquidationsArray.slice(0, 8).map((liquidation, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-blue-900/30 transition-all duration-300 group"
                        style={{
                          animationDelay: `${index * 100}ms`,
                          animation: `fadeInLeft 0.6s ease-out forwards`,
                        }}
                      >
                        <div className="flex items-center space-x-4">
                          <Badge
                            className={
                              liquidation.side === "long" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                            }
                          >
                            {liquidation.side.toUpperCase()}
                          </Badge>
                          <div>
                            <div className="font-medium text-gray-100">{liquidation.exchange}</div>
                            <div className="text-sm text-gray-200">{liquidation.symbol}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-lg group-hover:text-red-600 transition-colors duration-300 text-white">
                            {formatCurrency(liquidation.amount)}
                          </div>
                          <div className="text-sm text-gray-200">
                            {new Date(liquidation.timestamp).toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="social" className="space-y-6">
              {/* Social Sentiment Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {socialMetricsArray.map((social, index) => (
                  <Card
                    key={social.platform}
                    className="bg-gray-800/70 backdrop-blur-sm border-gray-700/50 shadow-lg hover:shadow-xl transition-all duration-500 group"
                    style={{
                      animationDelay: `${index * 150}ms`,
                      animation: `fadeInUp 0.6s ease-out forwards`,
                    }}
                  >
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center space-x-2 text-white">
                        <Users className="h-5 w-5 text-blue-500 group-hover:scale-110 transition-transform duration-300" />
                        <span>{social.platform}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-100">Mentions</span>
                        <span className="font-bold text-white">{formatNumber(social.mentions)}</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-100">Sentiment</span>
                          <span
                            className={`font-bold ${social.sentiment > 0.7 ? "text-green-600" : social.sentiment > 0.5 ? "text-yellow-600" : "text-red-600"}`}
                          >
                            {(social.sentiment * 100).toFixed(0)}%
                          </span>
                        </div>
                        <Progress value={social.sentiment * 100} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-100">Engagement</span>
                          <span className="font-bold text-blue-600">{(social.engagement * 100).toFixed(0)}%</span>
                        </div>
                        <Progress value={social.engagement * 100} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Social Sentiment Chart */}
              <Card className="bg-gray-800/70 backdrop-blur-sm border-gray-700/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-white">Social Sentiment Trends</CardTitle>
                  <CardDescription className="text-gray-100">
                    30-day sentiment analysis across platforms
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <RechartsLineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="date" stroke="#666" />
                      <YAxis stroke="#666" domain={[0, 1]} tickFormatter={(value) => `${(value * 100).toFixed(0)}%`} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(31, 41, 55, 0.95)",
                          backdropFilter: "blur(10px)",
                          border: "none",
                          borderRadius: "12px",
                          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
                        }}
                        formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, "Sentiment"]}
                      />
                      <Line
                        type="monotone"
                        dataKey="socialSentiment"
                        stroke="#8B5CF6"
                        strokeWidth={3}
                        dot={{ fill: "#8B5CF6", strokeWidth: 2, r: 5 }}
                        activeDot={{ r: 8, stroke: "#8B5CF6", strokeWidth: 2 }}
                      />
                    </RechartsLineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="governance" className="space-y-6">
              {/* Governance Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {governanceArray.map((gov, index) => (
                  <Card
                    key={gov.protocol}
                    className="bg-gray-800/70 backdrop-blur-sm border-gray-700/50 shadow-lg hover:shadow-xl transition-all duration-500 group"
                    style={{
                      animationDelay: `${index * 150}ms`,
                      animation: `fadeInUp 0.6s ease-out forwards`,
                    }}
                  >
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center space-x-2 text-white">
                        <Award className="h-5 w-5 text-purple-500 group-hover:scale-110 transition-transform duration-300" />
                        <span>{gov.protocol}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-100">Active Proposals</span>
                        <Badge variant="secondary">{gov.activeProposals}</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-100">Voting Power</span>
                          <span className="font-bold text-white">{(gov.votingPower * 100).toFixed(0)}%</span>
                        </div>
                        <Progress value={gov.votingPower * 100} className="h-2" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-100">Participation</span>
                          <span className="font-bold text-white">{(gov.participation * 100).toFixed(0)}%</span>
                        </div>
                        <Progress value={gov.participation * 100} className="h-2" />
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-100">Treasury Value</span>
                        <span className="font-bold text-white">{formatCurrency(gov.treasuryValue)}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="defi" className="space-y-6">
              {/* DeFi Overview Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-gradient-to-br from-gray-800/70 to-gray-700/70 border-0 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-100">Total Value Locked</CardTitle>
                    <Lock className="h-4 w-4 text-blue-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">{formatCurrency(data.totalTVL)}</div>
                    <p className="text-xs text-gray-300">
                      <TrendingUp className="inline h-3 w-3 mr-1" />
                      +4.2% from yesterday
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-gray-800/70 to-gray-700/70 border-0 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-100">DEX Volume (24h)</CardTitle>
                    <Layers className="h-4 w-4 text-green-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">{formatCurrency(data.totalDEXVolume)}</div>
                    <p className="text-xs text-gray-300">
                      <TrendingUp className="inline h-3 w-3 mr-1" />
                      +8.7% from yesterday
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-gray-800/70 to-gray-700/70 border-0 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-100">Active Protocols</CardTitle>
                    <Database className="h-4 w-4 text-purple-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-purple-600">{defiProtocolsArray.length}</div>
                    <p className="text-xs text-gray-300">Top protocols tracked</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-gray-800/70 to-gray-700/70 border-0 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-100">Avg Yield</CardTitle>
                    <TrendingUpIcon className="h-4 w-4 text-orange-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-orange-600">12.4%</div>
                    <p className="text-xs text-gray-300">Weighted average APY</p>
                  </CardContent>
                </Card>
              </div>

              {/* DeFi Protocols Table */}
              <Card className="bg-gray-800/70 backdrop-blur-sm border-gray-700/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-white">
                    <Layers className="h-5 w-5 text-blue-500" />
                    <span>Top DeFi Protocols</span>
                  </CardTitle>
                  <CardDescription className="text-gray-100">
                    Leading protocols by Total Value Locked (TVL)
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-700">
                          <th className="text-left py-4 px-4 font-semibold text-gray-100">Protocol</th>
                          <th className="text-left py-4 px-4 font-semibold text-gray-100">Category</th>
                          <th className="text-left py-4 px-4 font-semibold text-gray-100">Chain</th>
                          <th className="text-right py-4 px-4 font-semibold text-gray-100">TVL</th>
                          <th className="text-right py-4 px-4 font-semibold text-gray-100">24h Change</th>
                          <th className="text-right py-4 px-4 font-semibold text-gray-100">Volume (24h)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {defiProtocolsArray.map((protocol, index) => (
                          <tr
                            key={protocol.name}
                            className="border-b border-gray-700/50 hover:bg-blue-900/30 transition-all duration-300 group"
                            style={{
                              animationDelay: `${index * 100}ms`,
                              animation: `fadeInUp 0.6s ease-out forwards`,
                            }}
                          >
                            <td className="py-4 px-4">
                              <div className="font-medium group-hover:text-blue-600 transition-colors duration-300 text-gray-100">
                                {protocol.name}
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <Badge variant="secondary" className="text-xs">
                                {protocol.category}
                              </Badge>
                            </td>
                            <td className="py-4 px-4">
                              <span className="text-sm text-gray-200">{protocol.chain}</span>
                            </td>
                            <td className="text-right py-4 px-4 font-mono font-bold text-gray-100">
                              {formatCurrency(protocol.tvl)}
                            </td>
                            <td className="text-right py-4 px-4">
                              <span
                                className={`font-medium ${getPercentageColor(protocol.change24h)} flex items-center justify-end`}
                              >
                                {protocol.change24h > 0 ? (
                                  <TrendingUp className="h-3 w-3 mr-1" />
                                ) : (
                                  <TrendingDown className="h-3 w-3 mr-1" />
                                )}
                                {protocol.change24h > 0 ? "+" : ""}
                                {protocol.change24h.toFixed(1)}%
                              </span>
                            </td>
                            <td className="text-right py-4 px-4 font-mono text-gray-100">
                              {formatCurrency(protocol.tvl * (0.1 + Math.random() * 0.3))}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              {/* DeFi Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gray-800/70 backdrop-blur-sm border-gray-700/50 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-white">TVL Trends by Category</CardTitle>
                    <CardDescription className="text-gray-100">
                      30-day Total Value Locked across DeFi categories
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={350}>
                      <AreaChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis dataKey="date" stroke="#666" />
                        <YAxis stroke="#666" tickFormatter={(value) => formatCurrency(value)} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "rgba(31, 41, 55, 0.95)",
                            backdropFilter: "blur(10px)",
                            border: "none",
                            borderRadius: "12px",
                            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="tvl"
                          stroke="#3B82F6"
                          fill="url(#tvlGradient)"
                          strokeWidth={2}
                          fillOpacity={0.6}
                        />
                        <defs>
                          <linearGradient id="tvlGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
                            <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1} />
                          </linearGradient>
                        </defs>
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/70 backdrop-blur-sm border-gray-700/50 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-white">Protocol Performance</CardTitle>
                    <CardDescription className="text-gray-100">
                      24h change comparison across top protocols
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {defiProtocolsArray.slice(0, 6).map((protocol, index) => (
                        <div
                          key={protocol.name}
                          className="flex items-center justify-between p-3 rounded-lg bg-gray-700/50 hover:bg-blue-900/30 transition-all duration-300"
                          style={{
                            animationDelay: `${index * 100}ms`,
                            animation: `fadeInRight 0.6s ease-out forwards`,
                          }}
                        >
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                              {protocol.name.charAt(0)}
                            </div>
                            <div>
                              <div className="font-medium text-gray-100">{protocol.name}</div>
                              <div className="text-xs text-gray-200">{protocol.category}</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-white">{formatCurrency(protocol.tvl, 1)}</div>
                            <div className={`text-sm ${getPercentageColor(protocol.change24h)}`}>
                              {protocol.change24h > 0 ? "+" : ""}
                              {protocol.change24h.toFixed(1)}%
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Category Breakdown */}
              <Card className="bg-gray-800/70 backdrop-blur-sm border-gray-700/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-white">
                    <PieChart className="h-5 w-5 text-purple-500" />
                    <span>DeFi Category Breakdown</span>
                  </CardTitle>
                  <CardDescription className="text-gray-100">
                    TVL distribution across different DeFi sectors
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { name: "DEX", tvl: 15200000000, change: 8.5, color: "blue" },
                      { name: "Lending", tvl: 12800000000, change: 3.2, color: "green" },
                      { name: "Staking", tvl: 18500000000, change: 2.8, color: "purple" },
                      { name: "CDP", tvl: 5800000000, change: -1.2, color: "orange" },
                    ].map((category, index) => (
                      <div
                        key={category.name}
                        className="p-4 rounded-lg border bg-gradient-to-br from-gray-800/70 to-gray-700/70 hover:shadow-md transition-all duration-300"
                        style={{
                          animationDelay: `${index * 150}ms`,
                          animation: `fadeInUp 0.6s ease-out forwards`,
                        }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-gray-100">{category.name}</span>
                          <div className={`w-3 h-3 rounded-full bg-${category.color}-500`}></div>
                        </div>
                        <div className="text-xl font-bold text-white mb-1">{formatCurrency(category.tvl, 1)}</div>
                        <div className={`text-sm ${getPercentageColor(category.change)}`}>
                          {category.change > 0 ? "+" : ""}
                          {category.change}% (24h)
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="whales" className="space-y-6">
              {/* Whale Activity Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-gradient-to-br from-gray-800/70 to-gray-700/70 border-0 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-100">Whale Transactions (24h)</CardTitle>
                    <Activity className="h-4 w-4 text-blue-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">{whaleTxArray.length}</div>
                    <p className="text-xs text-gray-300">
                      <TrendingUp className="inline h-3 w-3 mr-1" />
                      +12.5% from yesterday
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-gray-800/70 to-gray-700/70 border-0 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-100">Total Volume</CardTitle>
                    <DollarSign className="h-4 w-4 text-green-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">
                      {formatCurrency(whaleTxArray.reduce((sum, tx) => sum + tx.value, 0))}
                    </div>
                    <p className="text-xs text-gray-300">
                      <TrendingUp className="inline h-3 w-3 mr-1" />
                      +8.3% from yesterday
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-gray-800/70 to-gray-700/70 border-0 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-100">Exchange Inflows</CardTitle>
                    <TrendingDown className="h-4 w-4 text-red-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-red-600">
                      {formatCurrency(
                        whaleTxArray
                          .filter((tx) => tx.type === "exchange_deposit")
                          .reduce((sum, tx) => sum + tx.value, 0),
                      )}
                    </div>
                    <p className="text-xs text-gray-300">Potential selling pressure</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-gray-800/70 to-gray-700/70 border-0 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-100">Exchange Outflows</CardTitle>
                    <TrendingUp className="h-4 w-4 text-purple-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-purple-600">
                      {formatCurrency(
                        whaleTxArray
                          .filter((tx) => tx.type === "exchange_withdrawal")
                          .reduce((sum, tx) => sum + tx.value, 0),
                      )}
                    </div>
                    <p className="text-xs text-gray-300">Potential accumulation</p>
                  </CardContent>
                </Card>
              </div>

              {/* Whale Transactions List */}
              <Card className="bg-gray-800/70 backdrop-blur-sm border-gray-700/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-white">
                    <Wallet className="h-5 w-5 text-blue-500" />
                    <span>Recent Whale Transactions</span>
                  </CardTitle>
                  <CardDescription className="text-gray-100">
                    Large transactions that may impact market sentiment
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {whaleTxArray.slice(0, 10).map((transaction, index) => (
                      <div
                        key={transaction.hash}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-blue-900/30 transition-all duration-300 group"
                        style={{
                          animationDelay: `${index * 100}ms`,
                          animation: `fadeInLeft 0.6s ease-out forwards`,
                        }}
                      >
                        <div className="flex items-center space-x-4">
                          <Badge className={getTransactionTypeColor(transaction.type)}>
                            {getTransactionTypeLabel(transaction.type)}
                          </Badge>
                          <div>
                            <div className="font-medium text-gray-100">
                              <a
                                href={getBlockchainExplorerUrl(transaction.hash, transaction.blockchain)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-blue-600 transition-colors duration-300"
                              >
                                {formatAddress(transaction.hash)}
                              </a>
                            </div>
                            <div className="text-sm text-gray-200">
                              {formatAddress(transaction.from)} → {formatAddress(transaction.to)}
                            </div>
                            <div className="text-xs text-gray-300 capitalize">{transaction.blockchain}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-lg group-hover:text-blue-600 transition-colors duration-300 text-white">
                            {formatCurrency(transaction.value)}
                          </div>
                          <div className="text-sm text-gray-200">
                            {new Date(transaction.timestamp).toLocaleTimeString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Whale Flow Chart */}
              <Card className="bg-gray-800/70 backdrop-blur-sm border-gray-700/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-white">Whale Flow Analysis</CardTitle>
                  <CardDescription className="text-gray-100">Exchange inflows vs outflows over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <ComposedChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="date" stroke="#666" />
                      <YAxis stroke="#666" tickFormatter={(value) => formatCurrency(value)} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(31, 41, 55, 0.95)",
                          backdropFilter: "blur(10px)",
                          border: "none",
                          borderRadius: "12px",
                          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="institutionalFlow"
                        fill="#EF4444"
                        stroke="#EF4444"
                        fillOpacity={0.3}
                        name="Exchange Inflows"
                      />
                      <Area
                        type="monotone"
                        dataKey="retailFlow"
                        fill="#10B981"
                        stroke="#10B981"
                        fillOpacity={0.3}
                        name="Exchange Outflows"
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="network" className="space-y-6">
              {/* Network Health Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="bg-gradient-to-br from-gray-800/70 to-gray-700/70 border-0 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-100">Network Uptime</CardTitle>
                    <Activity className="h-4 w-4 text-green-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">99.98%</div>
                    <p className="text-xs text-gray-300">30-day average</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-gray-800/70 to-gray-700/70 border-0 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-100">Block Time</CardTitle>
                    <Zap className="h-4 w-4 text-blue-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-600">
                      {networksArray.length > 0 ? `${networksArray[0].blockTime.toFixed(1)}s` : "12.1s"}
                    </div>
                    <p className="text-xs text-gray-300">Average confirmation time</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-gray-800/70 to-gray-700/70 border-0 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-100">Network Security</CardTitle>
                    <Lock className="h-4 w-4 text-purple-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-purple-600">High</div>
                    <p className="text-xs text-gray-300">Hash rate: 420 EH/s</p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-gray-800/70 to-gray-700/70 border-0 shadow-lg hover:shadow-xl transition-all duration-500">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-100">Congestion Level</CardTitle>
                    <Gauge className="h-4 w-4 text-orange-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-orange-600">Low</div>
                    <p className="text-xs text-gray-300">Avg gas: 25 gwei</p>
                  </CardContent>
                </Card>
              </div>

              {/* Network Performance Chart */}
              <Card className="bg-gray-800/70 backdrop-blur-sm border-gray-700/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-white">Network Performance Metrics</CardTitle>
                  <CardDescription className="text-gray-100">Real-time network health indicators</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <ComposedChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="date" stroke="#666" />
                      <YAxis yAxisId="left" stroke="#666" />
                      <YAxis yAxisId="right" orientation="right" stroke="#666" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(31, 41, 55, 0.95)",
                          backdropFilter: "blur(10px)",
                          border: "none",
                          borderRadius: "12px",
                          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
                        }}
                      />
                      <Area
                        yAxisId="left"
                        type="monotone"
                        dataKey="transactions"
                        fill="#3B82F6"
                        stroke="#3B82F6"
                        fillOpacity={0.3}
                        name="Transactions"
                      />
                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="fees"
                        stroke="#EF4444"
                        strokeWidth={2}
                        name="Avg Fee ($)"
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Network Details */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="bg-gray-800/70 backdrop-blur-sm border-gray-700/50 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-white">Network Statistics</CardTitle>
                    <CardDescription className="text-gray-100">Key blockchain metrics</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {networksArray.slice(0, 3).map((network, index) => (
                        <div
                          key={network.network}
                          className="flex items-center justify-between p-3 rounded-lg bg-gray-700/50"
                          style={{
                            animationDelay: `${index * 100}ms`,
                            animation: `fadeInUp 0.6s ease-out forwards`,
                          }}
                        >
                          <div className="flex items-center space-x-3">
                            <div
                              className="w-4 h-4 rounded-full"
                              style={{
                                backgroundColor: NETWORK_COLORS[network.network as keyof typeof NETWORK_COLORS],
                              }}
                            ></div>
                            <span className="font-medium text-gray-100">
                              {NETWORK_NAMES[network.network as keyof typeof NETWORK_NAMES]}
                            </span>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-white">{formatNumber(network.transactions24h)}</div>
                            <div className="text-xs text-gray-200">transactions/day</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gray-800/70 backdrop-blur-sm border-gray-700/50 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-white">Security Metrics</CardTitle>
                    <CardDescription className="text-gray-100">Network security indicators</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-100">Validator Count</span>
                        <span className="font-bold text-white">850,000+</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-100">Staking Ratio</span>
                        <span className="font-bold text-white">68%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-100">Decentralization Score</span>
                        <span className="font-bold text-green-600">High</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-100">Attack Cost</span>
                        <span className="font-bold text-white">$2.4B+</span>
                      </div>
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
