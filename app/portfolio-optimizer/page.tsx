"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  ArrowLeft,
  TrendingUp,
  BarChart3,
  PieChart,
  Zap,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  Download,
  Settings,
} from "lucide-react"
import Link from "next/link"

// Mock data for current portfolio
const currentPortfolio = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    currentAllocation: 35,
    targetAllocation: 30,
    value: 35000,
    change24h: 2.5,
    risk: "Medium",
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    currentAllocation: 25,
    targetAllocation: 25,
    value: 25000,
    change24h: 1.8,
    risk: "Medium",
  },
  {
    symbol: "SOL",
    name: "Solana",
    currentAllocation: 15,
    targetAllocation: 20,
    value: 15000,
    change24h: -0.5,
    risk: "High",
  },
  {
    symbol: "ADA",
    name: "Cardano",
    currentAllocation: 10,
    targetAllocation: 10,
    value: 10000,
    change24h: 3.2,
    risk: "Medium",
  },
  {
    symbol: "MATIC",
    name: "Polygon",
    currentAllocation: 8,
    targetAllocation: 8,
    value: 8000,
    change24h: 1.1,
    risk: "Medium",
  },
  {
    symbol: "AVAX",
    name: "Avalanche",
    currentAllocation: 7,
    targetAllocation: 7,
    value: 7000,
    change24h: -1.2,
    risk: "High",
  },
]

// Mock optimization strategies
const optimizationStrategies = [
  {
    id: "balanced",
    name: "Balanced Growth",
    description: "Optimal balance between risk and return",
    riskLevel: "Medium",
    expectedReturn: "12-18%",
    volatility: "25-35%",
    sharpeRatio: 1.2,
    maxDrawdown: "15%",
  },
  {
    id: "aggressive",
    name: "Aggressive Growth",
    description: "High-risk, high-reward strategy",
    riskLevel: "High",
    expectedReturn: "20-30%",
    volatility: "40-60%",
    sharpeRatio: 1.0,
    maxDrawdown: "25%",
  },
  {
    id: "conservative",
    name: "Conservative",
    description: "Low-risk, stable returns",
    riskLevel: "Low",
    expectedReturn: "8-12%",
    volatility: "15-25%",
    sharpeRatio: 1.4,
    maxDrawdown: "10%",
  },
  {
    id: "defi",
    name: "DeFi Focused",
    description: "Optimized for DeFi protocols",
    riskLevel: "High",
    expectedReturn: "25-40%",
    volatility: "50-70%",
    sharpeRatio: 0.9,
    maxDrawdown: "30%",
  },
]

// Mock rebalancing suggestions
const rebalancingSuggestions = [
  {
    symbol: "BTC",
    action: "SELL",
    amount: 5000,
    percentage: 5,
    reason: "Overweight - reduce to target allocation",
    priority: "High",
    impact: "Reduce portfolio risk by 2%",
  },
  {
    symbol: "SOL",
    action: "BUY",
    amount: 5000,
    percentage: 5,
    reason: "Underweight - increase to target allocation",
    priority: "High",
    impact: "Increase expected return by 1.5%",
  },
  {
    symbol: "ETH",
    action: "HOLD",
    amount: 0,
    percentage: 0,
    reason: "At target allocation",
    priority: "Low",
    impact: "Maintain current position",
  },
]

// Mock optimization results
const optimizationResults = {
  currentMetrics: {
    expectedReturn: "15.2%",
    volatility: "28.5%",
    sharpeRatio: 1.15,
    maxDrawdown: "18%",
    diversificationRatio: 0.75,
  },
  optimizedMetrics: {
    expectedReturn: "17.8%",
    volatility: "26.2%",
    sharpeRatio: 1.35,
    maxDrawdown: "15%",
    diversificationRatio: 0.85,
  },
  improvement: {
    returnIncrease: "+2.6%",
    riskReduction: "-2.3%",
    sharpeImprovement: "+0.20",
    drawdownReduction: "-3%",
  },
}

