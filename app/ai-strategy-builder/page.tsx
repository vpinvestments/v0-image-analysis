"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Brain, Target, Eye, Zap, ArrowLeft, Trash2, Play, Pause, FileText } from "lucide-react"
import { useRouter } from "next/navigation"

interface Strategy {
  id: string
  name: string
  description: string
  riskLevel: "Low" | "Medium" | "High"
  expectedReturn: string
  assets: string[]
  indicators: string[]
  timeframe: string
  status: "Active" | "Paused" | "Draft"
  performance: {
    totalReturn: string
    winRate: string
    maxDrawdown: string
    sharpeRatio: string
  }
}

interface MarketSignal {
  asset: string
  signal: "BUY" | "SELL" | "HOLD"
  confidence: number
  price: number
  change24h: number
  reasoning: string
  strategy: string
}

const cryptoAssets = [
  "Bitcoin (BTC)",
  "Ethereum (ETH)",
  "Binance Coin (BNB)",
  "XRP (XRP)",
  "Cardano (ADA)",
  "Solana (SOL)",
  "Dogecoin (DOGE)",
  "Polygon (MATIC)",
  "Polkadot (DOT)",
  "Avalanche (AVAX)",
  "Chainlink (LINK)",
  "Uniswap (UNI)",
  "Litecoin (LTC)",
  "Bitcoin Cash (BCH)",
  "Stellar (XLM)",
  "VeChain (VET)",
  "Filecoin (FIL)",
  "TRON (TRX)",
  "Ethereum Classic (ETC)",
  "Monero (XMR)",
]

const technicalIndicators = [
  "RSI (Relative Strength Index)",
  "MACD (Moving Average Convergence Divergence)",
  "Bollinger Bands",
  "Moving Averages (SMA/EMA)",
  "Stochastic Oscillator",
  "Volume Analysis",
  "Support/Resistance Levels",
  "Fibonacci Retracements",
  "Ichimoku Cloud",
  "Williams %R",
]

