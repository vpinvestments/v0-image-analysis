"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import {
  ArrowLeft,
  TrendingUp,
  DollarSign,
  PieChart,
  Target,
  Shield,
  Zap,
  Brain,
  BarChart3,
  CheckCircle,
  RefreshCwIcon as Refresh,
  Settings,
  Eye,
  Plus,
  Minus,
  Activity,
  Bot,
} from "lucide-react"
import Link from "next/link"

// Mock data for portfolio
const portfolioData = {
  totalValue: 125750.5,
  totalChange: 2847.25,
  totalChangePercent: 2.31,
  cash: 8250.0,
  invested: 117500.5,
  dayChange: 1247.8,
  dayChangePercent: 1.0,
}

const holdings = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    quantity: 2.5,
    avgPrice: 28500,
    currentPrice: 31200,
    value: 78000,
    change: 6750,
    changePercent: 9.46,
    allocation: 62.0,
    targetAllocation: 60.0,
    aiRecommendation: "HOLD",
    riskScore: 8.5,
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    quantity: 15,
    avgPrice: 1850,
    currentPrice: 2100,
    value: 31500,
    change: 3750,
    changePercent: 13.51,
    allocation: 25.1,
    targetAllocation: 25.0,
    aiRecommendation: "HOLD",
    riskScore: 7.8,
  },
  {
    symbol: "SOL",
    name: "Solana",
    quantity: 100,
    avgPrice: 45,
    currentPrice: 52,
    value: 5200,
    change: 700,
    changePercent: 15.56,
    allocation: 4.1,
    targetAllocation: 5.0,
    aiRecommendation: "BUY",
    riskScore: 9.2,
  },
  {
    symbol: "ADA",
    name: "Cardano",
    quantity: 5000,
    avgPrice: 0.35,
    currentPrice: 0.38,
    value: 1900,
    change: 150,
    changePercent: 8.57,
    allocation: 1.5,
    targetAllocation: 3.0,
    aiRecommendation: "BUY",
    riskScore: 6.5,
  },
  {
    symbol: "MATIC",
    name: "Polygon",
    quantity: 2000,
    avgPrice: 0.45,
    currentPrice: 0.48,
    value: 960,
    change: 60,
    changePercent: 6.67,
    allocation: 0.8,
    targetAllocation: 2.0,
    aiRecommendation: "BUY",
    riskScore: 7.1,
  },
]

const aiInsights = [
  {
    type: "rebalance",
    priority: "high",
    title: "Portfolio Rebalancing Recommended",
    description: "Your BTC allocation is 2% above target. Consider rebalancing to optimize risk.",
    action: "Sell $2,500 BTC, Buy $1,200 SOL, $800 ADA, $500 MATIC",
    impact: "+0.8% expected return",
    confidence: 87,
  },
  {
    type: "opportunity",
    priority: "medium",
    title: "DeFi Sector Underweight",
    description: "AI analysis suggests increasing DeFi exposure based on market trends.",
    action: "Consider adding UNI or AAVE positions",
    impact: "+1.2% portfolio diversification",
    confidence: 73,
  },
  {
    type: "risk",
    priority: "low",
    title: "Volatility Alert",
    description: "Portfolio volatility is within acceptable range but trending upward.",
    action: "Monitor closely, consider adding stablecoins if volatility exceeds 25%",
    impact: "Risk mitigation",
    confidence: 91,
  },
]

const performanceMetrics = {
  totalReturn: 18.47,
  annualizedReturn: 24.3,
  sharpeRatio: 1.85,
  maxDrawdown: -12.4,
  volatility: 18.2,
  beta: 1.12,
  alpha: 3.8,
  winRate: 68.5,
}

const riskMetrics = {
  portfolioRisk: 7.8,
  diversificationScore: 85,
  concentrationRisk: "Medium",
  liquidityScore: 92,
  correlationRisk: "Low",
}

