"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Shield,
  TrendingDown,
  TrendingUp,
  Activity,
  Settings,
  Bell,
  BarChart3,
  Target,
  Zap,
  ArrowLeft,
  RefreshCw,
} from "lucide-react"
import Link from "next/link"

// Mock data for risk analysis
const portfolioRiskData = {
  overallRisk: 7.2,
  riskCapacity: 8.5,
  portfolioValue: 125000,
  var95: -8500,
  var99: -12300,
  sharpeRatio: 1.45,
  maxDrawdown: -15.2,
  beta: 1.23,
  volatility: 18.5,
}

const riskMetrics = [
  { name: "Value at Risk (95%)", value: "$8,500", status: "medium", description: "Maximum expected loss over 1 day" },
  {
    name: "Value at Risk (99%)",
    value: "$12,300",
    status: "high",
    description: "Maximum expected loss over 1 day (99% confidence)",
  },
  { name: "Maximum Drawdown", value: "15.2%", status: "medium", description: "Largest peak-to-trough decline" },
  { name: "Portfolio Beta", value: "1.23", status: "medium", description: "Sensitivity to market movements" },
  { name: "Volatility", value: "18.5%", status: "medium", description: "Annualized standard deviation" },
  { name: "Sharpe Ratio", value: "1.45", status: "good", description: "Risk-adjusted return measure" },
]

const riskAlerts = [
  {
    id: 1,
    symbol: "AAPL",
    condition: "Price > $185",
    severity: "high",
    message: "BTC allocation exceeds 40% of portfolio",
    asset: "BTC",
    threshold: "40%",
    current: "45%",
    action: "Rebalance",
  },
  {
    id: 2,
    symbol: "NVDA",
    condition: "Volume > 30M",
    severity: "medium",
    message: "ETH volatility increased by 25%",
    asset: "ETH",
    threshold: "20%",
    current: "25%",
    action: "Monitor",
  },
  {
    id: 3,
    symbol: "BTC-USD",
    condition: "RSI < 30",
    severity: "medium",
    message: "High correlation between SOL and AVAX",
    asset: "SOL/AVAX",
    threshold: "0.7",
    current: "0.85",
    action: "Diversify",
  },
  {
    id: 4,
    symbol: "TSLA",
    condition: "Price < $250",
    severity: "low",
    message: "Low liquidity detected in MATIC position",
    asset: "MATIC",
    threshold: "$10K",
    current: "$8K",
    action: "Review",
  },
]

const positionRisks = [
  {
    symbol: "BTC",
    allocation: 45,
    risk: 8.5,
    var: -3825,
    beta: 1.1,
    volatility: 22.3,
    correlation: 0.65,
    liquidity: "High",
  },
  {
    symbol: "ETH",
    allocation: 25,
    risk: 7.8,
    var: -2125,
    beta: 1.3,
    volatility: 28.1,
    correlation: 0.72,
    liquidity: "High",
  },
  {
    symbol: "SOL",
    allocation: 15,
    risk: 9.2,
    var: -1275,
    beta: 1.8,
    volatility: 35.4,
    correlation: 0.58,
    liquidity: "Medium",
  },
  {
    symbol: "ADA",
    allocation: 8,
    risk: 6.5,
    var: -680,
    beta: 0.9,
    volatility: 31.2,
    correlation: 0.45,
    liquidity: "Medium",
  },
  {
    symbol: "AVAX",
    allocation: 4,
    risk: 8.9,
    var: -340,
    beta: 1.6,
    volatility: 38.7,
    correlation: 0.62,
    liquidity: "Medium",
  },
  {
    symbol: "MATIC",
    allocation: 3,
    risk: 7.1,
    var: -255,
    beta: 1.2,
    volatility: 33.8,
    correlation: 0.51,
    liquidity: "Low",
  },
]

const riskScenarios = [
  { name: "Market Crash (-30%)", probability: 5, impact: -37500, description: "Severe market downturn scenario" },
  { name: "Crypto Winter (-50%)", probability: 10, impact: -62500, description: "Extended bear market scenario" },
  { name: "Flash Crash (-20%)", probability: 15, impact: -25000, description: "Sudden market correction" },
  { name: "Regulatory Shock (-25%)", probability: 8, impact: -31250, description: "Major regulatory announcement" },
  { name: "Exchange Hack (-15%)", probability: 12, impact: -18750, description: "Major exchange security breach" },
  { name: "DeFi Exploit (-10%)", probability: 20, impact: -12500, description: "Smart contract vulnerability" },
]

