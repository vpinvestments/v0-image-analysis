"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Bell, Zap, Filter, Search, RefreshCw, ArrowUp, ArrowDown, Minus } from "lucide-react"

// Mock data for crypto signals
const mockSignals = [
  {
    id: 1,
    symbol: "BTC/USDT",
    type: "BUY",
    price: 43250.0,
    targetPrice: 45800.0,
    stopLoss: 41200.0,
    confidence: 85,
    timeframe: "4H",
    status: "active",
    timestamp: "2024-01-15 14:30:00",
    source: "AI Technical Analysis",
    riskReward: "1:2.1",
    volume: "High",
    strength: "Strong",
  },
  {
    id: 2,
    symbol: "ETH/USDT",
    type: "SELL",
    price: 2580.0,
    targetPrice: 2420.0,
    stopLoss: 2650.0,
    confidence: 78,
    timeframe: "1H",
    status: "triggered",
    timestamp: "2024-01-15 13:45:00",
    source: "Pattern Recognition",
    riskReward: "1:2.3",
    volume: "Medium",
    strength: "Moderate",
  },
  {
    id: 3,
    symbol: "SOL/USDT",
    type: "BUY",
    price: 98.5,
    targetPrice: 105.0,
    stopLoss: 94.0,
    confidence: 92,
    timeframe: "15M",
    status: "pending",
    timestamp: "2024-01-15 15:00:00",
    source: "Volume Analysis",
    riskReward: "1:1.4",
    volume: "Very High",
    strength: "Very Strong",
  },
  {
    id: 4,
    symbol: "ADA/USDT",
    type: "BUY",
    price: 0.485,
    targetPrice: 0.52,
    stopLoss: 0.465,
    confidence: 71,
    timeframe: "1D",
    status: "active",
    timestamp: "2024-01-15 12:00:00",
    source: "Momentum Indicator",
    riskReward: "1:1.8",
    volume: "Low",
    strength: "Weak",
  },
  {
    id: 5,
    symbol: "MATIC/USDT",
    type: "SELL",
    price: 0.825,
    targetPrice: 0.78,
    stopLoss: 0.85,
    confidence: 88,
    timeframe: "2H",
    status: "completed",
    timestamp: "2024-01-15 11:30:00",
    source: "RSI Divergence",
    riskReward: "1:1.8",
    volume: "High",
    strength: "Strong",
  },
]

const mockProviders = [
  {
    id: 1,
    name: "CryptoAI Pro",
    description: "Advanced AI-powered crypto signals with 85% accuracy",
    accuracy: 85,
    signals: 156,
    subscribers: 12500,
    price: 49.99,
    rating: 4.8,
    status: "subscribed",
    features: ["Real-time alerts", "Risk management", "Portfolio integration"],
  },
  {
    id: 2,
    name: "DeFi Signals Elite",
    description: "Specialized DeFi and altcoin trading signals",
    accuracy: 78,
    signals: 89,
    subscribers: 8200,
    price: 39.99,
    rating: 4.6,
    status: "trial",
    features: ["DeFi focus", "Yield farming alerts", "Token launches"],
  },
  {
    id: 3,
    name: "Bitcoin Whale Tracker",
    description: "Track whale movements and institutional flows",
    accuracy: 82,
    signals: 45,
    subscribers: 15600,
    price: 79.99,
    rating: 4.9,
    status: "available",
    features: ["Whale tracking", "On-chain analysis", "Flow alerts"],
  },
  {
    id: 4,
    name: "Technical Masters",
    description: "Pure technical analysis signals for major cryptos",
    accuracy: 76,
    signals: 203,
    subscribers: 9800,
    price: 29.99,
    rating: 4.4,
    status: "available",
    features: ["Technical analysis", "Chart patterns", "Support/Resistance"],
  },
]