export default function AIPortfolioManagement() {
  const [activeTab, setActiveTab] = useState("overview")
  const [autoRebalance, setAutoRebalance] = useState(true)
  const [riskTolerance, setRiskTolerance] = useState([7])
  const [rebalanceFrequency, setRebalanceFrequency] = useState("weekly")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [lastUpdate, setLastUpdate] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date())
    }, 30000)
    return () => clearInterval(interval)
  }, [])

  const handleAnalyze = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      setIsAnalyzing(false)
    }, 3000)
  }

  const getRecommendationColor = (rec: string) => {
    switch (rec) {
      case "BUY":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "SELL":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "HOLD":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      default:
        return "bg-gray-500/20 text-white border-gray-500/30"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "low":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      default:
        return "bg-gray-500/20 text-white border-gray-500/30"
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm" className="text-white hover:text-white">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-2 text-white">
                <Bot className="h-8 w-8 text-blue-400" />
                AI Portfolio Management
              </h1>
              <p className="text-white mt-1">Intelligent portfolio optimization powered by AI</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-white">Last Updated</p>
              <p className="text-sm font-medium text-white">{lastUpdate.toLocaleTimeString()}</p>
            </div>
            <Button onClick={handleAnalyze} disabled={isAnalyzing} className="bg-blue-600 hover:bg-blue-700">
              {isAnalyzing ? (
                <>
                  <Refresh className="h-4 w-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain className="h-4 w-4 mr-2" />
                  Run AI Analysis
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Portfolio Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white text-sm">Total Portfolio Value</p>
                  <p className="text-2xl font-bold text-white">${portfolioData.totalValue.toLocaleString()}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-4 w-4 text-green-400" />
                    <span className="text-green-400 text-sm">
                      +${portfolioData.totalChange.toLocaleString()} ({portfolioData.totalChangePercent}%)
                    </span>
                  </div>
                </div>
                <DollarSign className="h-8 w-8 text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white text-sm">24h Change</p>
                  <p className="text-2xl font-bold text-white">+${portfolioData.dayChange.toLocaleString()}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <TrendingUp className="h-4 w-4 text-green-400" />
                    <span className="text-green-400 text-sm">+{portfolioData.dayChangePercent}%</span>
                  </div>
                </div>
                <Activity className="h-8 w-8 text-blue-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white text-sm">AI Risk Score</p>
                  <p className="text-2xl font-bold text-white">{riskMetrics.portfolioRisk}/10</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Shield className="h-4 w-4 text-yellow-400" />
                    <span className="text-yellow-400 text-sm">Moderate Risk</span>
                  </div>
                </div>
                <Target className="h-8 w-8 text-yellow-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white text-sm">Diversification</p>
                  <p className="text-2xl font-bold text-white">{riskMetrics.diversificationScore}%</p>
                  <div className="flex items-center gap-1 mt-1">
                    <CheckCircle className="h-4 w-4 text-green-400" />
                    <span className="text-green-400 text-sm">Well Diversified</span>
                  </div>
                </div>
                <PieChart className="h-8 w-8 text-purple-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-gray-900">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="holdings">Holdings</TabsTrigger>
            <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Asset Allocation */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <PieChart className="h-5 w-5 text-purple-400" />
                    Asset Allocation
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {holdings.map((holding) => (
                    <div key={holding.symbol} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-white">{holding.symbol}</span>
                          <span className="text-white text-sm">{holding.name}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-medium text-white">{holding.allocation}%</span>
                          <span className="text-white text-sm ml-2">(Target: {holding.targetAllocation}%)</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Progress value={holding.allocation} className="flex-1 h-2" />
                        <Progress value={holding.targetAllocation} className="flex-1 h-2 opacity-50" />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Performance Metrics */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <BarChart3 className="h-5 w-5 text-green-400" />
                    Performance Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-white text-sm">Total Return</p>
                      <p className="text-xl font-bold text-green-400">+{performanceMetrics.totalReturn}%</p>
                    </div>
                    <div>
                      <p className="text-white text-sm">Annualized Return</p>
                      <p className="text-xl font-bold text-green-400">+{performanceMetrics.annualizedReturn}%</p>
                    </div>
                    <div>
                      <p className="text-white text-sm">Sharpe Ratio</p>
                      <p className="text-xl font-bold text-white">{performanceMetrics.sharpeRatio}</p>
                    </div>
                    <div>
                      <p className="text-white text-sm">Max Drawdown</p>
                      <p className="text-xl font-bold text-red-400">{performanceMetrics.maxDrawdown}%</p>
                    </div>
                    <div>
                      <p className="text-white text-sm">Volatility</p>
                      <p className="text-xl font-bold text-white">{performanceMetrics.volatility}%</p>
                    </div>
                    <div>
                      <p className="text-white text-sm">Win Rate</p>
                      <p className="text-xl font-bold text-green-400">{performanceMetrics.winRate}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Holdings Tab */}
          <TabsContent value="holdings" className="space-y-6">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Portfolio Holdings</CardTitle>
                <CardDescription className="text-white">
                  Detailed view of your cryptocurrency positions with AI recommendations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-800">
                        <th className="text-left py-3 px-2 text-white">Asset</th>
                        <th className="text-right py-3 px-2 text-white">Quantity</th>
                        <th className="text-right py-3 px-2 text-white">Avg Price</th>
                        <th className="text-right py-3 px-2 text-white">Current Price</th>
                        <th className="text-right py-3 px-2 text-white">Value</th>
                        <th className="text-right py-3 px-2 text-white">P&L</th>
                        <th className="text-right py-3 px-2 text-white">Allocation</th>
                        <th className="text-center py-3 px-2 text-white">AI Rec</th>
                        <th className="text-center py-3 px-2 text-white">Risk</th>
                      </tr>
                    </thead>
                    <tbody>
                      {holdings.map((holding) => (
                        <tr key={holding.symbol} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                          <td className="py-4 px-2">
                            <div>
                              <div className="font-medium text-white">{holding.symbol}</div>
                              <div className="text-white text-sm">{holding.name}</div>
                            </div>
                          </td>
                          <td className="text-right py-4 px-2 font-mono text-white">
                            {holding.quantity.toLocaleString()}
                          </td>
                          <td className="text-right py-4 px-2 font-mono text-white">
                            ${holding.avgPrice.toLocaleString()}
                          </td>
                          <td className="text-right py-4 px-2 font-mono text-white">
                            ${holding.currentPrice.toLocaleString()}
                          </td>
                          <td className="text-right py-4 px-2 font-mono font-medium text-white">
                            ${holding.value.toLocaleString()}
                          </td>
                          <td className="text-right py-4 px-2">
                            <div className={`${holding.change > 0 ? "text-green-400" : "text-red-400"}`}>
                              <div className="font-mono">
                                {holding.change > 0 ? "+" : ""}${holding.change.toLocaleString()}
                              </div>
                              <div className="text-sm">
                                {holding.change > 0 ? "+" : ""}
                                {holding.changePercent}%
                              </div>
                            </div>
                          </td>
                          <td className="text-right py-4 px-2">
                            <div className="font-medium text-white">{holding.allocation}%</div>
                            <div className="text-white text-sm">Target: {holding.targetAllocation}%</div>
                          </td>
                          <td className="text-center py-4 px-2">
                            <Badge className={getRecommendationColor(holding.aiRecommendation)}>
                              {holding.aiRecommendation}
                            </Badge>
                          </td>
                          <td className="text-center py-4 px-2">
                            <div className="font-medium text-white">{holding.riskScore}/10</div>
                            <Progress value={holding.riskScore * 10} className="w-12 h-1 mt-1" />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI Insights Tab */}
          <TabsContent value="ai-insights" className="space-y-6">
            <div className="space-y-4">
              {aiInsights.map((insight, index) => (
                <Card key={index} className="bg-gray-900 border-gray-800">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-blue-500/20">
                          <Brain className="h-5 w-5 text-blue-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white">{insight.title}</h3>
                          <p className="text-white text-sm mt-1">{insight.description}</p>
                        </div>
                      </div>
                      <Badge className={getPriorityColor(insight.priority)}>{insight.priority.toUpperCase()}</Badge>
                    </div>

                    <div className="bg-gray-800/50 rounded-lg p-4 mb-4">
                      <p className="text-sm font-medium mb-2 text-white">Recommended Action:</p>
                      <p className="text-white">{insight.action}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div>
                          <p className="text-sm text-white">Expected Impact</p>
                          <p className="font-medium text-green-400">{insight.impact}</p>
                        </div>
                        <div>
                          <p className="text-sm text-white">AI Confidence</p>
                          <div className="flex items-center gap-2">
                            <Progress value={insight.confidence} className="w-16 h-2" />
                            <span className="text-sm font-medium text-white">{insight.confidence}%</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          Details
                        </Button>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          <Zap className="h-4 w-4 mr-2" />
                          Execute
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Risk Analysis</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-white">Portfolio Risk Score</span>
                      <div className="flex items-center gap-2">
                        <Progress value={riskMetrics.portfolioRisk * 10} className="w-20 h-2" />
                        <span className="font-medium text-white">{riskMetrics.portfolioRisk}/10</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white">Diversification Score</span>
                      <div className="flex items-center gap-2">
                        <Progress value={riskMetrics.diversificationScore} className="w-20 h-2" />
                        <span className="font-medium text-white">{riskMetrics.diversificationScore}%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white">Liquidity Score</span>
                      <div className="flex items-center gap-2">
                        <Progress value={riskMetrics.liquidityScore} className="w-20 h-2" />
                        <span className="font-medium text-white">{riskMetrics.liquidityScore}%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white">Concentration Risk</span>
                      <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                        {riskMetrics.concentrationRisk}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white">Correlation Risk</span>
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                        {riskMetrics.correlationRisk}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Advanced Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-white text-sm">Alpha</p>
                      <p className="text-xl font-bold text-green-400">+{performanceMetrics.alpha}%</p>
                    </div>
                    <div>
                      <p className="text-white text-sm">Beta</p>
                      <p className="text-xl font-bold text-white">{performanceMetrics.beta}</p>
                    </div>
                    <div>
                      <p className="text-white text-sm">Volatility</p>
                      <p className="text-xl font-bold text-white">{performanceMetrics.volatility}%</p>
                    </div>
                    <div>
                      <p className="text-white text-sm">Sharpe Ratio</p>
                      <p className="text-xl font-bold text-white">{performanceMetrics.sharpeRatio}</p>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-gray-800/50 rounded-lg">
                    <h4 className="font-medium mb-2 text-white">AI Performance Summary</h4>
                    <p className="text-white text-sm">
                      Your portfolio is performing well with strong risk-adjusted returns. The AI recommends minor
                      rebalancing to optimize allocation and reduce concentration risk.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <Settings className="h-5 w-5" />
                    AI Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="auto-rebalance" className="text-white">
                        Auto Rebalancing
                      </Label>
                      <p className="text-sm text-white">
                        Automatically rebalance portfolio based on AI recommendations
                      </p>
                    </div>
                    <Switch id="auto-rebalance" checked={autoRebalance} onCheckedChange={setAutoRebalance} />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-white">Risk Tolerance</Label>
                    <div className="px-3">
                      <Slider
                        value={riskTolerance}
                        onValueChange={setRiskTolerance}
                        max={10}
                        min={1}
                        step={1}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-white mt-1">
                        <span>Conservative</span>
                        <span>Current: {riskTolerance[0]}/10</span>
                        <span>Aggressive</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rebalance-frequency" className="text-white">
                      Rebalance Frequency
                    </Label>
                    <Select value={rebalanceFrequency} onValueChange={setRebalanceFrequency}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Portfolio Targets</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {holdings.map((holding) => (
                    <div key={holding.symbol} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-white">{holding.symbol}</span>
                        <span className="text-white text-sm">{holding.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-12 text-center font-mono text-white">{holding.targetAllocation}%</span>
                        <Button variant="ghost" size="sm">
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}

                  <div className="pt-4 border-t border-gray-800">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">Save Target Allocations</Button>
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
