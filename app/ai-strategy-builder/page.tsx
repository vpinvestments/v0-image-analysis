"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Navigation } from "@/components/navigation"
import {
  Brain,
  Play,
  Save,
  Download,
  Upload,
  Settings,
  TrendingUp,
  BarChart3,
  Target,
  Shield,
  Zap,
  Activity,
  CheckCircle,
  ArrowLeft,
  Eye,
  Lightbulb,
  Trash2,
  Edit,
  Copy,
  AlertTriangle,
} from "lucide-react"
import Link from "next/link"

interface Strategy {
  id: string
  name: string
  description: string
  type: string
  riskLevel: string
  expectedReturn: string
  maxDrawdown: string
  timeframe: string
  status: "draft" | "active" | "backtesting" | "completed" | "paused"
  createdAt: string
  lastModified: string
  assets: string[]
  indicators: string[]
  riskTolerance: number
  initialCapital: number
  performance?: {
    totalReturn: number
    annualizedReturn: number
    sharpeRatio: number
    maxDrawdown: number
    winRate: number
    totalTrades: number
    profitFactor: number
    volatility: number
  }
}

interface BacktestResult {
  totalReturn: string
  annualizedReturn: string
  sharpeRatio: string
  maxDrawdown: string
  winRate: string
  totalTrades: number
  profitFactor: string
  volatility: string
  monthlyReturns: number[]
  equityCurve: { date: string; value: number }[]
  trades: { date: string; symbol: string; action: string; price: number; quantity: number; pnl: number }[]
}