const mockAlerts = [
  {
    id: 1,
    symbol: "BTC/USDT",
    type: "Price Alert",
    condition: "Above $44,000",
    status: "triggered",
    timestamp: "2024-01-15 14:45:00",
    message: "Bitcoin has broken above $44,000 resistance level",
  },
  {
    id: 2,
    symbol: "ETH/USDT",
    type: "Volume Alert",
    condition: "Volume > 50M",
    status: "active",
    timestamp: "2024-01-15 13:30:00",
    message: "Ethereum volume spike detected",
  },
  {
    id: 3,
    symbol: "SOL/USDT",
    type: "Technical Alert",
    condition: "RSI < 30",
    status: "pending",
    timestamp: "2024-01-15 15:10:00",
    message: "Solana entering oversold territory",
  },
]

export default function SignalServices() {
  const [activeTab, setActiveTab] = useState("signals")
  const [isAutoRefresh, setIsAutoRefresh] = useState(true)
  const [refreshInterval, setRefreshInterval] = useState(30)
  const [filterType, setFilterType] = useState("all")
  const [filterTimeframe, setFilterTimeframe] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [signalStrength, setSignalStrength] = useState([70])

  const [signals, setSignals] = useState<any[]>([])
  const [providers, setProviders] = useState<any[]>([])
  const [alerts, setAlerts] = useState<any[]>([])

  // Auto-refresh functionality
  useEffect(() => {
    if (isAutoRefresh) {
      const interval = setInterval(() => {
        // Simulate data refresh
        console.log("Refreshing signal data...")
      }, refreshInterval * 1000)
      return () => clearInterval(interval)
    }
  }, [isAutoRefresh, refreshInterval])

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      active: { color: "bg-green-500", text: "Active" },
      triggered: { color: "bg-blue-500", text: "Triggered" },
      pending: { color: "bg-yellow-500", text: "Pending" },
      completed: { color: "bg-gray-500", text: "Completed" },
    }
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending
    return <Badge className={`${config.color} text-white`}>{config.text}</Badge>
  }

  const getTypeIcon = (type: string) => {
    return type === "BUY" ? (
      <ArrowUp className="h-4 w-4 text-green-500" />
    ) : type === "SELL" ? (
      <ArrowDown className="h-4 w-4 text-red-500" />
    ) : (
      <Minus className="h-4 w-4 text-yellow-500" />
    )
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "text-green-500"
    if (confidence >= 60) return "text-yellow-500"
    return "text-red-500"
  }

  const filteredSignals = signals.filter((signal) => {
    const matchesSearch = signal.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || signal.type.toLowerCase() === filterType.toLowerCase()
    const matchesTimeframe = filterTimeframe === "all" || signal.timeframe === filterTimeframe
    const matchesStrength = signal.confidence >= signalStrength[0]
    return matchesSearch && matchesType && matchesTimeframe && matchesStrength
  })

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3 text-white">
              <Zap className="h-8 w-8 text-blue-500" />
              Signal Services
            </h1>
            <p className="text-white mt-2">Advanced crypto trading signals and market alerts</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Switch checked={isAutoRefresh} onCheckedChange={setIsAutoRefresh} id="auto-refresh" />
              <Label htmlFor="auto-refresh" className="text-sm text-white">
                Auto Refresh
              </Label>
            </div>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-gray-800">
            <TabsTrigger value="signals" className="data-[state=active]:bg-blue-600">
              Live Signals
            </TabsTrigger>
            <TabsTrigger value="providers" className="data-[state=active]:bg-blue-600">
              Signal Providers
            </TabsTrigger>
            <TabsTrigger value="alerts" className="data-[state=active]:bg-blue-600">
              My Alerts
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-blue-600">
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Live Signals Tab */}
          <TabsContent value="signals" className="space-y-6">
            {/* Filters */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Filter className="h-5 w-5" />
                  Signal Filters
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label className="text-white">Search Symbol</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="BTC, ETH, SOL..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 bg-gray-700 border-gray-600 text-white"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white">Signal Type</Label>
                    <Select value={filterType} onValueChange={setFilterType}>
                      <SelectTrigger className="bg-gray-700 border-gray-600">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-700 border-gray-600">
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="buy">Buy Signals</SelectItem>
                        <SelectItem value="sell">Sell Signals</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white">Timeframe</Label>
                    <Select value={filterTimeframe} onValueChange={setFilterTimeframe}>
                      <SelectTrigger className="bg-gray-700 border-gray-600">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-700 border-gray-600">
                        <SelectItem value="all">All Timeframes</SelectItem>
                        <SelectItem value="15M">15 Minutes</SelectItem>
                        <SelectItem value="1H">1 Hour</SelectItem>
                        <SelectItem value="4H">4 Hours</SelectItem>
                        <SelectItem value="1D">1 Day</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white">Min Confidence: {signalStrength[0]}%</Label>
                    <Slider
                      value={signalStrength}
                      onValueChange={setSignalStrength}
                      max={100}
                      min={0}
                      step={5}
                      className="w-full"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Signals Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {/*{filteredSignals.map((signal) => (*/}
              {/*  <Card key={signal.id} className="bg-gray-800 border-gray-700 hover:border-blue-500 transition-colors">*/}
              {/*    <CardHeader className="pb-3">*/}
              {/*      <div className="flex items-center justify-between">*/}
              {/*        <div className="flex items-center gap-2">*/}
              {/*          <Bitcoin className="h-5 w-5 text-orange-500" />*/}
              {/*          <CardTitle className="text-lg text-white">{signal.symbol}</CardTitle>*/}
              {/*          {getTypeIcon(signal.type)}*/}
              {/*        </div>*/}
              {/*        {getStatusBadge(signal.status)}*/}
              {/*      </div>*/}
              {/*      <CardDescription className="text-white">*/}
              {/*        {signal.source} • {signal.timeframe}*/}
              {/*      </CardDescription>*/}
              {/*    </CardHeader>*/}
              {/*    <CardContent className="space-y-4">*/}
              {/*      <div className="grid grid-cols-2 gap-4">*/}
              {/*        <div>*/}
              {/*          <p className="text-sm text-white">Entry Price</p>*/}
              {/*          <p className="font-semibold text-white">${signal.price.toLocaleString()}</p>*/}
              {/*        </div>*/}
              {/*        <div>*/}
              {/*          <p className="text-sm text-white">Target</p>*/}
              {/*          <p className="font-semibold text-green-500">${signal.targetPrice.toLocaleString()}</p>*/}
              {/*        </div>*/}
              {/*        <div>*/}
              {/*          <p className="text-sm text-white">Stop Loss</p>*/}
              {/*          <p className="font-semibold text-red-500">${signal.stopLoss.toLocaleString()}</p>*/}
              {/*        </div>*/}
              {/*        <div>*/}
              {/*          <p className="text-sm text-white">R:R Ratio</p>*/}
              {/*          <p className="font-semibold text-white">{signal.riskReward}</p>*/}
              {/*        </div>*/}
              {/*      </div>*/}

              {/*      <div className="space-y-2">*/}
              {/*        <div className="flex justify-between items-center">*/}
              {/*          <span className="text-sm text-white">Confidence</span>*/}
              {/*          <span className={`font-semibold ${getConfidenceColor(signal.confidence)}`}>*/}
              {/*            {signal.confidence}%*/}
              {/*          </span>*/}
              {/*        </div>*/}
              {/*        <div className="w-full bg-gray-700 rounded-full h-2">*/}
              {/*          <div*/}
              {/*            className={`h-2 rounded-full ${*/}
              {/*              signal.confidence >= 80*/}
              {/*                ? "bg-green-500"*/}
              {/*                : signal.confidence >= 60*/}
              {/*                  ? "bg-yellow-500"*/}
              {/*                  : "bg-red-500"*/}
              {/*            }`}*/}
              {/*            style={{ width: `${signal.confidence}%` }}*/}
              {/*          />*/}
              {/*        </div>*/}
              {/*      </div>*/}

              {/*      <div className="flex justify-between items-center text-sm">*/}
              {/*        <span className="text-white">Volume: {signal.volume}</span>*/}
              {/*        <span className="text-white">Strength: {signal.strength}</span>*/}
              {/*      </div>*/}

              {/*      <div className="flex gap-2 pt-2">*/}
              {/*        <Button size="sm" className="flex-1">*/}
              {/*          <Target className="h-4 w-4 mr-2" />*/}
              {/*          Follow*/}
              {/*        </Button>*/}
              {/*        <Button size="sm" variant="outline" className="flex-1 bg-transparent">*/}
              {/*          <Bell className="h-4 w-4 mr-2" />*/}
              {/*          Alert*/}
              {/*        </Button>*/}
              {/*      </div>*/}
              {/*    </CardContent>*/}
              {/*  </Card>*/}
              {/*))}*/}
            </div>
          </TabsContent>

          {/* Signal Providers Tab */}
          <TabsContent value="providers" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/*{mockProviders.map((provider) => (*/}
              {/*  <Card key={provider.id} className="bg-gray-800 border-gray-700">*/}
              {/*    <CardHeader>*/}
              {/*      <div className="flex items-center justify-between">*/}
              {/*        <CardTitle className="flex items-center gap-2 text-white">*/}
              {/*          <Activity className="h-5 w-5 text-blue-500" />*/}
              {/*          {provider.name}*/}
              {/*        </CardTitle>*/}
              {/*        <div className="flex items-center gap-1">*/}
              {/*          <Star className="h-4 w-4 text-yellow-500 fill-current" />*/}
              {/*          <span className="text-sm font-semibold text-white">{provider.rating}</span>*/}
              {/*        </div>*/}
              {/*      </div>*/}
              {/*      <CardDescription className="text-white">{provider.description}</CardDescription>*/}
              {/*    </CardHeader>*/}
              {/*    <CardContent className="space-y-4">*/}
              {/*      <div className="grid grid-cols-3 gap-4 text-center">*/}
              {/*        <div>*/}
              {/*          <p className="text-2xl font-bold text-green-500">{provider.accuracy}%</p>*/}
              {/*          <p className="text-xs text-white">Accuracy</p>*/}
              {/*        </div>*/}
              {/*        <div>*/}
              {/*          <p className="text-2xl font-bold text-white">{provider.signals}</p>*/}
              {/*          <p className="text-xs text-white">Signals</p>*/}
              {/*        </div>*/}
              {/*        <div>*/}
              {/*          <p className="text-2xl font-bold text-white">{provider.subscribers.toLocaleString()}</p>*/}
              {/*          <p className="text-xs text-white">Subscribers</p>*/}
              {/*        </div>*/}
              {/*      </div>*/}

              {/*      <div className="space-y-2">*/}
              {/*        <p className="text-sm font-semibold text-white">Features:</p>*/}
              {/*        <div className="flex flex-wrap gap-2">*/}
              {/*          {provider.features.map((feature, index) => (*/}
              {/*            <Badge key={index} variant="secondary" className="text-xs">*/}
              {/*              {feature}*/}
              {/*            </Badge>*/}
              {/*          ))}*/}
              {/*        </div>*/}
              {/*      </div>*/}

              {/*      <div className="flex items-center justify-between pt-4">*/}
              {/*        <div>*/}
              {/*          <p className="text-2xl font-bold text-white">${provider.price}</p>*/}
              {/*          <p className="text-xs text-white">per month</p>*/}
              {/*        </div>*/}
              {/*        <div className="flex gap-2">*/}
              {/*          {provider.status === "subscribed" ? (*/}
              {/*            <Badge className="bg-green-500">Subscribed</Badge>*/}
              {/*          ) : provider.status === "trial" ? (*/}
              {/*            <Badge className="bg-blue-500">Free Trial</Badge>*/}
              {/*          ) : (*/}
              {/*            <Button size="sm">Subscribe</Button>*/}
              {/*          )}*/}
              {/*        </div>*/}
              {/*      </div>*/}
              {/*    </CardContent>*/}
              {/*  </Card>*/}
              {/*))}*/}
            </div>
          </TabsContent>

          {/* My Alerts Tab */}
          <TabsContent value="alerts" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Active Alerts</h3>
              <Button>
                <Bell className="h-4 w-4 mr-2" />
                Create Alert
              </Button>
            </div>

            <div className="space-y-4">
              {/*{mockAlerts.map((alert) => (*/}
              {/*  <Card key={alert.id} className="bg-gray-800 border-gray-700">*/}
              {/*    <CardContent className="p-4">*/}
              {/*      <div className="flex items-center justify-between">*/}
              {/*        <div className="flex items-center gap-4">*/}
              {/*          <div className="flex items-center gap-2">*/}
              {/*            <Bitcoin className="h-5 w-5 text-orange-500" />*/}
              {/*            <span className="font-semibold text-white">{alert.symbol}</span>*/}
              {/*          </div>*/}
              {/*          <Badge variant="outline">{alert.type}</Badge>*/}
              {/*          <span className="text-sm text-white">{alert.condition}</span>*/}
              {/*        </div>*/}
              {/*        <div className="flex items-center gap-4">*/}
              {/*          {alert.status === "triggered" ? (*/}
              {/*            <CheckCircle className="h-5 w-5 text-green-500" />*/}
              {/*          ) : alert.status === "active" ? (*/}
              {/*            <Clock className="h-5 w-5 text-blue-500" />*/}
              {/*          ) : (*/}
              {/*            <AlertTriangle className="h-5 w-5 text-yellow-500" />*/}
              {/*          )}*/}
              {/*          {getStatusBadge(alert.status)}*/}
              {/*        </div>*/}
              {/*      </div>*/}
              {/*      <p className="text-sm text-white mt-2">{alert.message}</p>*/}
              {/*      <p className="text-xs text-white mt-1">{alert.timestamp}</p>*/}
              {/*    </CardContent>*/}
              {/*  </Card>*/}
              {/*))}*/}
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Notification Settings</CardTitle>
                  <CardDescription className="text-white">Configure how you receive signal alerts</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="push-notifications" className="text-white">
                      Push Notifications
                    </Label>
                    <Switch id="push-notifications" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="email-alerts" className="text-white">
                      Email Alerts
                    </Label>
                    <Switch id="email-alerts" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="sms-alerts" className="text-white">
                      SMS Alerts
                    </Label>
                    <Switch id="sms-alerts" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white">Refresh Interval (seconds)</Label>
                    <Select
                      value={refreshInterval.toString()}
                      onValueChange={(value) => setRefreshInterval(Number(value))}
                    >
                      <SelectTrigger className="bg-gray-700 border-gray-600">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-700 border-gray-600">
                        <SelectItem value="10">10 seconds</SelectItem>
                        <SelectItem value="30">30 seconds</SelectItem>
                        <SelectItem value="60">1 minute</SelectItem>
                        <SelectItem value="30">5 minutes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Signal Preferences</CardTitle>
                  <CardDescription className="text-white">Customize your signal filtering preferences</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-white">Minimum Confidence Level</Label>
                    <Slider defaultValue={[70]} max={100} min={0} step={5} className="w-full" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white">Preferred Timeframes</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {["15M", "1H", "4H", "1D"].map((timeframe) => (
                        <div key={timeframe} className="flex items-center space-x-2">
                          <input type="checkbox" id={timeframe} defaultChecked />
                          <Label htmlFor={timeframe} className="text-white">
                            {timeframe}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white">Risk Tolerance</Label>
                    <Select defaultValue="medium">
                      <SelectTrigger className="bg-gray-700 border-gray-600">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-700 border-gray-600">
                        <SelectItem value="low">Low Risk</SelectItem>
                        <SelectItem value="medium">Medium Risk</SelectItem>
                        <SelectItem value="high">High Risk</SelectItem>
                      </SelectContent>
                    </Select>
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