const strategyTemplates = [
  {
    id: "btc-momentum",
    name: "Bitcoin Momentum Master",
    description: "High-frequency momentum strategy focused on Bitcoin price movements with quick entry/exit signals",
    riskLevel: "High" as const,
    assets: ["Bitcoin (BTC)"],
    indicators: ["RSI (Relative Strength Index)", "MACD (Moving Average Convergence Divergence)", "Volume Analysis"],
    timeframe: "15m",
    expectedReturn: "20-35%",
    category: "Momentum",
  },
  {
    id: "defi-conservative",
    name: "DeFi Conservative Growth",
    description: "Low-risk strategy targeting stable DeFi tokens with consistent yield opportunities",
    riskLevel: "Low" as const,
    assets: ["Uniswap (UNI)", "Chainlink (LINK)", "Polygon (MATIC)"],
    indicators: ["Moving Averages (SMA/EMA)", "Bollinger Bands", "Support/Resistance Levels"],
    timeframe: "4h",
    expectedReturn: "8-15%",
    category: "DeFi",
  },
  {
    id: "altcoin-swing",
    name: "Altcoin Swing Trader",
    description: "Medium-term swing trading strategy for high-potential altcoins with strong fundamentals",
    riskLevel: "Medium" as const,
    assets: ["Cardano (ADA)", "Solana (SOL)", "VeChain (VET)", "Stellar (XLM)"],
    indicators: ["Stochastic Oscillator", "Fibonacci Retracements", "Ichimoku Cloud"],
    timeframe: "1d",
    expectedReturn: "12-25%",
    category: "Swing Trading",
  },
  {
    id: "eth-ecosystem",
    name: "Ethereum Ecosystem Play",
    description: "Diversified strategy focusing on Ethereum and related ecosystem tokens",
    riskLevel: "Medium" as const,
    assets: ["Ethereum (ETH)", "Uniswap (UNI)", "Polygon (MATIC)", "Chainlink (LINK)"],
    indicators: ["RSI (Relative Strength Index)", "Moving Averages (SMA/EMA)", "Volume Analysis"],
    timeframe: "1h",
    expectedReturn: "15-22%",
    category: "Ecosystem",
  },
  {
    id: "scalping-pro",
    name: "Crypto Scalping Pro",
    description: "Ultra-short-term scalping strategy for experienced traders seeking quick profits",
    riskLevel: "High" as const,
    assets: ["Bitcoin (BTC)", "Ethereum (ETH)", "Binance Coin (BNB)"],
    indicators: [
      "RSI (Relative Strength Index)",
      "MACD (Moving Average Convergence Divergence)",
      "Bollinger Bands",
      "Volume Analysis",
    ],
    timeframe: "1m",
    expectedReturn: "25-40%",
    category: "Scalping",
  },
  {
    id: "hodl-plus",
    name: "HODL Plus Strategy",
    description: "Long-term holding strategy with strategic rebalancing for major cryptocurrencies",
    riskLevel: "Low" as const,
    assets: ["Bitcoin (BTC)", "Ethereum (ETH)", "Cardano (ADA)", "Solana (SOL)"],
    indicators: ["Moving Averages (SMA/EMA)", "Support/Resistance Levels"],
    timeframe: "1w",
    expectedReturn: "10-18%",
    category: "Long-term",
  },
  {
    id: "meme-momentum",
    name: "Meme Coin Momentum",
    description: "High-risk, high-reward strategy targeting trending meme coins with strong social sentiment",
    riskLevel: "High" as const,
    assets: ["Dogecoin (DOGE)", "TRON (TRX)"],
    indicators: ["RSI (Relative Strength Index)", "Volume Analysis", "Moving Averages (SMA/EMA)"],
    timeframe: "5m",
    expectedReturn: "30-60%",
    category: "Meme Coins",
  },
  {
    id: "stable-arbitrage",
    name: "Stable Arbitrage Hunter",
    description: "Low-risk arbitrage strategy focusing on price differences across exchanges",
    riskLevel: "Low" as const,
    assets: ["Bitcoin (BTC)", "Ethereum (ETH)", "Binance Coin (BNB)", "XRP (XRP)"],
    indicators: ["Support/Resistance Levels", "Volume Analysis"],
    timeframe: "1h",
    expectedReturn: "5-12%",
    category: "Arbitrage",
  },
]

// Sample market data for generating signals
const marketData = {
  "Bitcoin (BTC)": { price: 43250, change24h: 2.4 },
  "Ethereum (ETH)": { price: 2650, change24h: 1.8 },
  "Solana (SOL)": { price: 98.5, change24h: -3.2 },
  "Cardano (ADA)": { price: 0.52, change24h: 4.1 },
  "Polygon (MATIC)": { price: 0.89, change24h: 0.7 },
  "Chainlink (LINK)": { price: 14.2, change24h: 1.5 },
  "Uniswap (UNI)": { price: 6.8, change24h: -0.8 },
  "VeChain (VET)": { price: 0.032, change24h: 2.1 },
  "Stellar (XLM)": { price: 0.12, change24h: 3.4 },
  "Binance Coin (BNB)": { price: 315, change24h: 1.2 },
}