export default function AIStrategyBuilderPage() {
  const [activeTab, setActiveTab] = useState("builder")
  const [strategyName, setStrategyName] = useState("")
  const [strategyDescription, setStrategyDescription] = useState("")
  const [selectedAssets, setSelectedAssets] = useState<string[]>([])
  const [selectedIndicators, setSelectedIndicators] = useState<string[]>([])
  const [riskTolerance, setRiskTolerance] = useState([50])
  const [timeframe, setTimeframe] = useState("")
  const [strategyType, setStrategyType] = useState("")
  const [initialCapital, setInitialCapital] = useState(10000)
  const [commission, setCommission] = useState(0.1)
  const [isBacktesting, setIsBacktesting] = useState(false)
  const [isGeneratingStrategy, setIsGeneratingStrategy] = useState(false)
  const [backtestResults, setBacktestResults] = useState<BacktestResult | null>(null)
  const [strategies, setStrategies] = useState<Strategy[]>([])
  const [selectedStrategy, setSelectedStrategy] = useState<Strategy | null>(null)
  const [startDate, setStartDate] = useState("2023-01-01")
  const [endDate, setEndDate] = useState("2024-01-01")

  // Load strategies from localStorage on component mount
  useEffect(() => {
    const savedStrategies = localStorage.getItem("ai-strategies")
    if (savedStrategies) {
      setStrategies(JSON.parse(savedStrategies))
    }
  }, [])

  // Save strategies to localStorage whenever strategies change
  useEffect(() => {
    localStorage.setItem("ai-strategies", JSON.stringify(strategies))
  }, [strategies])

  const strategyTemplates = [
    {
      name: "Momentum Breakout",
      description: "Captures strong price movements with AI confirmation",
      type: "Momentum",
      riskLevel: "High",
      icon: TrendingUp,
      color: "green",
      assets: ["BTC", "ETH", "AAPL", "TSLA"],
      indicators: ["RSI", "MACD", "Volume Profile"],
      riskTolerance: 75,
    },
    {
      name: "Mean Reversion",
      description: "Profits from price corrections using statistical models",
      type: "Mean Reversion",
      riskLevel: "Medium",
      icon: BarChart3,
      color: "blue",
      assets: ["SPY", "QQQ", "BTC", "ETH"],
      indicators: ["Bollinger Bands", "RSI", "Stochastic"],
      riskTolerance: 45,
    },
    {
      name: "Trend Following",
      description: "Rides long-term trends with AI trend detection",
      type: "Trend Following",
      riskLevel: "Medium",
      icon: TrendingUp,
      color: "purple",
      assets: ["BTC", "ETH", "SPY", "GLD"],
      indicators: ["EMA", "MACD", "ATR"],
      riskTolerance: 55,
    },
    {
      name: "Arbitrage Hunter",
      description: "Exploits price differences across markets",
      type: "Arbitrage",
      riskLevel: "Low",
      icon: Target,
      color: "cyan",
      assets: ["BTC", "ETH", "EUR/USD"],
      indicators: ["Volume Profile", "ATR"],
      riskTolerance: 25,
    },
    {
      name: "Volatility Harvester",
      description: "Profits from market volatility using AI predictions",
      type: "Volatility",
      riskLevel: "High",
      icon: Activity,
      color: "orange",
      assets: ["BTC", "ETH", "TSLA", "NVDA"],
      indicators: ["ATR", "Bollinger Bands", "Stochastic"],
      riskTolerance: 80,
    },
    {
      name: "Risk Parity",
      description: "Balanced risk allocation with AI optimization",
      type: "Risk Parity",
      riskLevel: "Low",
      icon: Shield,
      color: "red",
      assets: ["SPY", "QQQ", "GLD", "BTC"],
      indicators: ["ATR", "EMA"],
      riskTolerance: 30,
    },
  ]

  const availableAssets = [
    { symbol: "BTC", name: "Bitcoin", type: "Crypto", price: 43250 },
    { symbol: "ETH", name: "Ethereum", type: "Crypto", price: 2580 },
    { symbol: "AAPL", name: "Apple Inc.", type: "Stock", price: 195.5 },
    { symbol: "MSFT", name: "Microsoft", type: "Stock", price: 378.85 },
    { symbol: "GOOGL", name: "Alphabet", type: "Stock", price: 142.65 },
    { symbol: "TSLA", name: "Tesla", type: "Stock", price: 248.42 },
    { symbol: "NVDA", name: "NVIDIA", type: "Stock", price: 722.48 },
    { symbol: "SPY", name: "S&P 500 ETF", type: "ETF", price: 478.32 },
    { symbol: "QQQ", name: "Nasdaq ETF", type: "ETF", price: 408.67 },
    { symbol: "GLD", name: "Gold ETF", type: "Commodity", price: 185.23 },
    { symbol: "EUR/USD", name: "Euro/Dollar", type: "Forex", price: 1.0842 },
  ]

  const indicators = [
    { name: "RSI", description: "Relative Strength Index", category: "Momentum", enabled: false },
    { name: "MACD", description: "Moving Average Convergence Divergence", category: "Trend", enabled: false },
    { name: "Bollinger Bands", description: "Volatility Bands", category: "Volatility", enabled: false },
    { name: "Stochastic", description: "Stochastic Oscillator", category: "Momentum", enabled: false },
    { name: "ATR", description: "Average True Range", category: "Volatility", enabled: false },
    { name: "EMA", description: "Exponential Moving Average", category: "Trend", enabled: false },
    { name: "Volume Profile", description: "Volume at Price", category: "Volume", enabled: false },
    { name: "Fibonacci", description: "Fibonacci Retracements", category: "Support/Resistance", enabled: false },
  ]

  const generateAIStrategy = async () => {
    setIsGeneratingStrategy(true)

    // Simulate AI strategy generation
    await new Promise((resolve) => setTimeout(resolve, 3000))

    const aiSuggestions = {
      name: "AI-Generated Momentum Strategy",
      description: "AI-optimized momentum strategy based on market conditions and risk profile",
      type: "momentum",
      assets: ["BTC", "ETH", "AAPL", "TSLA"],
      indicators: ["RSI", "MACD", "Volume Profile"],
      riskTolerance: Math.min(Math.max(riskTolerance[0] + Math.random() * 20 - 10, 0), 100),
      timeframe: "1h",
    }

    setStrategyName(aiSuggestions.name)
    setStrategyDescription(aiSuggestions.description)
    setStrategyType(aiSuggestions.type)
    setSelectedAssets(aiSuggestions.assets)
    setSelectedIndicators(aiSuggestions.indicators)
    setRiskTolerance([aiSuggestions.riskTolerance])
    setTimeframe(aiSuggestions.timeframe)

    setIsGeneratingStrategy(false)
  }

  const saveStrategy = () => {
    if (!strategyName.trim()) {
      alert("Please enter a strategy name")
      return
    }

    const newStrategy: Strategy = {
      id: Date.now().toString(),
      name: strategyName,
      description: strategyDescription,
      type: strategyType,
      riskLevel: riskTolerance[0] > 70 ? "High" : riskTolerance[0] > 40 ? "Medium" : "Low",
      expectedReturn: `${(riskTolerance[0] * 0.3 + Math.random() * 10).toFixed(1)}%`,
      maxDrawdown: `${(riskTolerance[0] * 0.15 + Math.random() * 5).toFixed(1)}%`,
      timeframe: timeframe,
      status: "draft",
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString(),
      assets: selectedAssets,
      indicators: selectedIndicators,
      riskTolerance: riskTolerance[0],
      initialCapital: initialCapital,
    }

    setStrategies((prev) => [...prev, newStrategy])
    alert("Strategy saved successfully!")
  }

  const deleteStrategy = (id: string) => {
    if (confirm("Are you sure you want to delete this strategy?")) {
      setStrategies((prev) => prev.filter((s) => s.id !== id))
    }
  }

  const duplicateStrategy = (strategy: Strategy) => {
    const duplicated: Strategy = {
      ...strategy,
      id: Date.now().toString(),
      name: `${strategy.name} (Copy)`,
      status: "draft",
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString(),
    }
    setStrategies((prev) => [...prev, duplicated])
  }

  const loadTemplate = (template: (typeof strategyTemplates)[0]) => {
    setStrategyName(template.name)
    setStrategyDescription(template.description)
    setStrategyType(template.type.toLowerCase().replace(" ", "-"))
    setSelectedAssets(template.assets)
    setSelectedIndicators(template.indicators)
    setRiskTolerance([template.riskTolerance])
    setActiveTab("builder")
  }

  const handleBacktest = async () => {
    if (!strategyName.trim()) {
      alert("Please create a strategy first")
      return
    }

    setIsBacktesting(true)

    // Simulate backtesting process with realistic data
    await new Promise((resolve) => setTimeout(resolve, 4000))

    const baseReturn = riskTolerance[0] * 0.4 + Math.random() * 20 - 10
    const volatility = riskTolerance[0] * 0.2 + Math.random() * 10
    const sharpe = (baseReturn - 2) / volatility
    const maxDD = Math.min(volatility * 0.8, 25)
    const winRate = 45 + Math.random() * 30
    const totalTrades = Math.floor(50 + Math.random() * 200)

    // Generate monthly returns
    const monthlyReturns = Array.from({ length: 12 }, () => (Math.random() - 0.5) * volatility * 2)

    // Generate equity curve
    const equityCurve = Array.from({ length: 252 }, (_, i) => ({
      date: new Date(2023, 0, i + 1).toISOString().split("T")[0],
      value: initialCapital * (1 + (baseReturn / 100) * (i / 252) + (Math.random() - 0.5) * 0.1),
    }))

    // Generate sample trades
    const trades = Array.from({ length: Math.min(totalTrades, 20) }, (_, i) => ({
      date: new Date(2023, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1)
        .toISOString()
        .split("T")[0],
      symbol: selectedAssets[Math.floor(Math.random() * selectedAssets.length)] || "BTC",
      action: Math.random() > 0.5 ? "BUY" : "SELL",
      price: Math.random() * 1000 + 100,
      quantity: Math.random() * 10 + 1,
      pnl: (Math.random() - 0.4) * 1000,
    }))

    const results: BacktestResult = {
      totalReturn: `${baseReturn > 0 ? "+" : ""}${baseReturn.toFixed(1)}%`,
      annualizedReturn: `${baseReturn > 0 ? "+" : ""}${(baseReturn * 0.8).toFixed(1)}%`,
      sharpeRatio: sharpe.toFixed(2),
      maxDrawdown: `-${maxDD.toFixed(1)}%`,
      winRate: `${winRate.toFixed(1)}%`,
      totalTrades: totalTrades,
      profitFactor: (1 + Math.random()).toFixed(2),
      volatility: `${volatility.toFixed(1)}%`,
      monthlyReturns,
      equityCurve,
      trades,
    }

    setBacktestResults(results)
    setIsBacktesting(false)
  }

  const exportStrategy = (strategy: Strategy) => {
    const exportData = {
      ...strategy,
      exportedAt: new Date().toISOString(),
      version: "1.0",
    }

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${strategy.name.replace(/\s+/g, "_")}_strategy.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "backtesting":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "completed":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30"
      case "paused":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "draft":
        return "bg-orange-500/20 text-orange-400 border-orange-500/30"
      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/30"
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case "high":
        return "text-red-400"
      case "medium":
        return "text-yellow-400"
      case "low":
        return "text-green-400"
      default:
        return "text-slate-400"
    }
  }

  const getTemplateColor = (color: string) => {
    const colors = {
      green: "border-green-500/20 hover:border-green-500/40 bg-green-500/5",
      blue: "border-blue-500/20 hover:border-blue-500/40 bg-blue-500/5",
      purple: "border-purple-500/20 hover:border-purple-500/40 bg-purple-500/5",
      cyan: "border-cyan-500/20 hover:border-cyan-500/40 bg-cyan-500/5",
      orange: "border-orange-500/20 hover:border-orange-500/40 bg-orange-500/5",
      red: "border-red-500/20 hover:border-red-500/40 bg-red-500/5",
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  const getTemplateIconColor = (color: string) => {
    const colors = {
      green: "text-green-400",
      blue: "text-blue-400",
      purple: "text-purple-400",
      cyan: "text-cyan-400",
      orange: "text-orange-400",
      red: "text-red-400",
    }
    return colors[color as keyof typeof colors] || colors.blue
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
                <h1 className="text-4xl font-bold text-white flex items-center">
                  <Brain className="w-8 h-8 mr-3 text-cyan-400" />
                  AI Strategy Builder
                </h1>
                <p className="text-slate-400 mt-2">Create, backtest, and deploy AI-powered trading strategies</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                className="border-slate-600 text-slate-300 hover:bg-slate-800 bg-transparent"
                onClick={() => document.getElementById("file-upload")?.click()}
              >
                <Upload className="w-4 h-4 mr-2" />
                Import
              </Button>
              <input
                id="file-upload"
                type="file"
                accept=".json"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) {
                    const reader = new FileReader()
                    reader.onload = (event) => {
                      try {
                        const strategy = JSON.parse(event.target?.result as string)
                        setStrategies((prev) => [...prev, { ...strategy, id: Date.now().toString() }])
                        alert("Strategy imported successfully!")
                      } catch (error) {
                        alert("Invalid strategy file")
                      }
                    }
                    reader.readAsText(file)
                  }
                }}
              />
              <Button
                onClick={saveStrategy}
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Strategy
              </Button>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="bg-slate-900/50 border-slate-700">
              <TabsTrigger
                value="builder"
                className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
              >
                <Settings className="w-4 h-4 mr-2" />
                Strategy Builder
              </TabsTrigger>
              <TabsTrigger
                value="backtest"
                className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                Backtest
              </TabsTrigger>
              <TabsTrigger
                value="strategies"
                className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
              >
                <Brain className="w-4 h-4 mr-2" />
                My Strategies ({strategies.length})
              </TabsTrigger>
              <TabsTrigger
                value="templates"
                className="data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
              >
                <Lightbulb className="w-4 h-4 mr-2" />
                Templates
              </TabsTrigger>
            </TabsList>

            {/* Strategy Builder Tab */}
            <TabsContent value="builder" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Strategy Configuration */}
                <div className="lg:col-span-2 space-y-6">
                  <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                    <CardHeader>
                      <CardTitle className="text-white">Strategy Configuration</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="strategy-name" className="text-slate-300">
                            Strategy Name *
                          </Label>
                          <Input
                            id="strategy-name"
                            value={strategyName}
                            onChange={(e) => setStrategyName(e.target.value)}
                            placeholder="Enter strategy name"
                            className="bg-slate-800/50 border-slate-600 text-white"
                          />
                        </div>
                        <div>
                          <Label htmlFor="strategy-type" className="text-slate-300">
                            Strategy Type
                          </Label>
                          <Select value={strategyType} onValueChange={setStrategyType}>
                            <SelectTrigger className="bg-slate-800/50 border-slate-600 text-white">
                              <SelectValue placeholder="Select strategy type" />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-800 border-slate-600">
                              <SelectItem value="momentum">Momentum</SelectItem>
                              <SelectItem value="mean-reversion">Mean Reversion</SelectItem>
                              <SelectItem value="trend-following">Trend Following</SelectItem>
                              <SelectItem value="arbitrage">Arbitrage</SelectItem>
                              <SelectItem value="volatility">Volatility</SelectItem>
                              <SelectItem value="risk-parity">Risk Parity</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="strategy-description" className="text-slate-300">
                          Description
                        </Label>
                        <Textarea
                          id="strategy-description"
                          value={strategyDescription}
                          onChange={(e) => setStrategyDescription(e.target.value)}
                          placeholder="Describe your strategy..."
                          className="bg-slate-800/50 border-slate-600 text-white"
                          rows={3}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-slate-300">Initial Capital</Label>
                          <Input
                            type="number"
                            value={initialCapital}
                            onChange={(e) => setInitialCapital(Number(e.target.value))}
                            className="bg-slate-800/50 border-slate-600 text-white"
                          />
                        </div>
                        <div>
                          <Label htmlFor="timeframe" className="text-slate-300">
                            Timeframe
                          </Label>
                          <Select value={timeframe} onValueChange={setTimeframe}>
                            <SelectTrigger className="bg-slate-800/50 border-slate-600 text-white">
                              <SelectValue placeholder="Select timeframe" />
                            </SelectTrigger>
                            <SelectContent className="bg-slate-800 border-slate-600">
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
                      </div>

                      <div>
                        <Label className="text-slate-300">Risk Tolerance: {riskTolerance[0]}%</Label>
                        <Slider
                          value={riskTolerance}
                          onValueChange={setRiskTolerance}
                          max={100}
                          step={1}
                          className="mt-2"
                        />
                        <div className="flex justify-between text-xs text-slate-400 mt-1">
                          <span>Conservative</span>
                          <span>Moderate</span>
                          <span>Aggressive</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Asset Selection */}
                  <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                    <CardHeader>
                      <CardTitle className="text-white">Asset Selection ({selectedAssets.length} selected)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                        {availableAssets.map((asset) => (
                          <div
                            key={asset.symbol}
                            className={`p-3 rounded-lg border cursor-pointer transition-all ${
                              selectedAssets.includes(asset.symbol)
                                ? "border-cyan-500/50 bg-cyan-500/10"
                                : "border-slate-600 bg-slate-800/30 hover:border-slate-500"
                            }`}
                            onClick={() => {
                              if (selectedAssets.includes(asset.symbol)) {
                                setSelectedAssets(selectedAssets.filter((s) => s !== asset.symbol))
                              } else {
                                setSelectedAssets([...selectedAssets, asset.symbol])
                              }
                            }}
                          >
                            <div className="text-white font-medium text-sm">{asset.symbol}</div>
                            <div className="text-slate-400 text-xs">{asset.name}</div>
                            <div className="flex items-center justify-between mt-1">
                              <Badge className="text-xs bg-slate-700 text-slate-300">{asset.type}</Badge>
                              <span className="text-xs text-green-400">${asset.price.toLocaleString()}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Technical Indicators */}
                  <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                    <CardHeader>
                      <CardTitle className="text-white">
                        Technical Indicators ({selectedIndicators.length} selected)
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {indicators.map((indicator, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-lg">
                            <div>
                              <div className="text-white text-sm font-medium">{indicator.name}</div>
                              <div className="text-slate-400 text-xs">{indicator.description}</div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Badge className="bg-slate-700 text-slate-300 text-xs">{indicator.category}</Badge>
                              <Switch
                                checked={selectedIndicators.includes(indicator.name)}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setSelectedIndicators([...selectedIndicators, indicator.name])
                                  } else {
                                    setSelectedIndicators(selectedIndicators.filter((i) => i !== indicator.name))
                                  }
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* AI Assistant & Preview */}
                <div className="space-y-6">
                  <Card className="bg-slate-900/50 backdrop-blur-xl border-cyan-500/20">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Brain className="w-5 h-5 mr-2 text-cyan-400" />
                        AI Assistant
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <Brain className="w-5 h-5 text-cyan-400 mt-0.5" />
                          <div>
                            <div className="text-cyan-400 text-sm font-medium">AI Suggestion</div>
                            <div className="text-slate-300 text-sm mt-1">
                              {selectedAssets.length > 0
                                ? `Based on your selected assets (${selectedAssets.join(", ")}), consider adding RSI and MACD indicators for better momentum detection.`
                                : "Select some assets first, then I'll provide personalized recommendations for your strategy."}
                            </div>
                          </div>
                        </div>
                      </div>
                      <Button
                        onClick={generateAIStrategy}
                        disabled={isGeneratingStrategy}
                        className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white"
                      >
                        {isGeneratingStrategy ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                            Generating...
                          </>
                        ) : (
                          <>
                            <Zap className="w-4 h-4 mr-2" />
                            Generate AI Strategy
                          </>
                        )}
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                    <CardHeader>
                      <CardTitle className="text-white">Strategy Preview</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Name:</span>
                          <span className="text-white text-sm">{strategyName || "Not set"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Assets Selected:</span>
                          <span className="text-white">{selectedAssets.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Indicators:</span>
                          <span className="text-white">{selectedIndicators.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Risk Level:</span>
                          <span
                            className={getRiskColor(
                              riskTolerance[0] > 70 ? "High" : riskTolerance[0] > 40 ? "Medium" : "Low",
                            )}
                          >
                            {riskTolerance[0] > 70 ? "High" : riskTolerance[0] > 40 ? "Medium" : "Low"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Timeframe:</span>
                          <span className="text-white">{timeframe || "Not set"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Initial Capital:</span>
                          <span className="text-white">${initialCapital.toLocaleString()}</span>
                        </div>
                      </div>
                      <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white">
                        <Eye className="w-4 h-4 mr-2" />
                        Preview Strategy
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Backtest Tab */}
            <TabsContent value="backtest" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                    <CardHeader>
                      <CardTitle className="text-white">Backtest Configuration</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-slate-300">Start Date</Label>
                          <Input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="bg-slate-800/50 border-slate-600 text-white"
                          />
                        </div>
                        <div>
                          <Label className="text-slate-300">End Date</Label>
                          <Input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="bg-slate-800/50 border-slate-600 text-white"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-slate-300">Initial Capital</Label>
                          <Input
                            type="number"
                            value={initialCapital}
                            onChange={(e) => setInitialCapital(Number(e.target.value))}
                            className="bg-slate-800/50 border-slate-600 text-white"
                          />
                        </div>
                        <div>
                          <Label className="text-slate-300">Commission (%)</Label>
                          <Input
                            type="number"
                            step="0.01"
                            value={commission}
                            onChange={(e) => setCommission(Number(e.target.value))}
                            className="bg-slate-800/50 border-slate-600 text-white"
                          />
                        </div>
                      </div>

                      {!strategyName && (
                        <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-lg">
                          <div className="flex items-center space-x-2">
                            <AlertTriangle className="w-5 h-5 text-orange-400" />
                            <span className="text-orange-400 text-sm">
                              Please create a strategy first in the Builder tab
                            </span>
                          </div>
                        </div>
                      )}

                      <Button
                        onClick={handleBacktest}
                        disabled={isBacktesting || !strategyName}
                        className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                      >
                        {isBacktesting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                            Running Backtest...
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4 mr-2" />
                            Run Backtest
                          </>
                        )}
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Backtest Results Details */}
                  {backtestResults && (
                    <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                      <CardHeader>
                        <CardTitle className="text-white">Detailed Results</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {/* Monthly Returns */}
                        <div>
                          <h4 className="text-white font-medium mb-3">Monthly Returns</h4>
                          <div className="grid grid-cols-6 gap-2">
                            {backtestResults.monthlyReturns.map((ret, i) => (
                              <div key={i} className="text-center">
                                <div className="text-xs text-slate-400">
                                  {new Date(2023, i).toLocaleDateString("en", { month: "short" })}
                                </div>
                                <div className={`text-sm font-medium ${ret >= 0 ? "text-green-400" : "text-red-400"}`}>
                                  {ret >= 0 ? "+" : ""}
                                  {ret.toFixed(1)}%
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Recent Trades */}
                        <div>
                          <h4 className="text-white font-medium mb-3">Recent Trades</h4>
                          <div className="space-y-2 max-h-48 overflow-y-auto">
                            {backtestResults.trades.slice(0, 10).map((trade, i) => (
                              <div key={i} className="flex items-center justify-between p-2 bg-slate-800/30 rounded">
                                <div className="flex items-center space-x-3">
                                  <Badge
                                    className={
                                      trade.action === "BUY"
                                        ? "bg-green-500/20 text-green-400"
                                        : "bg-red-500/20 text-red-400"
                                    }
                                  >
                                    {trade.action}
                                  </Badge>
                                  <span className="text-white text-sm">{trade.symbol}</span>
                                  <span className="text-slate-400 text-xs">{trade.date}</span>
                                </div>
                                <div className="text-right">
                                  <div className="text-white text-sm">${trade.price.toFixed(2)}</div>
                                  <div className={`text-xs ${trade.pnl >= 0 ? "text-green-400" : "text-red-400"}`}>
                                    {trade.pnl >= 0 ? "+" : ""}${trade.pnl.toFixed(2)}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>

                <div>
                  {backtestResults && (
                    <Card className="bg-slate-900/50 backdrop-blur-xl border-green-500/20">
                      <CardHeader>
                        <CardTitle className="text-white flex items-center">
                          <CheckCircle className="w-5 h-5 mr-2 text-green-400" />
                          Backtest Results
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Total Return:</span>
                            <span className="text-green-400 font-medium">{backtestResults.totalReturn}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Annualized Return:</span>
                            <span className="text-green-400 font-medium">{backtestResults.annualizedReturn}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Sharpe Ratio:</span>
                            <span className="text-cyan-400 font-medium">{backtestResults.sharpeRatio}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Max Drawdown:</span>
                            <span className="text-red-400 font-medium">{backtestResults.maxDrawdown}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Win Rate:</span>
                            <span className="text-blue-400 font-medium">{backtestResults.winRate}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Total Trades:</span>
                            <span className="text-white font-medium">{backtestResults.totalTrades}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Profit Factor:</span>
                            <span className="text-purple-400 font-medium">{backtestResults.profitFactor}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Volatility:</span>
                            <span className="text-yellow-400 font-medium">{backtestResults.volatility}</span>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-slate-700">
                          <Button
                            onClick={() => {
                              const blob = new Blob([JSON.stringify(backtestResults, null, 2)], {
                                type: "application/json",
                              })
                              const url = URL.createObjectURL(blob)
                              const a = document.createElement("a")
                              a.href = url
                              a.download = `backtest_results_${Date.now()}.json`
                              document.body.appendChild(a)
                              a.click()
                              document.body.removeChild(a)
                              URL.revokeObjectURL(url)
                            }}
                            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Export Results
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* My Strategies Tab */}
            <TabsContent value="strategies" className="space-y-6">
              {strategies.length === 0 ? (
                <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                  <CardContent className="text-center py-12">
                    <Brain className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-2">No Strategies Yet</h3>
                    <p className="text-slate-400 mb-6">Create your first AI-powered trading strategy to get started</p>
                    <Button
                      onClick={() => setActiveTab("builder")}
                      className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white"
                    >
                      <Settings className="w-4 h-4 mr-2" />
                      Create Strategy
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {strategies.map((strategy) => (
                    <Card
                      key={strategy.id}
                      className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50 hover:border-slate-600/50 transition-all"
                    >
                      <CardHeader>
                        <div className="flex items-center justify-between mb-2">
                          <Badge className={getStatusColor(strategy.status)}>{strategy.status}</Badge>
                          <div className="flex items-center space-x-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="w-8 h-8 text-slate-400 hover:text-white"
                              onClick={() => exportStrategy(strategy)}
                            >
                              <Download className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="w-8 h-8 text-slate-400 hover:text-white"
                              onClick={() => duplicateStrategy(strategy)}
                            >
                              <Copy className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="w-8 h-8 text-slate-400 hover:text-red-400"
                              onClick={() => deleteStrategy(strategy.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                        <CardTitle className="text-white text-lg">{strategy.name}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-slate-300 text-sm mb-4">{strategy.description}</p>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Type:</span>
                            <span className="text-white">{strategy.type}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Risk:</span>
                            <span className={getRiskColor(strategy.riskLevel)}>{strategy.riskLevel}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Assets:</span>
                            <span className="text-white">{strategy.assets.length}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Indicators:</span>
                            <span className="text-white">{strategy.indicators.length}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Expected Return:</span>
                            <span className="text-green-400">{strategy.expectedReturn}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Max Drawdown:</span>
                            <span className="text-red-400">{strategy.maxDrawdown}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Timeframe:</span>
                            <span className="text-white">{strategy.timeframe}</span>
                          </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-700">
                          <div className="text-xs text-slate-500 mb-3">
                            Created: {new Date(strategy.createdAt).toLocaleDateString()}
                          </div>
                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-800 bg-transparent"
                              onClick={() => {
                                setStrategyName(strategy.name)
                                setStrategyDescription(strategy.description)
                                setStrategyType(strategy.type)
                                setSelectedAssets(strategy.assets)
                                setSelectedIndicators(strategy.indicators)
                                setRiskTolerance([strategy.riskTolerance])
                                setInitialCapital(strategy.initialCapital)
                                setActiveTab("builder")
                              }}
                            >
                              <Edit className="w-3 h-3 mr-1" />
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                              onClick={() => {
                                setSelectedStrategy(strategy)
                                setActiveTab("backtest")
                              }}
                            >
                              <Play className="w-3 h-3 mr-1" />
                              Test
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Templates Tab */}
            <TabsContent value="templates" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {strategyTemplates.map((template, index) => (
                  <Card
                    key={index}
                    className={`backdrop-blur-xl transition-all duration-300 hover:scale-105 cursor-pointer ${getTemplateColor(template.color)}`}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <template.icon className={`w-8 h-8 ${getTemplateIconColor(template.color)}`} />
                        <Badge className="bg-slate-700 text-slate-300">{template.riskLevel} Risk</Badge>
                      </div>
                      <CardTitle className="text-white text-lg">{template.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-300 text-sm mb-4">{template.description}</p>
                      <div className="space-y-2 text-sm mb-4">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Type:</span>
                          <span className="text-white">{template.type}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Assets:</span>
                          <span className="text-white">{template.assets.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Indicators:</span>
                          <span className="text-white">{template.indicators.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Risk Tolerance:</span>
                          <span className="text-white">{template.riskTolerance}%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex flex-wrap gap-1">
                          {template.assets.slice(0, 3).map((asset) => (
                            <Badge key={asset} className="text-xs bg-slate-800 text-slate-300">
                              {asset}
                            </Badge>
                          ))}
                          {template.assets.length > 3 && (
                            <Badge className="text-xs bg-slate-800 text-slate-300">+{template.assets.length - 3}</Badge>
                          )}
                        </div>
                        <Button
                          size="sm"
                          onClick={() => loadTemplate(template)}
                          className="bg-gradient-to-r from-slate-700 to-slate-600 hover:from-slate-600 hover:to-slate-500 text-white"
                        >
                          Use Template
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
