"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  ChevronLeft,
  AlertCircle,
  Check,
  Eye,
  EyeOff,
  RefreshCw,
  Play,
  Pause,
  Plus,
  Trash2,
  Edit,
  Lock,
  Shield,
  BarChart3,
  Clock,
  Zap,
  Key,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useAuth } from "@/lib/auth-context"

export default function ApiAlgorithmicTrading() {
  const router = useRouter()
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState("api-keys")
  const [isLoading, setIsLoading] = useState(true)
  const [showApiKey, setShowApiKey] = useState<Record<string, boolean>>({})
  const [showApiSecret, setShowApiSecret] = useState<Record<string, boolean>>({})
  const [addingExchange, setAddingExchange] = useState(false)
  const [selectedExchange, setSelectedExchange] = useState("")
  const [apiKey, setApiKey] = useState("")
  const [apiSecret, setApiSecret] = useState("")
  const [apiPassphrase, setApiPassphrase] = useState("")
  const [testMode, setTestMode] = useState(true)
  const [refreshing, setRefreshing] = useState<Record<string, boolean>>({})
  const [selectedStrategy, setSelectedStrategy] = useState("dca")
  const [riskLevel, setRiskLevel] = useState(5)
  const [maxAllocation, setMaxAllocation] = useState(20)
  const [tradingEnabled, setTradingEnabled] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)

  // Mock data for exchanges
  const exchanges = [
    {
      id: "binance",
      name: "Binance",
      logo: "🟡",
      status: "connected",
      lastSync: "2 minutes ago",
      tradingEnabled: true,
    },
    {
      id: "coinbase",
      name: "Coinbase",
      logo: "🔵",
      status: "connected",
      lastSync: "5 minutes ago",
      tradingEnabled: false,
    },
    { id: "kraken", name: "Kraken", logo: "🟣", status: "error", lastSync: "1 hour ago", tradingEnabled: false },
  ]

  // Mock data for strategies
  const strategies = [
    {
      id: "dca",
      name: "Dollar Cost Averaging",
      description: "Automatically buy at regular intervals",
      risk: "Low",
      assets: ["BTC", "ETH"],
    },
    {
      id: "grid",
      name: "Grid Trading",
      description: "Buy low, sell high in a price range",
      risk: "Medium",
      assets: ["BTC", "ETH", "SOL"],
    },
    {
      id: "momentum",
      name: "Momentum Trading",
      description: "Follow market trends and momentum",
      risk: "High",
      assets: ["BTC", "ETH", "SOL", "ADA", "AVAX"],
    },
    {
      id: "arbitrage",
      name: "Cross-Exchange Arbitrage",
      description: "Profit from price differences between exchanges",
      risk: "Medium",
      assets: ["BTC", "ETH", "USDT"],
    },
  ]

  // Mock data for active bots
  const activeBots = [
    {
      id: "bot1",
      name: "BTC DCA Bot",
      strategy: "Dollar Cost Averaging",
      asset: "BTC",
      status: "active",
      profit: "+2.3%",
      trades: 12,
      lastTrade: "10 minutes ago",
    },
    {
      id: "bot2",
      name: "ETH Grid Bot",
      strategy: "Grid Trading",
      asset: "ETH",
      status: "active",
      profit: "+5.7%",
      trades: 28,
      lastTrade: "2 minutes ago",
    },
    {
      id: "bot3",
      name: "SOL Momentum",
      strategy: "Momentum Trading",
      asset: "SOL",
      status: "paused",
      profit: "-1.2%",
      trades: 8,
      lastTrade: "2 hours ago",
    },
  ]

  // Mock data for trade history
  const tradeHistory = [
    {
      id: "trade1",
      bot: "BTC DCA Bot",
      type: "BUY",
      asset: "BTC",
      amount: "0.0025",
      price: "$42,350",
      value: "$105.88",
      time: "10 minutes ago",
      status: "completed",
    },
    {
      id: "trade2",
      bot: "ETH Grid Bot",
      type: "SELL",
      asset: "ETH",
      amount: "0.15",
      price: "$2,250",
      value: "$337.50",
      time: "25 minutes ago",
      status: "completed",
    },
    {
      id: "trade3",
      bot: "ETH Grid Bot",
      type: "BUY",
      asset: "ETH",
      amount: "0.12",
      price: "$2,180",
      value: "$261.60",
      time: "1 hour ago",
      status: "completed",
    },
    {
      id: "trade4",
      bot: "SOL Momentum",
      type: "BUY",
      asset: "SOL",
      amount: "2.5",
      price: "$98.50",
      value: "$246.25",
      time: "2 hours ago",
      status: "completed",
    },
    {
      id: "trade5",
      bot: "BTC DCA Bot",
      type: "BUY",
      asset: "BTC",
      amount: "0.0022",
      price: "$41,980",
      value: "$92.36",
      time: "1 day ago",
      status: "completed",
    },
  ]

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  // Toggle API key visibility
  const toggleApiKeyVisibility = (exchangeId: string) => {
    setShowApiKey((prev) => ({
      ...prev,
      [exchangeId]: !prev[exchangeId],
    }))
  }

  // Toggle API secret visibility
  const toggleApiSecretVisibility = (exchangeId: string) => {
    setShowApiSecret((prev) => ({
      ...prev,
      [exchangeId]: !prev[exchangeId],
    }))
  }

  // Simulate refreshing exchange connection
  const refreshExchange = (exchangeId: string) => {
    setRefreshing((prev) => ({ ...prev, [exchangeId]: true }))
    setTimeout(() => {
      setRefreshing((prev) => ({ ...prev, [exchangeId]: false }))
    }, 2000)
  }

  // Handle adding new exchange
  const handleAddExchange = () => {
    setAddingExchange(false)
    // Reset form
    setSelectedExchange("")
    setApiKey("")
    setApiSecret("")
    setApiPassphrase("")
  }

  // Handle enabling/disabling trading
  const handleTradingToggle = () => {
    if (tradingEnabled) {
      setTradingEnabled(false)
    } else {
      setShowConfirmation(true)
    }
  }

  // Confirm enabling trading
  const confirmEnableTrading = () => {
    setTradingEnabled(true)
    setShowConfirmation(false)
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-50">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-xl">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => router.push("/dashboard")} className="rounded-full">
              <ChevronLeft className="h-5 w-5" />
              <span className="sr-only">Back to Dashboard</span>
            </Button>
            <div>
              <h1 className="text-xl font-bold tracking-tight">API Algorithmic Trading</h1>
              <p className="text-sm text-slate-400">Connect exchanges and set up automated trading</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant={tradingEnabled ? "default" : "outline"}
              className={tradingEnabled ? "bg-green-500/20 text-green-400 hover:bg-green-500/30" : ""}
            >
              {tradingEnabled ? "Trading Enabled" : "Trading Disabled"}
            </Badge>
            <Switch
              checked={tradingEnabled}
              onCheckedChange={handleTradingToggle}
              className={tradingEnabled ? "data-[state=checked]:bg-green-500" : ""}
            />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 container py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid grid-cols-5 gap-2 bg-slate-900/50 p-1">
            <TabsTrigger value="api-keys" className="data-[state=active]:bg-slate-800">
              <Key className="h-4 w-4 mr-2" />
              API Keys
            </TabsTrigger>
            <TabsTrigger value="strategies" className="data-[state=active]:bg-slate-800">
              <Zap className="h-4 w-4 mr-2" />
              Strategies
            </TabsTrigger>
            <TabsTrigger value="active-bots" className="data-[state=active]:bg-slate-800">
              <Play className="h-4 w-4 mr-2" />
              Active Bots
            </TabsTrigger>
            <TabsTrigger value="trade-history" className="data-[state=active]:bg-slate-800">
              <Clock className="h-4 w-4 mr-2" />
              Trade History
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-slate-800">
              <Shield className="h-4 w-4 mr-2" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* API Keys Tab */}
          <TabsContent value="api-keys" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Exchange Connections</h2>
              <Dialog open={addingExchange} onOpenChange={setAddingExchange}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Exchange
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-900 border border-slate-800">
                  <DialogHeader>
                    <DialogTitle>Add Exchange API</DialogTitle>
                    <DialogDescription>
                      Connect your exchange account to enable algorithmic trading. Your API keys are encrypted and
                      stored securely.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="exchange">Exchange</Label>
                      <Select value={selectedExchange} onValueChange={setSelectedExchange}>
                        <SelectTrigger className="bg-slate-950 border-slate-800">
                          <SelectValue placeholder="Select exchange" />
                        </SelectTrigger>
                        <SelectContent className="bg-slate-900 border-slate-800">
                          <SelectItem value="binance">Binance</SelectItem>
                          <SelectItem value="coinbase">Coinbase</SelectItem>
                          <SelectItem value="kraken">Kraken</SelectItem>
                          <SelectItem value="kucoin">KuCoin</SelectItem>
                          <SelectItem value="ftx">FTX</SelectItem>
                          <SelectItem value="bybit">Bybit</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="apiKey">API Key</Label>
                      <Input
                        id="apiKey"
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        className="bg-slate-950 border-slate-800"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="apiSecret">API Secret</Label>
                      <div className="relative">
                        <Input
                          id="apiSecret"
                          type={showApiSecret["new"] ? "text" : "password"}
                          value={apiSecret}
                          onChange={(e) => setApiSecret(e.target.value)}
                          className="bg-slate-950 border-slate-800 pr-10"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full"
                          onClick={() => toggleApiSecretVisibility("new")}
                        >
                          {showApiSecret["new"] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="apiPassphrase">API Passphrase (if required)</Label>
                      <Input
                        id="apiPassphrase"
                        value={apiPassphrase}
                        onChange={(e) => setApiPassphrase(e.target.value)}
                        className="bg-slate-950 border-slate-800"
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch id="testMode" checked={testMode} onCheckedChange={setTestMode} />
                      <Label htmlFor="testMode">Use test mode (paper trading)</Label>
                    </div>
                  </div>
                  <Alert className="bg-amber-900/20 border-amber-800 text-amber-400">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Important Security Notice</AlertTitle>
                    <AlertDescription>
                      Only provide API keys with trading permissions. Never share keys with withdrawal access.
                    </AlertDescription>
                  </Alert>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setAddingExchange(false)} className="border-slate-700">
                      Cancel
                    </Button>
                    <Button onClick={handleAddExchange} className="bg-gradient-to-r from-cyan-500 to-blue-500">
                      Add Exchange
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {exchanges.map((exchange) => (
                <Card key={exchange.id} className="bg-slate-900/50 border-slate-800">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="text-2xl">{exchange.logo}</div>
                        <CardTitle>{exchange.name}</CardTitle>
                      </div>
                      <Badge
                        variant={exchange.status === "connected" ? "default" : "destructive"}
                        className={exchange.status === "connected" ? "bg-green-500/20 text-green-400" : ""}
                      >
                        {exchange.status === "connected" ? (
                          <Check className="h-3 w-3 mr-1" />
                        ) : (
                          <AlertCircle className="h-3 w-3 mr-1" />
                        )}
                        {exchange.status === "connected" ? "Connected" : "Connection Error"}
                      </Badge>
                    </div>
                    <CardDescription>Last synced: {exchange.lastSync}</CardDescription>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <div className="grid gap-4">
                      <div className="grid gap-2">
                        <div className="flex justify-between items-center">
                          <Label htmlFor={`${exchange.id}-apiKey`}>API Key</Label>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => toggleApiKeyVisibility(exchange.id)}
                          >
                            {showApiKey[exchange.id] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                          </Button>
                        </div>
                        <Input
                          id={`${exchange.id}-apiKey`}
                          value={
                            showApiKey[exchange.id]
                              ? "8x7y6z5w4v3u2t1s0r9q8p7o6n5m4l3k"
                              : "••••••••••••••••••••••••••••••••"
                          }
                          disabled
                          className="bg-slate-950 border-slate-800 font-mono text-sm"
                        />
                      </div>
                      <div className="grid gap-2">
                        <div className="flex justify-between items-center">
                          <Label htmlFor={`${exchange.id}-apiSecret`}>API Secret</Label>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => toggleApiSecretVisibility(exchange.id)}
                          >
                            {showApiSecret[exchange.id] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                          </Button>
                        </div>
                        <Input
                          id={`${exchange.id}-apiSecret`}
                          value={
                            showApiSecret[exchange.id]
                              ? "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0"
                              : "••••••••••••••••••••••••••••••••••••••••••"
                          }
                          disabled
                          className="bg-slate-950 border-slate-800 font-mono text-sm"
                        />
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <div className="flex items-center gap-2">
                      <Switch
                        id={`${exchange.id}-trading`}
                        checked={exchange.tradingEnabled}
                        disabled={exchange.status !== "connected"}
                      />
                      <Label htmlFor={`${exchange.id}-trading`}>Enable Trading</Label>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-slate-700 bg-transparent"
                        onClick={() => refreshExchange(exchange.id)}
                        disabled={refreshing[exchange.id]}
                      >
                        <RefreshCw className={`h-4 w-4 mr-1 ${refreshing[exchange.id] ? "animate-spin" : ""}`} />
                        {refreshing[exchange.id] ? "Refreshing..." : "Refresh"}
                      </Button>
                      <Button variant="outline" size="sm" className="border-slate-700 bg-transparent">
                        <Edit className="h-4 w-4 mr-1" />
                        Edit
                      </Button>
                      <Button variant="destructive" size="sm">
                        <Trash2 className="h-4 w-4 mr-1" />
                        Remove
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>

            <Alert className="bg-slate-900/50 border-slate-800">
              <Lock className="h-4 w-4" />
              <AlertTitle>Your API keys are secure</AlertTitle>
              <AlertDescription>
                All API keys are encrypted with AES-256 and stored securely. VP Investments never has access to your
                withdrawal permissions.
              </AlertDescription>
            </Alert>
          </TabsContent>

          {/* Strategies Tab */}
          <TabsContent value="strategies" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Trading Strategies</h2>
              <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600">
                <Plus className="h-4 w-4 mr-2" />
                Create Custom Strategy
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {strategies.map((strategy) => (
                <Card
                  key={strategy.id}
                  className={`bg-slate-900/50 border-slate-800 ${selectedStrategy === strategy.id ? "ring-2 ring-cyan-500" : ""}`}
                >
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle>{strategy.name}</CardTitle>
                      <Badge
                        variant={
                          strategy.risk === "Low" ? "outline" : strategy.risk === "Medium" ? "secondary" : "destructive"
                        }
                        className={
                          strategy.risk === "Low"
                            ? "border-green-500 text-green-400"
                            : strategy.risk === "Medium"
                              ? "bg-amber-500/20 text-amber-400 border-amber-500"
                              : "bg-red-500/20 text-red-400 border-red-500"
                        }
                      >
                        {strategy.risk} Risk
                      </Badge>
                    </div>
                    <CardDescription>{strategy.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {strategy.assets.map((asset) => (
                        <Badge key={asset} variant="outline" className="border-slate-700">
                          {asset}
                        </Badge>
                      ))}
                    </div>
                    <div className="grid gap-4">
                      <div className="grid gap-2">
                        <div className="flex justify-between">
                          <Label>Risk Level</Label>
                          <span className="text-sm text-slate-400">
                            {strategy.risk === "Low" ? "1-3" : strategy.risk === "Medium" ? "4-7" : "8-10"}
                          </span>
                        </div>
                        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              strategy.risk === "Low"
                                ? "bg-green-500"
                                : strategy.risk === "Medium"
                                  ? "bg-amber-500"
                                  : "bg-red-500"
                            }`}
                            style={{
                              width: strategy.risk === "Low" ? "30%" : strategy.risk === "Medium" ? "60%" : "90%",
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      className={`w-full ${
                        selectedStrategy === strategy.id
                          ? "bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
                          : "bg-slate-800 hover:bg-slate-700"
                      }`}
                      onClick={() => setSelectedStrategy(strategy.id)}
                    >
                      {selectedStrategy === strategy.id ? "Selected" : "Select Strategy"}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle>Strategy Configuration</CardTitle>
                <CardDescription>Configure your selected trading strategy parameters</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="strategy-name">Strategy Name</Label>
                    <Input
                      id="strategy-name"
                      placeholder="My Trading Strategy"
                      className="bg-slate-950 border-slate-800"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="exchange">Exchange</Label>
                    <Select defaultValue="binance">
                      <SelectTrigger className="bg-slate-950 border-slate-800">
                        <SelectValue placeholder="Select exchange" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-800">
                        <SelectItem value="binance">Binance</SelectItem>
                        <SelectItem value="coinbase">Coinbase</SelectItem>
                        <SelectItem value="kraken">Kraken</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-2">
                  <div className="flex justify-between">
                    <Label htmlFor="risk-level">Risk Level: {riskLevel}/10</Label>
                    <span className="text-sm text-slate-400">
                      {riskLevel <= 3 ? "Conservative" : riskLevel <= 7 ? "Moderate" : "Aggressive"}
                    </span>
                  </div>
                  <Slider
                    id="risk-level"
                    min={1}
                    max={10}
                    step={1}
                    value={[riskLevel]}
                    onValueChange={(value) => setRiskLevel(value[0])}
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Conservative</span>
                    <span>Moderate</span>
                    <span>Aggressive</span>
                  </div>
                </div>

                <div className="grid gap-2">
                  <div className="flex justify-between">
                    <Label htmlFor="max-allocation">Max Allocation Per Trade: {maxAllocation}%</Label>
                    <span className="text-sm text-slate-400">
                      {maxAllocation <= 10 ? "Low" : maxAllocation <= 25 ? "Medium" : "High"} Exposure
                    </span>
                  </div>
                  <Slider
                    id="max-allocation"
                    min={1}
                    max={50}
                    step={1}
                    value={[maxAllocation]}
                    onValueChange={(value) => setMaxAllocation(value[0])}
                    className="py-4"
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="trading-pair">Trading Pair</Label>
                    <Select defaultValue="btcusdt">
                      <SelectTrigger className="bg-slate-950 border-slate-800">
                        <SelectValue placeholder="Select trading pair" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-800">
                        <SelectItem value="btcusdt">BTC/USDT</SelectItem>
                        <SelectItem value="ethusdt">ETH/USDT</SelectItem>
                        <SelectItem value="solusdt">SOL/USDT</SelectItem>
                        <SelectItem value="adausdt">ADA/USDT</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="timeframe">Timeframe</Label>
                    <Select defaultValue="1h">
                      <SelectTrigger className="bg-slate-950 border-slate-800">
                        <SelectValue placeholder="Select timeframe" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-800">
                        <SelectItem value="5m">5 minutes</SelectItem>
                        <SelectItem value="15m">15 minutes</SelectItem>
                        <SelectItem value="1h">1 hour</SelectItem>
                        <SelectItem value="4h">4 hours</SelectItem>
                        <SelectItem value="1d">1 day</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label>Advanced Settings</Label>
                  <div className="grid gap-4 p-4 bg-slate-950 rounded-lg border border-slate-800">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Take Profit</h4>
                        <p className="text-sm text-slate-400">Automatically sell when profit target is reached</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Stop Loss</h4>
                        <p className="text-sm text-slate-400">Automatically sell to limit losses</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Trailing Stop</h4>
                        <p className="text-sm text-slate-400">Dynamic stop loss that follows price</p>
                      </div>
                      <Switch />
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600">
                  <Play className="h-4 w-4 mr-2" />
                  Deploy Trading Bot
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          {/* Active Bots Tab */}
          <TabsContent value="active-bots" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Active Trading Bots</h2>
              <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600">
                <Plus className="h-4 w-4 mr-2" />
                Deploy New Bot
              </Button>
            </div>

            <div className="grid gap-4">
              {activeBots.map((bot) => (
                <Card key={bot.id} className="bg-slate-900/50 border-slate-800">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <CardTitle>{bot.name}</CardTitle>
                        <Badge
                          variant={bot.status === "active" ? "default" : "secondary"}
                          className={
                            bot.status === "active"
                              ? "bg-green-500/20 text-green-400"
                              : "bg-amber-500/20 text-amber-400"
                          }
                        >
                          {bot.status === "active" ? (
                            <Play className="h-3 w-3 mr-1" />
                          ) : (
                            <Pause className="h-3 w-3 mr-1" />
                          )}
                          {bot.status === "active" ? "Active" : "Paused"}
                        </Badge>
                      </div>
                      <Badge
                        variant={Number.parseFloat(bot.profit) >= 0 ? "outline" : "destructive"}
                        className={Number.parseFloat(bot.profit) >= 0 ? "border-green-500 text-green-400" : ""}
                      >
                        {bot.profit}
                      </Badge>
                    </div>
                    <CardDescription>
                      {bot.strategy} • {bot.asset} • {bot.trades} trades • Last trade: {bot.lastTrade}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <div className="grid gap-4">
                      <div className="grid gap-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-400">Performance</span>
                          <span className={Number.parseFloat(bot.profit) >= 0 ? "text-green-400" : "text-red-400"}>
                            {bot.profit}
                          </span>
                        </div>
                        <Progress
                          value={Number.parseFloat(bot.profit) >= 0 ? Number.parseFloat(bot.profit) * 10 : 0}
                          className="h-2 bg-slate-800"
                          indicatorClassName={Number.parseFloat(bot.profit) >= 0 ? "bg-green-500" : "bg-red-500"}
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <div className="text-sm text-slate-400">Trades</div>
                          <div className="font-medium">{bot.trades}</div>
                        </div>
                        <div>
                          <div className="text-sm text-slate-400">Win Rate</div>
                          <div className="font-medium">
                            {bot.id === "bot1" ? "67%" : bot.id === "bot2" ? "78%" : "55%"}
                          </div>
                        </div>
                        <div>
                          <div className="text-sm text-slate-400">Avg. Profit</div>
                          <div
                            className={bot.id === "bot3" ? "font-medium text-red-400" : "font-medium text-green-400"}
                          >
                            {bot.id === "bot1" ? "+1.2%" : bot.id === "bot2" ? "+1.8%" : "-0.9%"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button variant="outline" size="sm" className="border-slate-700 bg-transparent">
                      <BarChart3 className="h-4 w-4 mr-1" />
                      Analytics
                    </Button>
                    <div className="flex gap-2">
                      {bot.status === "active" ? (
                        <Button variant="outline" size="sm" className="border-slate-700 bg-transparent">
                          <Pause className="h-4 w-4 mr-1" />
                          Pause
                        </Button>
                      ) : (
                        <Button variant="outline" size="sm" className="border-slate-700 bg-transparent">
                          <Play className="h-4 w-4 mr-1" />
                          Resume
                        </Button>
                      )}
                      <Button variant="destructive" size="sm">
                        <Trash2 className="h-4 w-4 mr-1" />
                        Delete
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Trade History Tab */}
          <TabsContent value="trade-history" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Trade History</h2>
              <div className="flex gap-2">
                <Select defaultValue="all">
                  <SelectTrigger className="w-[180px] bg-slate-900 border-slate-800">
                    <SelectValue placeholder="Filter by bot" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-800">
                    <SelectItem value="all">All Bots</SelectItem>
                    <SelectItem value="bot1">BTC DCA Bot</SelectItem>
                    <SelectItem value="bot2">ETH Grid Bot</SelectItem>
                    <SelectItem value="bot3">SOL Momentum</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" className="border-slate-700 bg-transparent">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </div>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-800">
                        <th className="text-left p-4 text-slate-400 font-medium">Bot</th>
                        <th className="text-left p-4 text-slate-400 font-medium">Type</th>
                        <th className="text-left p-4 text-slate-400 font-medium">Asset</th>
                        <th className="text-right p-4 text-slate-400 font-medium">Amount</th>
                        <th className="text-right p-4 text-slate-400 font-medium">Price</th>
                        <th className="text-right p-4 text-slate-400 font-medium">Value</th>
                        <th className="text-right p-4 text-slate-400 font-medium">Time</th>
                        <th className="text-right p-4 text-slate-400 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tradeHistory.map((trade) => (
                        <tr key={trade.id} className="border-b border-slate-800 hover:bg-slate-800/50">
                          <td className="p-4">{trade.bot}</td>
                          <td className="p-4">
                            <Badge
                              variant={trade.type === "BUY" ? "default" : "destructive"}
                              className={
                                trade.type === "BUY"
                                  ? "bg-green-500/20 text-green-400 hover:bg-green-500/30"
                                  : "bg-red-500/20 text-red-400 hover:bg-red-500/30"
                              }
                            >
                              {trade.type}
                            </Badge>
                          </td>
                          <td className="p-4">{trade.asset}</td>
                          <td className="p-4 text-right font-mono">{trade.amount}</td>
                          <td className="p-4 text-right font-mono">{trade.price}</td>
                          <td className="p-4 text-right font-mono">{trade.value}</td>
                          <td className="p-4 text-right text-slate-400">{trade.time}</td>
                          <td className="p-4 text-right">
                            <Badge variant="outline" className="border-green-500 text-green-400">
                              {trade.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between border-t border-slate-800 px-4 py-3">
                <div className="text-sm text-slate-400">Showing 5 of 128 trades</div>
                <div className="flex gap-1">
                  <Button variant="outline" size="sm" className="border-slate-700 bg-transparent" disabled>
                    Previous
                  </Button>
                  <Button variant="outline" size="sm" className="border-slate-700 bg-transparent">
                    Next
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <h2 className="text-xl font-semibold">Trading Settings</h2>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle>Risk Management</CardTitle>
                <CardDescription>Configure global risk settings for all trading bots</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-2">
                  <div className="flex justify-between">
                    <Label htmlFor="max-portfolio-risk">Maximum Portfolio Risk: {riskLevel * 5}%</Label>
                    <span className="text-sm text-slate-400">
                      {riskLevel <= 3 ? "Conservative" : riskLevel <= 7 ? "Moderate" : "Aggressive"}
                    </span>
                  </div>
                  <Slider
                    id="max-portfolio-risk"
                    min={1}
                    max={10}
                    step={1}
                    value={[riskLevel]}
                    onValueChange={(value) => setRiskLevel(value[0])}
                    className="py-4"
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="max-drawdown">Maximum Drawdown</Label>
                    <Select defaultValue="15">
                      <SelectTrigger className="bg-slate-950 border-slate-800">
                        <SelectValue placeholder="Select maximum drawdown" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-800">
                        <SelectItem value="5">5%</SelectItem>
                        <SelectItem value="10">10%</SelectItem>
                        <SelectItem value="15">15%</SelectItem>
                        <SelectItem value="20">20%</SelectItem>
                        <SelectItem value="25">25%</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="default-stop-loss">Default Stop Loss</Label>
                    <Select defaultValue="10">
                      <SelectTrigger className="bg-slate-950 border-slate-800">
                        <SelectValue placeholder="Select default stop loss" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-800">
                        <SelectItem value="5">5%</SelectItem>
                        <SelectItem value="10">10%</SelectItem>
                        <SelectItem value="15">15%</SelectItem>
                        <SelectItem value="20">20%</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="default-take-profit">Default Take Profit</Label>
                    <Select defaultValue="20">
                      <SelectTrigger className="bg-slate-950 border-slate-800">
                        <SelectValue placeholder="Select default take profit" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-800">
                        <SelectItem value="10">10%</SelectItem>
                        <SelectItem value="15">15%</SelectItem>
                        <SelectItem value="20">20%</SelectItem>
                        <SelectItem value="25">25%</SelectItem>
                        <SelectItem value="30">30%</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="max-open-trades">Maximum Open Trades</Label>
                    <Select defaultValue="5">
                      <SelectTrigger className="bg-slate-950 border-slate-800">
                        <SelectValue placeholder="Select maximum open trades" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-800">
                        <SelectItem value="3">3</SelectItem>
                        <SelectItem value="5">5</SelectItem>
                        <SelectItem value="10">10</SelectItem>
                        <SelectItem value="15">15</SelectItem>
                        <SelectItem value="unlimited">Unlimited</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label>Safety Features</Label>
                  <div className="grid gap-4 p-4 bg-slate-950 rounded-lg border border-slate-800">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Emergency Stop</h4>
                        <p className="text-sm text-slate-400">Stop all bots if portfolio drops more than 15%</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Market Volatility Protection</h4>
                        <p className="text-sm text-slate-400">Pause trading during extreme market volatility</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Daily Loss Limit</h4>
                        <p className="text-sm text-slate-400">Stop trading if daily loss exceeds 5%</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600">
                  Save Settings
                </Button>
              </CardFooter>
            </Card>

            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>Configure how you want to receive trading notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Email Notifications</h4>
                      <p className="text-sm text-slate-400">Receive trade notifications via email</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Push Notifications</h4>
                      <p className="text-sm text-slate-400">Receive notifications in your browser</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">SMS Notifications</h4>
                      <p className="text-sm text-slate-400">Receive important alerts via SMS</p>
                    </div>
                    <Switch />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label>Notification Events</Label>
                  <div className="grid gap-4 p-4 bg-slate-950 rounded-lg border border-slate-800">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Trade Executed</h4>
                        <p className="text-sm text-slate-400">When a bot makes a trade</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Take Profit Hit</h4>
                        <p className="text-sm text-slate-400">When take profit target is reached</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Stop Loss Hit</h4>
                        <p className="text-sm text-slate-400">When stop loss is triggered</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Bot Status Change</h4>
                        <p className="text-sm text-slate-400">When a bot is started, paused, or stopped</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Daily Summary</h4>
                        <p className="text-sm text-slate-400">Daily performance report</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600">
                  Save Notification Settings
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Enable Trading Confirmation Dialog */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent className="bg-slate-900 border border-slate-800">
          <DialogHeader>
            <DialogTitle>Enable Algorithmic Trading</DialogTitle>
            <DialogDescription>
              You are about to enable automated trading using your exchange API keys. Please confirm that you understand
              the risks involved.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <Alert className="bg-amber-900/20 border-amber-800 text-amber-400">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Trading Risk Warning</AlertTitle>
              <AlertDescription>
                Algorithmic trading involves financial risk. Past performance is not indicative of future results. Only
                trade with funds you can afford to lose.
              </AlertDescription>
            </Alert>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                <p className="text-sm">Your API keys are encrypted and stored securely</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                <p className="text-sm">You can disable trading at any time</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                <p className="text-sm">Risk management settings are in place</p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirmation(false)} className="border-slate-700">
              Cancel
            </Button>
            <Button onClick={confirmEnableTrading} className="bg-gradient-to-r from-cyan-500 to-blue-500">
              <Shield className="h-4 w-4 mr-2" />
              Enable Trading
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