export default function AIStrategyBuilder() {
  const router = useRouter()
  const [strategies, setStrategies] = useState<Strategy[]>([])
  const [marketSignals, setMarketSignals] = useState<MarketSignal[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [selectedStrategy, setSelectedStrategy] = useState<Strategy | null>(null)
  const [newStrategy, setNewStrategy] = useState({
    name: "",
    description: "",
    riskLevel: "Medium" as "Low" | "Medium" | "High",
    assets: [] as string[],
    indicators: [] as string[],
    timeframe: "1h",
  })

  // Generate signals based on active strategies
  const generateSignalsForActiveStrategies = (activeStrategies: Strategy[]) => {
    const activeAssets = new Set<string>()
    const strategyAssetMap = new Map<string, string[]>()

    // Collect all assets from active strategies
    activeStrategies.forEach((strategy) => {
      strategy.assets.forEach((asset) => {
        activeAssets.add(asset)
        if (!strategyAssetMap.has(asset)) {
          strategyAssetMap.set(asset, [])
        }
        strategyAssetMap.get(asset)?.push(strategy.name)
      })
    })

    const signals: MarketSignal[] = []
    const signalTypes = ["BUY", "SELL", "HOLD"] as const
    const reasonings = [
      "RSI oversold, MACD bullish crossover, strong volume support",
      "Consolidating near resistance, mixed signals from indicators",
      "Breaking below key support, bearish divergence in RSI",
      "Bullish flag pattern, increasing volume, positive momentum",
      "Sideways movement, waiting for breakout confirmation",
      "Strong uptrend with high volume, momentum building",
      "Support level holding, potential reversal signal",
      "Overbought conditions, expecting pullback",
      "Breakout above resistance, bullish continuation",
      "Volume declining, consolidation phase expected",
    ]

    Array.from(activeAssets).forEach((asset) => {
      const data = marketData[asset as keyof typeof marketData]
      if (data) {
        const signal = signalTypes[Math.floor(Math.random() * signalTypes.length)]
        const confidence = Math.floor(Math.random() * 40) + 60 // 60-100%
        const reasoning = reasonings[Math.floor(Math.random() * reasonings.length)]
        const strategies = strategyAssetMap.get(asset) || []

        signals.push({
          asset,
          signal,
          confidence,
          price: data.price,
          change24h: data.change24h,
          reasoning,
          strategy: strategies.join(", "),
        })
      }
    })

    return signals
  }

  // Generate market signals based on active strategies
  useEffect(() => {
    const fetchMarketData = async () => {
      setIsAnalyzing(true)

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const activeStrategies = strategies.filter((s) => s.status === "Active")
      const signals = generateSignalsForActiveStrategies(activeStrategies)

      setMarketSignals(signals)
      setIsAnalyzing(false)
    }

    fetchMarketData()
    const interval = setInterval(fetchMarketData, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [strategies])

  // Load sample strategies
  useEffect(() => {
    const sampleStrategies: Strategy[] = [
      {
        id: "1",
        name: "Crypto Momentum Pro",
        description: "High-frequency momentum strategy focusing on major cryptocurrencies",
        riskLevel: "High",
        expectedReturn: "15-25%",
        assets: ["Bitcoin (BTC)", "Ethereum (ETH)", "Solana (SOL)"],
        indicators: ["RSI", "MACD", "Volume Analysis"],
        timeframe: "15m",
        status: "Active",
        performance: {
          totalReturn: "+18.5%",
          winRate: "68%",
          maxDrawdown: "-8.2%",
          sharpeRatio: "1.45",
        },
      },
      {
        id: "2",
        name: "DeFi Yield Hunter",
        description: "Conservative DeFi token strategy with yield optimization",
        riskLevel: "Medium",
        expectedReturn: "8-15%",
        assets: ["Uniswap (UNI)", "Chainlink (LINK)", "Polygon (MATIC)"],
        indicators: ["Moving Averages", "Bollinger Bands", "Support/Resistance"],
        timeframe: "4h",
        status: "Active",
        performance: {
          totalReturn: "+12.3%",
          winRate: "72%",
          maxDrawdown: "-5.1%",
          sharpeRatio: "1.28",
        },
      },
      {
        id: "3",
        name: "Altcoin Swing Trader",
        description: "Medium-term swing trading strategy for altcoins",
        riskLevel: "Medium",
        expectedReturn: "10-20%",
        assets: ["Cardano (ADA)", "VeChain (VET)", "Stellar (XLM)"],
        indicators: ["Stochastic", "Fibonacci", "Ichimoku Cloud"],
        timeframe: "1d",
        status: "Paused",
        performance: {
          totalReturn: "+9.7%",
          winRate: "65%",
          maxDrawdown: "-6.8%",
          sharpeRatio: "1.12",
        },
      },
    ]
    setStrategies(sampleStrategies)
  }, [])

  const handleAssetToggle = (asset: string) => {
    setNewStrategy((prev) => ({
      ...prev,
      assets: prev.assets.includes(asset) ? prev.assets.filter((a) => a !== asset) : [...prev.assets, asset],
    }))
  }

  const handleIndicatorToggle = (indicator: string) => {
    setNewStrategy((prev) => ({
      ...prev,
      indicators: prev.indicators.includes(indicator)
        ? prev.indicators.filter((i) => i !== indicator)
        : [...prev.indicators, indicator],
    }))
  }

  const createStrategy = () => {
    if (!newStrategy.name.trim() || newStrategy.assets.length === 0) {
      alert("Please enter a strategy name and select at least one cryptocurrency.")
      return
    }

    const strategy: Strategy = {
      id: Date.now().toString(),
      name: newStrategy.name.trim(),
      description: newStrategy.description.trim() || "Custom crypto trading strategy",
      riskLevel: newStrategy.riskLevel,
      expectedReturn:
        newStrategy.riskLevel === "High" ? "15-30%" : newStrategy.riskLevel === "Medium" ? "8-18%" : "5-12%",
      assets: [...newStrategy.assets],
      indicators: [...newStrategy.indicators],
      timeframe: newStrategy.timeframe,
      status: "Draft",
      performance: {
        totalReturn: "0%",
        winRate: "0%",
        maxDrawdown: "0%",
        sharpeRatio: "0",
      },
    }

    setStrategies((prev) => [...prev, strategy])

    // Reset form
    setNewStrategy({
      name: "",
      description: "",
      riskLevel: "Medium",
      assets: [],
      indicators: [],
      timeframe: "1h",
    })

    // Show success message
    alert(`Strategy "${strategy.name}" created successfully!`)
  }

  const deleteStrategy = (strategyId: string) => {
    setStrategies((prev) => prev.filter((strategy) => strategy.id !== strategyId))
  }

  const updateStrategyStatus = (strategyId: string, newStatus: "Active" | "Paused" | "Draft") => {
    setStrategies((prev) =>
      prev.map((strategy) => (strategy.id === strategyId ? { ...strategy, status: newStatus } : strategy)),
    )
  }

  const getSignalColor = (signal: string) => {
    switch (signal) {
      case "BUY":
        return "text-green-400"
      case "SELL":
        return "text-red-400"
      default:
        return "text-yellow-400"
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low":
        return "bg-green-500/20 text-green-400"
      case "Medium":
        return "bg-yellow-500/20 text-yellow-400"
      case "High":
        return "bg-red-500/20 text-red-400"
      default:
        return "bg-gray-500/20 text-gray-400"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-500/20 text-green-400"
      case "Paused":
        return "bg-yellow-500/20 text-yellow-400"
      case "Draft":
        return "bg-gray-500/20 text-gray-400"
      default:
        return "bg-gray-500/20 text-gray-400"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Active":
        return <Play className="h-3 w-3" />
      case "Paused":
        return <Pause className="h-3 w-3" />
      case "Draft":
        return <FileText className="h-3 w-3" />
      default:
        return <FileText className="h-3 w-3" />
    }
  }

  const activeStrategiesCount = strategies.filter((s) => s.status === "Active").length

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push("/dashboard")}
              className="border-gray-700 text-white hover:bg-gray-800"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2">
                <Brain className="h-8 w-8 text-blue-400" />
                AI Strategy Builder
              </h1>
              <p className="text-gray-400 mt-2">Create and manage AI-powered crypto trading strategies</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-400">Active Strategies</p>
              <p className="text-2xl font-bold text-green-400">{activeStrategiesCount}</p>
            </div>
            {isAnalyzing && (
              <div className="flex items-center gap-2 text-blue-400">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-400"></div>
                <span className="text-sm">Analyzing Markets...</span>
              </div>
            )}
          </div>
        </div>

        <Tabs defaultValue="signals" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-gray-900">
            <TabsTrigger value="signals" className="data-[state=active]:bg-blue-600">
              Live Signals ({marketSignals.length})
            </TabsTrigger>
            <TabsTrigger value="strategies" className="data-[state=active]:bg-blue-600">
              My Strategies ({strategies.length})
            </TabsTrigger>
            <TabsTrigger value="create" className="data-[state=active]:bg-blue-600">
              Create Strategy
            </TabsTrigger>
          </TabsList>

          {/* Live Market Signals */}
          <TabsContent value="signals" className="space-y-4">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Zap className="h-5 w-5 text-yellow-400" />
                  Live Crypto Signals from Active Strategies
                </CardTitle>
                <CardDescription className="text-gray-400">
                  AI-powered trading signals from your {activeStrategiesCount} active strategies, updated every 30
                  seconds
                </CardDescription>
              </CardHeader>
              <CardContent>
                {marketSignals.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-400 mb-2">No signals available</p>
                    <p className="text-sm text-gray-500">
                      Activate at least one strategy to start receiving live trading signals
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-4">
                    {marketSignals.map((signal, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                        <div className="flex items-center gap-4">
                          <div>
                            <h3 className="font-semibold text-white">{signal.asset}</h3>
                            <p className="text-sm text-gray-400">${signal.price.toLocaleString()}</p>
                            <p className="text-xs text-blue-400">From: {signal.strategy}</p>
                          </div>
                          <Badge className={`${getSignalColor(signal.signal)} bg-transparent border`}>
                            {signal.signal}
                          </Badge>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-400">Confidence:</span>
                            <Progress value={signal.confidence} className="w-20" />
                            <span className="text-sm text-white">{signal.confidence}%</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`text-sm ${signal.change24h >= 0 ? "text-green-400" : "text-red-400"}`}>
                            {signal.change24h >= 0 ? "+" : ""}
                            {signal.change24h}%
                          </p>
                          <p className="text-xs text-gray-400 max-w-xs">{signal.reasoning}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* My Strategies */}
          <TabsContent value="strategies" className="space-y-4">
            <div className="grid gap-4">
              {strategies.map((strategy) => (
                <Card key={strategy.id} className="bg-gray-900 border-gray-800">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-white">{strategy.name}</CardTitle>
                        <CardDescription className="text-gray-400">{strategy.description}</CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getRiskColor(strategy.riskLevel)}>{strategy.riskLevel} Risk</Badge>
                        <Badge className={getStatusColor(strategy.status)}>
                          {getStatusIcon(strategy.status)}
                          <span className="ml-1">{strategy.status}</span>
                        </Badge>

                        {/* Status Control Buttons */}
                        <div className="flex items-center gap-1">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateStrategyStatus(strategy.id, "Active")}
                            disabled={strategy.status === "Active"}
                            className="border-green-700 text-green-400 hover:bg-green-900/20 disabled:opacity-50"
                            title="Set Active"
                          >
                            <Play className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateStrategyStatus(strategy.id, "Paused")}
                            disabled={strategy.status === "Paused"}
                            className="border-yellow-700 text-yellow-400 hover:bg-yellow-900/20 disabled:opacity-50"
                            title="Pause"
                          >
                            <Pause className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateStrategyStatus(strategy.id, "Draft")}
                            disabled={strategy.status === "Draft"}
                            className="border-gray-700 text-gray-400 hover:bg-gray-800 disabled:opacity-50"
                            title="Set Draft"
                          >
                            <FileText className="h-3 w-3" />
                          </Button>
                        </div>

                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setSelectedStrategy(strategy)}
                              className="border-gray-700 text-white hover:bg-gray-800"
                            >
                              <Eye className="h-4 w-4 mr-1" />
                              Preview
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>{selectedStrategy?.name}</DialogTitle>
                              <DialogDescription className="text-gray-400">
                                {selectedStrategy?.description}
                              </DialogDescription>
                            </DialogHeader>
                            {selectedStrategy && (
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <h4 className="font-semibold mb-2 text-white">Strategy Details</h4>
                                    <div className="space-y-2 text-sm">
                                      <div className="flex justify-between">
                                        <span className="text-gray-400">Risk Level:</span>
                                        <Badge className={getRiskColor(selectedStrategy.riskLevel)}>
                                          {selectedStrategy.riskLevel}
                                        </Badge>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-400">Status:</span>
                                        <Badge className={getStatusColor(selectedStrategy.status)}>
                                          {getStatusIcon(selectedStrategy.status)}
                                          <span className="ml-1">{selectedStrategy.status}</span>
                                        </Badge>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-400">Expected Return:</span>
                                        <span className="text-white">{selectedStrategy.expectedReturn}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-400">Timeframe:</span>
                                        <span className="text-white">{selectedStrategy.timeframe}</span>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <h4 className="font-semibold mb-2 text-white">Performance</h4>
                                    <div className="space-y-2 text-sm">
                                      <div className="flex justify-between">
                                        <span className="text-gray-400">Total Return:</span>
                                        <span className="text-green-400">
                                          {selectedStrategy.performance.totalReturn}
                                        </span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-400">Win Rate:</span>
                                        <span className="text-white">{selectedStrategy.performance.winRate}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-400">Max Drawdown:</span>
                                        <span className="text-red-400">{selectedStrategy.performance.maxDrawdown}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-gray-400">Sharpe Ratio:</span>
                                        <span className="text-white">{selectedStrategy.performance.sharpeRatio}</span>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-semibold mb-2 text-white">Crypto Assets</h4>
                                  <div className="flex flex-wrap gap-2">
                                    {selectedStrategy.assets.map((asset) => (
                                      <Badge key={asset} variant="outline" className="border-gray-700 text-gray-300">
                                        {asset}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-semibold mb-2 text-white">Technical Indicators</h4>
                                  <div className="flex flex-wrap gap-2">
                                    {selectedStrategy.indicators.map((indicator) => (
                                      <Badge
                                        key={indicator}
                                        variant="outline"
                                        className="border-gray-700 text-gray-300"
                                      >
                                        {indicator}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            if (confirm(`Are you sure you want to delete "${strategy.name}"?`)) {
                              deleteStrategy(strategy.id)
                            }
                          }}
                          className="border-red-700 text-red-400 hover:bg-red-900/20"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-400">Expected Return</p>
                        <p className="font-semibold text-green-400">{strategy.expectedReturn}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Assets</p>
                        <p className="font-semibold text-white">{strategy.assets.length} Cryptos</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Timeframe</p>
                        <p className="font-semibold text-white">{strategy.timeframe}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Performance</p>
                        <p className="font-semibold text-green-400">{strategy.performance.totalReturn}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Create Strategy */}
          <TabsContent value="create" className="space-y-4">
            {/* Strategy Templates Section */}
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Strategy Templates</CardTitle>
                <CardDescription className="text-gray-400">
                  Choose from proven strategy templates or create your own from scratch
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {strategyTemplates.map((template) => (
                    <div
                      key={template.id}
                      className="p-4 bg-gray-800 rounded-lg border border-gray-700 hover:border-blue-500 cursor-pointer transition-colors"
                      onClick={() => {
                        setNewStrategy({
                          name: template.name,
                          description: template.description,
                          riskLevel: template.riskLevel,
                          assets: [...template.assets],
                          indicators: [...template.indicators],
                          timeframe: template.timeframe,
                        })
                      }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Badge className={getRiskColor(template.riskLevel)} variant="outline">
                          {template.riskLevel}
                        </Badge>
                        <Badge variant="outline" className="border-gray-600 text-gray-400">
                          {template.category}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-white mb-1">{template.name}</h3>
                      <p className="text-xs text-gray-400 mb-3 line-clamp-2">{template.description}</p>
                      <div className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Assets:</span>
                          <span className="text-gray-300">{template.assets.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Timeframe:</span>
                          <span className="text-gray-300">{template.timeframe}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Expected:</span>
                          <span className="text-green-400">{template.expectedReturn}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Custom Strategy Creation */}
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Create Custom Strategy</CardTitle>
                <CardDescription className="text-gray-400">
                  Build a custom AI-powered cryptocurrency trading strategy from scratch
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-white">
                      Strategy Name
                    </Label>
                    <Input
                      id="name"
                      value={newStrategy.name}
                      onChange={(e) => setNewStrategy((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Bitcoin Momentum Pro"
                      className="bg-gray-800 border-gray-700 text-white"
                    />
                  </div>
                  <div>
                    <Label htmlFor="risk" className="text-white">
                      Risk Level
                    </Label>
                    <Select
                      value={newStrategy.riskLevel}
                      onValueChange={(value: "Low" | "Medium" | "High") =>
                        setNewStrategy((prev) => ({ ...prev, riskLevel: value }))
                      }
                    >
                      <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-700">
                        <SelectItem value="Low">Low Risk</SelectItem>
                        <SelectItem value="Medium">Medium Risk</SelectItem>
                        <SelectItem value="High">High Risk</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="description" className="text-white">
                    Description
                  </Label>
                  <Input
                    id="description"
                    value={newStrategy.description}
                    onChange={(e) => setNewStrategy((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder="Describe your strategy..."
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                </div>

                <div>
                  <Label className="text-white">Select Cryptocurrencies</Label>
                  <div className="grid grid-cols-4 gap-2 mt-2">
                    {cryptoAssets.map((asset) => (
                      <div key={asset} className="flex items-center space-x-2">
                        <Checkbox
                          id={asset}
                          checked={newStrategy.assets.includes(asset)}
                          onCheckedChange={() => handleAssetToggle(asset)}
                          className="border-gray-600"
                        />
                        <Label htmlFor={asset} className="text-sm text-gray-300">
                          {asset}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-white">Technical Indicators</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {technicalIndicators.map((indicator) => (
                      <div key={indicator} className="flex items-center space-x-2">
                        <Checkbox
                          id={indicator}
                          checked={newStrategy.indicators.includes(indicator)}
                          onCheckedChange={() => handleIndicatorToggle(indicator)}
                          className="border-gray-600"
                        />
                        <Label htmlFor={indicator} className="text-sm text-gray-300">
                          {indicator}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="timeframe" className="text-white">
                    Trading Timeframe
                  </Label>
                  <Select
                    value={newStrategy.timeframe}
                    onValueChange={(value) => setNewStrategy((prev) => ({ ...prev, timeframe: value }))}
                  >
                    <SelectTrigger className="bg-gray-800 border-gray-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-800 border-gray-700">
                      <SelectItem value="1m">1 Minute</SelectItem>
                      <SelectItem value="5m">5 Minutes</SelectItem>
                      <SelectItem value="15m">15 Minutes</SelectItem>
                      <SelectItem value="1h">1 Hour</SelectItem>
                      <SelectItem value="4h">4 Hours</SelectItem>
                      <SelectItem value="1d">1 Day</SelectItem>
                      <SelectItem value="1w">1 Week</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-4">
                  <Button
                    onClick={() => {
                      setNewStrategy({
                        name: "",
                        description: "",
                        riskLevel: "Medium",
                        assets: [],
                        indicators: [],
                        timeframe: "1h",
                      })
                    }}
                    variant="outline"
                    className="flex-1 border-gray-700 text-white hover:bg-gray-800"
                  >
                    Clear Form
                  </Button>
                  <Button
                    onClick={createStrategy}
                    disabled={!newStrategy.name || newStrategy.assets.length === 0}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    <Target className="h-4 w-4 mr-2" />
                    Create Strategy
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
