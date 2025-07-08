"use client"

import { useState } from "react"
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
  Code,
  Lightbulb,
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
  status: "draft" | "active" | "backtesting" | "completed"
  createdAt: string
  lastModified: string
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
}

export default function AIStrategyBuilderPage() {
  const [activeTab, setActiveTab] = useState("builder")
  const [strategyName, setStrategyName] = useState("")
  const [strategyDescription, setStrategyDescription] = useState("")
  const [selectedAssets, setSelectedAssets] = useState<string[]>([])
  const [riskTolerance, setRiskTolerance] = useState([50])
  const [timeframe, setTimeframe] = useState("")
  const [strategyType, setStrategyType] = useState("")
  const [isBacktesting, setIsBacktesting] = useState(false)
  const [backtestResults, setBacktestResults] = useState<BacktestResult | null>(null)

  const [strategies, setStrategies] = useState<Strategy[]>([])

  const strategyTemplates = [
    {
      name: "Momentum Breakout",
      description: "Captures strong price movements with AI confirmation",
      type: "Momentum",
      riskLevel: "High",
      icon: TrendingUp,
      color: "green",
    },
    {
      name: "Mean Reversion",
      description: "Profits from price corrections using statistical models",
      type: "Mean Reversion",
      riskLevel: "Medium",
      icon: BarChart3,
      color: "blue",
    },
    {
      name: "Trend Following",
      description: "Rides long-term trends with AI trend detection",
      type: "Trend Following",
      riskLevel: "Medium",
      icon: TrendingUp,
      color: "purple",
    },
    {
      name: "Arbitrage Hunter",
      description: "Exploits price differences across markets",
      type: "Arbitrage",
      riskLevel: "Low",
      icon: Target,
      color: "cyan",
    },
    {
      name: "Volatility Harvester",
      description: "Profits from market volatility using AI predictions",
      type: "Volatility",
      riskLevel: "High",
      icon: Activity,
      color: "orange",
    },
    {
      name: "Risk Parity",
      description: "Balanced risk allocation with AI optimization",
      type: "Risk Parity",
      riskLevel: "Low",
      icon: Shield,
      color: "red",
    },
  ]

  const availableAssets = [
    { symbol: "BTC", name: "Bitcoin", type: "Crypto" },
    { symbol: "ETH", name: "Ethereum", type: "Crypto" },
    { symbol: "AAPL", name: "Apple Inc.", type: "Stock" },
    { symbol: "MSFT", name: "Microsoft", type: "Stock" },
    { symbol: "GOOGL", name: "Alphabet", type: "Stock" },
    { symbol: "TSLA", name: "Tesla", type: "Stock" },
    { symbol: "SPY", name: "S&P 500 ETF", type: "ETF" },
    { symbol: "QQQ", name: "Nasdaq ETF", type: "ETF" },
    { symbol: "GLD", name: "Gold ETF", type: "Commodity" },
    { symbol: "EUR/USD", name: "Euro/Dollar", type: "Forex" },
  ]

  const indicators = [
    { name: "RSI", description: "Relative Strength Index", category: "Momentum" },
    { name: "MACD", description: "Moving Average Convergence Divergence", category: "Trend" },
    { name: "Bollinger Bands", description: "Volatility Bands", category: "Volatility" },
    { name: "Stochastic", description: "Stochastic Oscillator", category: "Momentum" },
    { name: "ATR", description: "Average True Range", category: "Volatility" },
    { name: "EMA", description: "Exponential Moving Average", category: "Trend" },
    { name: "Volume Profile", description: "Volume at Price", category: "Volume" },
    { name: "Fibonacci", description: "Fibonacci Retracements", category: "Support/Resistance" },
  ]

  const handleBacktest = async () => {
    setIsBacktesting(true)

    // Simulate backtesting process
    setTimeout(() => {
      setBacktestResults({
        totalReturn: "+34.7%",
        annualizedReturn: "+28.3%",
        sharpeRatio: "2.14",
        maxDrawdown: "-5.8%",
        winRate: "67.3%",
        totalTrades: 247,
        profitFactor: "1.85",
        volatility: "12.4%",
      })
      setIsBacktesting(false)
    }, 3000)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "backtesting":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      case "completed":
        return "bg-purple-500/20 text-purple-400 border-purple-500/30"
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
                <p className="text-slate-400 mt-2">Create and backtest AI-powered trading strategies</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800 bg-transparent">
                <Upload className="w-4 h-4 mr-2" />
                Import
              </Button>
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800 bg-transparent">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white">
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
                My Strategies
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
                            Strategy Name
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
                    </CardContent>
                  </Card>

                  {/* Asset Selection */}
                  <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                    <CardHeader>
                      <CardTitle className="text-white">Asset Selection</CardTitle>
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
                            <Badge className="mt-1 text-xs bg-slate-700 text-slate-300">{asset.type}</Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Technical Indicators */}
                  <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                    <CardHeader>
                      <CardTitle className="text-white">Technical Indicators</CardTitle>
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
                              <Switch />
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
                              Based on your risk tolerance and selected assets, consider adding RSI and MACD indicators
                              for better momentum detection.
                            </div>
                          </div>
                        </div>
                      </div>
                      <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white">
                        <Zap className="w-4 h-4 mr-2" />
                        Generate AI Strategy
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
                          <span className="text-slate-400">Assets Selected:</span>
                          <span className="text-white">{selectedAssets.length}</span>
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
                          <span className="text-slate-400">Strategy Type:</span>
                          <span className="text-white">{strategyType || "Not set"}</span>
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
                <div className="lg:col-span-2">
                  <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                    <CardHeader>
                      <CardTitle className="text-white">Backtest Configuration</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-slate-300">Start Date</Label>
                          <Input type="date" className="bg-slate-800/50 border-slate-600 text-white" />
                        </div>
                        <div>
                          <Label className="text-slate-300">End Date</Label>
                          <Input type="date" className="bg-slate-800/50 border-slate-600 text-white" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-slate-300">Initial Capital</Label>
                          <Input placeholder="$10,000" className="bg-slate-800/50 border-slate-600 text-white" />
                        </div>
                        <div>
                          <Label className="text-slate-300">Commission</Label>
                          <Input placeholder="0.1%" className="bg-slate-800/50 border-slate-600 text-white" />
                        </div>
                      </div>
                      <Button
                        onClick={handleBacktest}
                        disabled={isBacktesting}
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
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            </TabsContent>

            {/* My Strategies Tab */}
            <TabsContent value="strategies" className="space-y-6">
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
                          <Button variant="ghost" size="icon" className="w-8 h-8 text-slate-400 hover:text-white">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="w-8 h-8 text-slate-400 hover:text-white">
                            <Code className="w-4 h-4" />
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
                        <div className="text-xs text-slate-500">
                          Created: {new Date(strategy.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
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
                        <Badge
                          className={`bg-${template.color}-500/20 text-${template.color}-400 border-${template.color}-500/30`}
                        >
                          {template.riskLevel} Risk
                        </Badge>
                      </div>
                      <CardTitle className="text-white text-lg">{template.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-300 text-sm mb-4">{template.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400 text-sm">{template.type}</span>
                        <Button
                          size="sm"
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