export default function RiskManager() {
  const [activeTab, setActiveTab] = useState("overview")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [riskTolerance, setRiskTolerance] = useState([7])
  const [autoRebalance, setAutoRebalance] = useState(true)
  const [alertsEnabled, setAlertsEnabled] = useState(true)

  const runRiskAnalysis = () => {
    setIsAnalyzing(true)
    setTimeout(() => setIsAnalyzing(false), 3000)
  }

  const getRiskColor = (risk: number) => {
    if (risk >= 8) return "text-red-400"
    if (risk >= 6) return "text-yellow-400"
    return "text-green-400"
  }

  const getRiskBadgeColor = (status: string) => {
    switch (status) {
      case "high":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "low":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "good":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30"
      default:
        return "bg-gray-500/20 text-white border-gray-500/30"
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "text-red-400"
      case "medium":
        return "text-yellow-400"
      case "low":
        return "text-green-400"
      default:
        return "text-gray-400"
    }
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold flex items-center gap-3 text-white">
                <Shield className="h-8 w-8 text-blue-400" />
                Risk Manager
              </h1>
              <p className="text-gray-400 mt-1">Advanced portfolio risk analysis and management</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button onClick={runRiskAnalysis} disabled={isAnalyzing} className="bg-blue-600 hover:bg-blue-700">
              {isAnalyzing ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Activity className="h-4 w-4 mr-2" />
                  Run Analysis
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Risk Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Overall Risk Score</p>
                  <p className={`text-2xl font-bold ${getRiskColor(portfolioRiskData.overallRisk)}`}>
                    {portfolioRiskData.overallRisk}/10
                  </p>
                </div>
                <Shield className="h-8 w-8 text-blue-400" />
              </div>
              <Progress value={portfolioRiskData.overallRisk * 10} className="mt-3" />
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Portfolio Value</p>
                  <p className="text-2xl font-bold text-white">${portfolioRiskData.portfolioValue.toLocaleString()}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-green-400" />
              </div>
              <p className="text-green-400 text-sm mt-2">+2.4% today</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">VaR (95%)</p>
                  <p className="text-2xl font-bold text-red-400">
                    ${Math.abs(portfolioRiskData.var95).toLocaleString()}
                  </p>
                </div>
                <TrendingDown className="h-8 w-8 text-red-400" />
              </div>
              <p className="text-gray-400 text-sm mt-2">1-day maximum loss</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Sharpe Ratio</p>
                  <p className="text-2xl font-bold text-blue-400">{portfolioRiskData.sharpeRatio}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-blue-400" />
              </div>
              <p className="text-green-400 text-sm mt-2">Above average</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-gray-900 border-gray-800">
            <TabsTrigger value="overview" className="data-[state=active]:bg-blue-600">
              <Shield className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="alerts" className="data-[state=active]:bg-blue-600">
              <Bell className="h-4 w-4 mr-2" />
              Risk Alerts
            </TabsTrigger>
            <TabsTrigger value="positions" className="data-[state=active]:bg-blue-600">
              <Target className="h-4 w-4 mr-2" />
              Position Risk
            </TabsTrigger>
            <TabsTrigger value="scenarios" className="data-[state=active]:bg-blue-600">
              <Zap className="h-4 w-4 mr-2" />
              Scenarios
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-blue-600">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-blue-400" />
                    Risk Metrics
                  </CardTitle>
                  <CardDescription className="text-gray-400">Key portfolio risk measurements</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/*{riskMetrics.map((metric, index) => (*/}
                  {/*  <div key={index} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">*/}
                  {/*    <div className="flex-1">*/}
                  {/*      <p className="font-medium text-white">{metric.name}</p>*/}
                  {/*      <p className="text-sm text-gray-400">{metric.description}</p>*/}
                  {/*    </div>*/}
                  {/*    <div className="flex items-center gap-3">*/}
                  {/*      <Badge className={getRiskBadgeColor(metric.status)}>{metric.status}</Badge>*/}
                  {/*      <p className="font-bold text-white">{metric.value}</p>*/}
                  {/*    </div>*/}
                  {/*  </div>*/}
                  {/*))}*/}
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Activity className="h-5 w-5 text-green-400" />
                    Risk Capacity Analysis
                  </CardTitle>
                  <CardDescription className="text-gray-400">Current risk vs. capacity assessment</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Current Risk Level</span>
                      <span className="text-white">{portfolioRiskData.overallRisk}/10</span>
                    </div>
                    <Progress value={portfolioRiskData.overallRisk * 10} className="h-2" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Risk Capacity</span>
                      <span className="text-white">{portfolioRiskData.riskCapacity}/10</span>
                    </div>
                    <Progress value={portfolioRiskData.riskCapacity * 10} className="h-2" />
                  </div>

                  <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                    <p className="text-blue-400 font-medium">Risk Assessment</p>
                    <p className="text-gray-300 text-sm mt-1">
                      Your current risk level is within acceptable limits. Consider increasing diversification to
                      optimize risk-adjusted returns.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Risk Alerts Tab */}
          <TabsContent value="alerts" className="space-y-6">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Bell className="h-5 w-5 text-yellow-400" />
                  Active Risk Alerts
                </CardTitle>
                <CardDescription className="text-gray-400">Real-time risk monitoring and alerts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/*{riskAlerts.map((alert) => (*/}
                  {/*  <div key={alert.id} className="p-4 bg-gray-800 rounded-lg border-l-4 border-l-yellow-500">*/}
                  {/*    <div className="flex items-start justify-between">*/}
                  {/*      <div className="flex-1">*/}
                  {/*        <div className="flex items-center gap-3 mb-2">*/}
                  {/*          <AlertTriangle className={`h-5 w-5 ${getSeverityColor(alert.severity)}`} />*/}
                  {/*          <h3 className="font-medium text-white">{alert.type}</h3>*/}
                  {/*          <Badge className={getRiskBadgeColor(alert.severity)}>{alert.severity}</Badge>*/}
                  {/*        </div>*/}
                  {/*        <p className="text-gray-300 mb-3">{alert.message}</p>*/}
                  {/*        <div className="grid grid-cols-3 gap-4 text-sm">*/}
                  {/*          <div>*/}
                  {/*            <p className="text-gray-400">Asset</p>*/}
                  {/*            <p className="text-white font-medium">{alert.asset}</p>*/}
                  {/*          </div>*/}
                  {/*          <div>*/}
                  {/*            <p className="text-gray-400">Threshold</p>*/}
                  {/*            <p className="text-white font-medium">{alert.threshold}</p>*/}
                  {/*          </div>*/}
                  {/*          <div>*/}
                  {/*            <p className="text-gray-400">Current</p>*/}
                  {/*            <p className="text-white font-medium">{alert.current}</p>*/}
                  {/*          </div>*/}
                  {/*        </div>*/}
                  {/*      </div>*/}
                  {/*      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">*/}
                  {/*        {alert.action}*/}
                  {/*      </Button>*/}
                  {/*    </div>*/}
                  {/*  </div>*/}
                  {/*))}*/}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Position Risk Tab */}
          <TabsContent value="positions" className="space-y-6">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Target className="h-5 w-5 text-purple-400" />
                  Position Risk Analysis
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Individual position risk metrics and analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-800">
                        <th className="text-left py-3 px-4 text-gray-400 font-medium">Asset</th>
                        <th className="text-left py-3 px-4 text-gray-400 font-medium">Allocation</th>
                        <th className="text-left py-3 px-4 text-gray-400 font-medium">Risk Score</th>
                        <th className="text-left py-3 px-4 text-gray-400 font-medium">VaR (95%)</th>
                        <th className="text-left py-3 px-4 text-gray-400 font-medium">Beta</th>
                        <th className="text-left py-3 px-4 text-gray-400 font-medium">Volatility</th>
                        <th className="text-left py-3 px-4 text-gray-400 font-medium">Liquidity</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/*{positionRisks.map((position, index) => (*/}
                      {/*  <tr key={index} className="border-b border-gray-800 hover:bg-gray-800/50">*/}
                      {/*    <td className="py-4 px-4">*/}
                      {/*      <div className="flex items-center gap-3">*/}
                      {/*        <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-xs font-bold">*/}
                      {/*          {position.symbol.slice(0, 2)}*/}
                      {/*        </div>*/}
                      {/*        <span className="font-medium text-white">{position.symbol}</span>*/}
                      {/*      </div>*/}
                      {/*    </td>*/}
                      {/*    <td className="py-4 px-4">*/}
                      {/*      <div className="flex items-center gap-2">*/}
                      {/*        <span className="text-white">{position.allocation}%</span>*/}
                      {/*        <Progress value={position.allocation} className="w-16 h-2" />*/}
                      {/*      </div>*/}
                      {/*    </td>*/}
                      {/*    <td className="py-4 px-4">*/}
                      {/*      <span className={`font-medium ${getRiskColor(position.risk)}`}>{position.risk}/10</span>*/}
                      {/*    </td>*/}
                      {/*    <td className="py-4 px-4 text-red-400 font-medium">*/}
                      {/*      ${Math.abs(position.var).toLocaleString()}*/}
                      {/*    </td>*/}
                      {/*    <td className="py-4 px-4 text-white">{position.beta}</td>*/}
                      {/*    <td className="py-4 px-4 text-white">{position.volatility}%</td>*/}
                      {/*    <td className="py-4 px-4">*/}
                      {/*      <Badge*/}
                      {/*        className={*/}
                      {/*          position.liquidity === "High"*/}
                      {/*            ? "bg-green-500/20 text-green-400 border-green-500/30"*/}
                      {/*            : position.liquidity === "Medium"*/}
                      {/*              ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"*/}
                      {/*              : "bg-red-500/20 text-red-400 border-red-500/30"*/}
                      {/*        }*/}
                      {/*      >*/}
                      {/*        {position.liquidity}*/}
                      {/*      </Badge>*/}
                      {/*    </td>*/}
                      {/*  </tr>*/}
                      {/*))}*/}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Scenarios Tab */}
          <TabsContent value="scenarios" className="space-y-6">
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Zap className="h-5 w-5 text-orange-400" />
                  Stress Test Scenarios
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Portfolio impact under various market conditions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/*{riskScenarios.map((scenario, index) => (*/}
                  {/*  <div key={index} className="p-4 bg-gray-800 rounded-lg">*/}
                  {/*    <div className="flex items-center justify-between mb-3">*/}
                  {/*      <h3 className="font-medium text-white">{scenario.name}</h3>*/}
                  {/*      <Badge className="bg-gray-700 text-gray-300">{scenario.probability}% chance</Badge>*/}
                  {/*    </div>*/}
                  {/*    <p className="text-gray-400 text-sm mb-3">{scenario.description}</p>*/}
                  {/*    <div className="flex items-center justify-between">*/}
                  {/*      <span className="text-gray-400">Potential Impact:</span>*/}
                  {/*      <span className="text-red-400 font-bold">${Math.abs(scenario.impact).toLocaleString()}</span>*/}
                  {/*    </div>*/}
                  {/*    <Progress value={scenario.probability} className="mt-2 h-2" />*/}
                  {/*  </div>*/}
                  {/*))}*/}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Risk Management Settings</CardTitle>
                  <CardDescription className="text-gray-400">
                    Configure your risk management preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <Label className="text-white">Risk Tolerance Level</Label>
                    <div className="px-3">
                      <Slider
                        value={riskTolerance}
                        onValueChange={setRiskTolerance}
                        max={10}
                        min={1}
                        step={1}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-gray-400 mt-1">
                        <span>Conservative (1)</span>
                        <span>Current: {riskTolerance[0]}/10</span>
                        <span>Aggressive (10)</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-white">Auto-Rebalancing</Label>
                      <p className="text-sm text-gray-400">Automatically rebalance when thresholds are exceeded</p>
                    </div>
                    <Switch checked={autoRebalance} onCheckedChange={setAutoRebalance} />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-white">Risk Alerts</Label>
                      <p className="text-sm text-gray-400">Receive notifications for risk threshold breaches</p>
                    </div>
                    <Switch checked={alertsEnabled} onCheckedChange={setAlertsEnabled} />
                  </div>

                  <div className="space-y-3">
                    <Label className="text-white">Rebalancing Frequency</Label>
                    <Select defaultValue="weekly">
                      <SelectTrigger className="bg-gray-800 border-gray-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-800 border-gray-700">
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-white">Maximum Position Size (%)</Label>
                      <Input type="number" defaultValue="40" className="bg-gray-800 border-gray-700" />
                    </div>

                    <div>
                      <Label className="text-white">VaR Threshold ($)</Label>
                      <Input type="number" defaultValue="10000" className="bg-gray-800 border-gray-700" />
                    </div>

                    <div>
                      <Label className="text-white">Maximum Drawdown (%)</Label>
                      <Input type="number" defaultValue="20" className="bg-gray-800 border-gray-700" />
                    </div>

                    <div>
                      <Label className="text-white">Correlation Threshold</Label>
                      <Input type="number" step="0.1" defaultValue="0.8" className="bg-gray-800 border-gray-700" />
                    </div>
                  </div>

                  <Button className="w-full bg-blue-600 hover:bg-blue-700 mt-4">Save Settings</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