export default function PortfolioOptimizer() {
  const [activeTab, setActiveTab] = useState("current")
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [optimizationProgress, setOptimizationProgress] = useState(0)
  const [selectedStrategy, setSelectedStrategy] = useState("balanced")
  const [riskTolerance, setRiskTolerance] = useState([5])
  const [autoRebalance, setAutoRebalance] = useState(false)
  const [rebalanceFrequency, setRebalanceFrequency] = useState("monthly")

  // Simulate optimization process
  const runOptimization = () => {
    setIsOptimizing(true)
    setOptimizationProgress(0)

    const interval = setInterval(() => {
      setOptimizationProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsOptimizing(false)
          setActiveTab("results")
          return 100
        }
        return prev + 10
      })
    }, 300)
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low":
        return "text-green-400"
      case "Medium":
        return "text-yellow-400"
      case "High":
        return "text-red-400"
      default:
        return "text-white"
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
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
      case "High":
        return "bg-red-500/20 text-red-400"
      case "Medium":
        return "bg-yellow-500/20 text-yellow-400"
      case "Low":
        return "bg-green-500/20 text-green-400"
      default:
        return "bg-gray-500/20 text-white"
    }
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto">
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
              <h1 className="text-3xl font-bold text-white">Portfolio Optimizer</h1>
              <p className="text-white">AI-powered portfolio optimization and rebalancing</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button onClick={runOptimization} disabled={isOptimizing} className="bg-blue-600 hover:bg-blue-700">
              {isOptimizing ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Optimizing...
                </>
              ) : (
                <>
                  <Zap className="h-4 w-4 mr-2" />
                  Run Optimization
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Optimization Progress */}
        {isOptimizing && (
          <Card className="bg-gray-900 border-gray-800 mb-6">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Optimizing Portfolio...</h3>
                <span className="text-sm text-white">{optimizationProgress}%</span>
              </div>
              <Progress value={optimizationProgress} className="mb-2" />
              <p className="text-sm text-white">
                Analyzing {currentPortfolio.length} assets using advanced algorithms...
              </p>
            </CardContent>
          </Card>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-gray-900">
            <TabsTrigger value="current">Current Portfolio</TabsTrigger>
            <TabsTrigger value="strategies">Strategies</TabsTrigger>
            <TabsTrigger value="rebalance">Rebalancing</TabsTrigger>
            <TabsTrigger value="results">Results</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Current Portfolio Tab */}
          <TabsContent value="current" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <Card className="bg-gray-900 border-gray-800">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white">Total Value</p>
                      <p className="text-2xl font-bold text-white">$100,000</p>
                    </div>
                    <PieChart className="h-8 w-8 text-blue-400" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gray-900 border-gray-800">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white">24h Change</p>
                      <p className="text-2xl font-bold text-green-400">+$1,250</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-400" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gray-900 border-gray-800">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white">Risk Score</p>
                      <p className="text-2xl font-bold text-yellow-400">6.5/10</p>
                    </div>
                    <AlertTriangle className="h-8 w-8 text-yellow-400" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gray-900 border-gray-800">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white">Sharpe Ratio</p>
                      <p className="text-2xl font-bold text-white">1.15</p>
                    </div>
                    <BarChart3 className="h-8 w-8 text-blue-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Current Holdings</CardTitle>
                <CardDescription className="text-white">Your current portfolio allocation vs target</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentPortfolio.map((asset) => (
                    <div key={asset.symbol} className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold text-white">{asset.symbol.slice(0, 2)}</span>
                        </div>
                        <div>
                          <p className="font-semibold text-white">{asset.name}</p>
                          <p className="text-sm text-white">{asset.symbol}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="font-semibold text-white">${asset.value.toLocaleString()}</p>
                          <p className={`text-sm ${asset.change24h >= 0 ? "text-green-400" : "text-red-400"}`}>
                            {asset.change24h >= 0 ? "+" : ""}
                            {asset.change24h}%
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-white">Current / Target</p>
                          <p className="font-semibold text-white">
                            {asset.currentAllocation}% / {asset.targetAllocation}%
                          </p>
                        </div>
                        <div className="w-32">
                          <div className="flex justify-between text-xs text-white mb-1">
                            <span>Current</span>
                            <span>Target</span>
                          </div>
                          <Progress value={asset.currentAllocation} className="mb-1" />
                          <Progress value={asset.targetAllocation} className="opacity-50" />
                        </div>
                        <Badge className={getRiskColor(asset.risk)}>{asset.risk}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Strategies Tab */}
          <TabsContent value="strategies" className="space-y-6">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Optimization Strategies</CardTitle>
                <CardDescription className="text-white">
                  Choose an optimization strategy that matches your risk profile
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {optimizationStrategies.map((strategy) => (
                    <Card
                      key={strategy.id}
                      className={`cursor-pointer transition-all ${
                        selectedStrategy === strategy.id
                          ? "bg-blue-900/50 border-blue-500"
                          : "bg-gray-800 border-gray-700 hover:border-gray-600"
                      }`}
                      onClick={() => setSelectedStrategy(strategy.id)}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-lg font-semibold text-white">{strategy.name}</h3>
                          <Badge className={getRiskColor(strategy.riskLevel)}>{strategy.riskLevel}</Badge>
                        </div>
                        <p className="text-white mb-4">{strategy.description}</p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-white">Expected Return</p>
                            <p className="font-semibold text-green-400">{strategy.expectedReturn}</p>
                          </div>
                          <div>
                            <p className="text-white">Volatility</p>
                            <p className="font-semibold text-white">{strategy.volatility}</p>
                          </div>
                          <div>
                            <p className="text-white">Sharpe Ratio</p>
                            <p className="font-semibold text-white">{strategy.sharpeRatio}</p>
                          </div>
                          <div>
                            <p className="text-white">Max Drawdown</p>
                            <p className="font-semibold text-red-400">{strategy.maxDrawdown}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Rebalancing Tab */}
          <TabsContent value="rebalance" className="space-y-6">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Rebalancing Suggestions</CardTitle>
                <CardDescription className="text-white">
                  AI-powered recommendations to optimize your portfolio
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {rebalancingSuggestions.map((suggestion, index) => (
                    <div key={index} className="p-4 bg-gray-800 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                            <span className="text-sm font-bold text-white">{suggestion.symbol.slice(0, 2)}</span>
                          </div>
                          <div>
                            <p className="font-semibold text-white">{suggestion.symbol}</p>
                            <Badge className={getActionColor(suggestion.action)}>{suggestion.action}</Badge>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="font-semibold text-white">${suggestion.amount.toLocaleString()}</p>
                            <p className="text-sm text-white">{suggestion.percentage}% allocation</p>
                          </div>
                          <Badge className={getPriorityColor(suggestion.priority)}>{suggestion.priority}</Badge>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-white">Reason</p>
                          <p className="text-white">{suggestion.reason}</p>
                        </div>
                        <div>
                          <p className="text-white">Expected Impact</p>
                          <p className="text-green-400">{suggestion.impact}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end mt-6">
                  <Button className="bg-green-600 hover:bg-green-700">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Execute All Suggestions
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Results Tab */}
          <TabsContent value="results" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Current Portfolio Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-white">Expected Return</span>
                    <span className="font-semibold text-white">
                      {optimizationResults.currentMetrics.expectedReturn}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white">Volatility</span>
                    <span className="font-semibold text-white">{optimizationResults.currentMetrics.volatility}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white">Sharpe Ratio</span>
                    <span className="font-semibold text-white">{optimizationResults.currentMetrics.sharpeRatio}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white">Max Drawdown</span>
                    <span className="font-semibold text-red-400">{optimizationResults.currentMetrics.maxDrawdown}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white">Diversification</span>
                    <span className="font-semibold text-white">
                      {optimizationResults.currentMetrics.diversificationRatio}
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Optimized Portfolio Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-white">Expected Return</span>
                    <span className="font-semibold text-green-400">
                      {optimizationResults.optimizedMetrics.expectedReturn}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white">Volatility</span>
                    <span className="font-semibold text-green-400">
                      {optimizationResults.optimizedMetrics.volatility}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white">Sharpe Ratio</span>
                    <span className="font-semibold text-green-400">
                      {optimizationResults.optimizedMetrics.sharpeRatio}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white">Max Drawdown</span>
                    <span className="font-semibold text-green-400">
                      {optimizationResults.optimizedMetrics.maxDrawdown}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white">Diversification</span>
                    <span className="font-semibold text-green-400">
                      {optimizationResults.optimizedMetrics.diversificationRatio}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Optimization Improvements</CardTitle>
                <CardDescription className="text-white">
                  Expected improvements from portfolio optimization
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400 mb-2">
                      {optimizationResults.improvement.returnIncrease}
                    </div>
                    <p className="text-sm text-white">Return Increase</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400 mb-2">
                      {optimizationResults.improvement.riskReduction}
                    </div>
                    <p className="text-sm text-white">Risk Reduction</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400 mb-2">
                      {optimizationResults.improvement.sharpeImprovement}
                    </div>
                    <p className="text-sm text-white">Sharpe Improvement</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400 mb-2">
                      {optimizationResults.improvement.drawdownReduction}
                    </div>
                    <p className="text-sm text-white">Drawdown Reduction</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-center gap-4">
              <Button className="bg-green-600 hover:bg-green-700">
                <CheckCircle className="h-4 w-4 mr-2" />
                Apply Optimization
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">Optimization Settings</CardTitle>
                <CardDescription className="text-white">
                  Configure your portfolio optimization preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="text-base font-semibold mb-4 block text-white">Risk Tolerance</Label>
                  <div className="px-4">
                    <Slider
                      value={riskTolerance}
                      onValueChange={setRiskTolerance}
                      max={10}
                      min={1}
                      step={1}
                      className="mb-2"
                    />
                    <div className="flex justify-between text-sm text-white">
                      <span>Conservative (1)</span>
                      <span>Current: {riskTolerance[0]}</span>
                      <span>Aggressive (10)</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-semibold text-white">Auto-Rebalancing</Label>
                    <p className="text-sm text-white">Automatically rebalance portfolio based on targets</p>
                  </div>
                  <Switch checked={autoRebalance} onCheckedChange={setAutoRebalance} />
                </div>

                {autoRebalance && (
                  <div>
                    <Label className="text-base font-semibold mb-2 block text-white">Rebalancing Frequency</Label>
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
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-base font-semibold mb-2 block text-white">Minimum Trade Size</Label>
                    <Input type="number" placeholder="100" className="bg-gray-800 border-gray-700 text-white" />
                  </div>
                  <div>
                    <Label className="text-base font-semibold mb-2 block text-white">Maximum Position Size</Label>
                    <Input type="number" placeholder="40" className="bg-gray-800 border-gray-700 text-white" />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Settings className="h-4 w-4 mr-2" />
                    Save Settings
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
