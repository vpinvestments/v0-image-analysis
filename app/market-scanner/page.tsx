"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Navigation } from "@/components/navigation"
import {
  ArrowLeft,
  Search,
  Filter,
  Bell,
  Star,
  TrendingUp,
  TrendingDown,
  Activity,
  Volume2,
  Target,
  Zap,
  Play,
  Pause,
  RefreshCw,
  Plus,
  Settings,
  Eye,
  Clock,
  Radar,
  Scan,
  Loader2,
} from "lucide-react"
import Link from "next/link"
import { getMarketScanResults, type MarketScanResult } from "@/lib/api/market-data"

const SCAN_PRESETS = [
  {
    id: "breakout",
    name: "Breakout Stocks",
    description: "Stocks breaking above resistance levels",
    icon: TrendingUp,
    color: "green",
    criteria: {
      priceChange: [2, 10],
      volume: [150, 500],
      rsi: [50, 80],
    },
  },
  {
    id: "oversold",
    name: "Oversold Opportunities",
    description: "Potentially undervalued stocks",
    icon: TrendingDown,
    color: "blue",
    criteria: {
      priceChange: [-10, -2],
      rsi: [20, 35],
      volume: [100, 300],
    },
  },
  {
    id: "momentum",
    name: "Momentum Plays",
    description: "High momentum stocks with strong trends",
    icon: Zap,
    color: "purple",
    criteria: {
      priceChange: [5, 20],
      volume: [200, 600],
      rsi: [60, 85],
    },
  },
  {
    id: "volume",
    name: "Volume Surge",
    description: "Unusual volume activity",
    icon: Volume2,
    color: "orange",
    criteria: {
      volume: [300, 1000],
      priceChange: [-5, 15],
    },
  },
  {
    id: "crypto",
    name: "Crypto Movers",
    description: "Active cryptocurrency pairs",
    icon: Activity,
    color: "cyan",
    criteria: {
      priceChange: [-15, 25],
      volume: [200, 800],
    },
  },
  {
    id: "dividend",
    name: "Dividend Stocks",
    description: "High dividend yield stocks",
    icon: Target,
    color: "emerald",
    criteria: {
      peRatio: [10, 25],
      volume: [50, 200],
    },
  },
]

export default function MarketScannerPage() {
  const [activeTab, setActiveTab] = useState("scanner")
  const [isScanning, setIsScanning] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedPreset, setSelectedPreset] = useState("breakout")
  const [scanResults, setScanResults] = useState<MarketScanResult[]>([])
  const [filteredResults, setFilteredResults] = useState<MarketScanResult[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("changePercent")
  const [sortOrder, setSortOrder] = useState("desc")
  const [showFilters, setShowFilters] = useState(false)
  const [autoRefresh, setAutoRefresh] = useState(true)
  const [refreshInterval, setRefreshInterval] = useState(30)
  const [lastRefresh, setLastRefresh] = useState(new Date())
  const [error, setError] = useState<string | null>(null)

  // Filter states
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [volumeRange, setVolumeRange] = useState([0, 100])
  const [changeRange, setChangeRange] = useState([-10, 10])
  const [selectedSectors, setSelectedSectors] = useState<string[]>([])

  // Load initial data
  useEffect(() => {
    loadScanResults()
  }, [])

  // Auto-refresh effect
  useEffect(() => {
    if (autoRefresh && isScanning) {
      const interval = setInterval(() => {
        loadScanResults()
      }, refreshInterval * 1000)

      return () => clearInterval(interval)
    }
  }, [autoRefresh, isScanning, refreshInterval])

  // Filter and search effect
  useEffect(() => {
    let filtered = scanResults

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (item) =>
          item.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.name.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Sector filter
    if (selectedSectors.length > 0) {
      filtered = filtered.filter((item) => selectedSectors.includes(item.sector))
    }

    // Price range filter
    filtered = filtered.filter((item) => item.price >= priceRange[0] && item.price <= priceRange[1])

    // Volume filter (in millions)
    filtered = filtered.filter((item) => {
      const volumeInMillions = item.volume / 1000000
      return volumeInMillions >= volumeRange[0] && volumeInMillions <= volumeRange[1]
    })

    // Change filter
    filtered = filtered.filter((item) => item.changePercent >= changeRange[0] && item.changePercent <= changeRange[1])

    // Sort results
    filtered.sort((a, b) => {
      const aVal = a[sortBy as keyof MarketScanResult] as number
      const bVal = b[sortBy as keyof MarketScanResult] as number
      return sortOrder === "desc" ? bVal - aVal : aVal - bVal
    })

    setFilteredResults(filtered)
  }, [scanResults, searchQuery, selectedSectors, priceRange, volumeRange, changeRange, sortBy, sortOrder])

  const loadScanResults = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const results = await getMarketScanResults()
      setScanResults(results)
      setLastRefresh(new Date())
    } catch (error) {
      console.error("Error loading scan results:", error)
      setError("Failed to load market data. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleStartScan = () => {
    setIsScanning(true)
    loadScanResults()
  }

  const handleStopScan = () => {
    setIsScanning(false)
  }

  const handlePresetSelect = (presetId: string) => {
    setSelectedPreset(presetId)
    const preset = SCAN_PRESETS.find((p) => p.id === presetId)
    if (preset?.criteria) {
      if (preset.criteria.priceChange) {
        setChangeRange(preset.criteria.priceChange)
      }
      if (preset.criteria.volume) {
        setVolumeRange([preset.criteria.volume[0], preset.criteria.volume[1]])
      }
    }
  }

  const getColorClasses = (color: string) => {
    const colors = {
      green: "border-green-500/20 hover:border-green-500/40 bg-green-500/5",
      blue: "border-blue-500/20 hover:border-blue-500/40 bg-blue-500/5",
      purple: "border-purple-500/20 hover:border-purple-500/40 bg-purple-500/5",
      orange: "border-orange-500/20 hover:border-orange-500/40 bg-orange-500/5",
      cyan: "border-cyan-500/20 hover:border-cyan-500/40 bg-cyan-500/5",
      emerald: "border-emerald-500/20 hover:border-emerald-500/40 bg-emerald-500/5",
    }
    return colors[color as keyof typeof colors] || colors.green
  }

  const getIconColor = (color: string) => {
    const colors = {
      green: "text-green-400",
      blue: "text-blue-400",
      purple: "text-purple-400",
      orange: "text-orange-400",
      cyan: "text-cyan-400",
      emerald: "text-emerald-400",
    }
    return colors[color as keyof typeof colors] || colors.green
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
                <h1 className="text-3xl font-bold text-white flex items-center">
                  <Radar className="w-8 h-8 mr-3 text-purple-400" />
                  Market Scanner
                </h1>
                <p className="text-slate-400">Real-time market scanning and alerts</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2 text-slate-400 text-sm">
                <Clock className="w-4 h-4" />
                <span>Last update: {lastRefresh.toLocaleTimeString()}</span>
              </div>
              <Button
                onClick={isScanning ? handleStopScan : handleStartScan}
                disabled={isLoading}
                className={`${
                  isScanning
                    ? "bg-red-500 hover:bg-red-600"
                    : "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                } text-white`}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Loading...
                  </>
                ) : isScanning ? (
                  <>
                    <Pause className="w-4 h-4 mr-2" />
                    Stop Scan
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Start Scan
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
              <p className="text-red-400">{error}</p>
            </div>
          )}

          {/* Status Bar */}
          <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50 mb-8">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <div
                      className={`w-3 h-3 rounded-full ${isScanning ? "bg-green-400 animate-pulse" : "bg-slate-500"}`}
                    />
                    <span className="text-white font-medium">{isScanning ? "Scanning Active" : "Scanner Stopped"}</span>
                  </div>
                  <div className="text-slate-400 text-sm">{filteredResults.length} results found</div>
                  <div className="text-slate-400 text-sm">
                    {filteredResults.filter((r) => r.alertTriggered).length} alerts triggered
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={autoRefresh}
                      onCheckedChange={setAutoRefresh}
                      className="data-[state=checked]:bg-purple-500"
                    />
                    <Label className="text-slate-400 text-sm">Auto-refresh</Label>
                  </div>
                  <Select value={refreshInterval.toString()} onValueChange={(v) => setRefreshInterval(Number(v))}>
                    <SelectTrigger className="w-24 bg-slate-800 border-slate-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      <SelectItem value="5">5s</SelectItem>
                      <SelectItem value="10">10s</SelectItem>
                      <SelectItem value="30">30s</SelectItem>
                      <SelectItem value="60">1m</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Main Content */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="bg-slate-900/50 border-slate-700">
              <TabsTrigger value="scanner" className="data-[state=active]:bg-purple-500">
                <Scan className="w-4 h-4 mr-2" />
                Scanner
              </TabsTrigger>
              <TabsTrigger value="presets" className="data-[state=active]:bg-purple-500">
                <Settings className="w-4 h-4 mr-2" />
                Presets
              </TabsTrigger>
            </TabsList>

            {/* Scanner Tab */}
            <TabsContent value="scanner" className="space-y-6">
              {/* Search and Filters */}
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <Input
                      placeholder="Search symbols or company names..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 bg-slate-800 border-slate-700 text-white"
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    onClick={() => setShowFilters(!showFilters)}
                    className="border-slate-700 text-slate-400 hover:text-white"
                  >
                    <Filter className="w-4 h-4 mr-2" />
                    Filters
                  </Button>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-40 bg-slate-800 border-slate-700 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-800 border-slate-700">
                      <SelectItem value="changePercent">% Change</SelectItem>
                      <SelectItem value="volume">Volume</SelectItem>
                      <SelectItem value="price">Price</SelectItem>
                      <SelectItem value="marketCap">Market Cap</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setSortOrder(sortOrder === "desc" ? "asc" : "desc")}
                    className="border-slate-700 text-slate-400 hover:text-white"
                  >
                    {sortOrder === "desc" ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              {/* Advanced Filters */}
              {showFilters && (
                <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                  <CardHeader>
                    <CardTitle className="text-white text-lg">Advanced Filters</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <Label className="text-slate-400">Price Range ($)</Label>
                        <Slider
                          value={priceRange}
                          onValueChange={setPriceRange}
                          max={1000}
                          step={10}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-slate-500">
                          <span>${priceRange[0]}</span>
                          <span>${priceRange[1]}</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-slate-400">Volume (M)</Label>
                        <Slider
                          value={volumeRange}
                          onValueChange={setVolumeRange}
                          max={500}
                          step={5}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-slate-500">
                          <span>{volumeRange[0]}M</span>
                          <span>{volumeRange[1]}M</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-slate-400">Change (%)</Label>
                        <Slider
                          value={changeRange}
                          onValueChange={setChangeRange}
                          min={-20}
                          max={20}
                          step={0.5}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-slate-500">
                          <span>{changeRange[0]}%</span>
                          <span>{changeRange[1]}%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Scan Results */}
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    <span>Scan Results ({filteredResults.length})</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-slate-400 hover:text-white"
                      onClick={loadScanResults}
                      disabled={isLoading}
                    >
                      <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="w-8 h-8 animate-spin text-purple-400" />
                      <span className="ml-2 text-slate-400">Loading market data...</span>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {/* Table Header */}
                      <div className="grid grid-cols-12 gap-4 p-3 bg-slate-800/30 rounded-lg text-slate-400 text-sm font-medium">
                        <div className="col-span-2">Symbol</div>
                        <div className="col-span-2">Price</div>
                        <div className="col-span-1">Change</div>
                        <div className="col-span-1">Volume</div>
                        <div className="col-span-1">RSI</div>
                        <div className="col-span-2">Signals</div>
                        <div className="col-span-2">Market Cap</div>
                        <div className="col-span-1">Actions</div>
                      </div>

                      {/* Table Rows */}
                      {filteredResults.map((item, index) => (
                        <div
                          key={index}
                          className={`grid grid-cols-12 gap-4 p-3 rounded-lg transition-all hover:bg-slate-800/50 ${
                            item.alertTriggered ? "bg-purple-500/10 border border-purple-500/20" : "bg-slate-800/20"
                          }`}
                        >
                          <div className="col-span-2">
                            <div className="flex items-center space-x-2">
                              {item.alertTriggered && <Bell className="w-3 h-3 text-purple-400" />}
                              <div>
                                <div className="text-white font-medium">{item.symbol}</div>
                                <div className="text-slate-400 text-xs truncate">{item.name}</div>
                              </div>
                            </div>
                          </div>
                          <div className="col-span-2">
                            <div className="text-white font-medium">${item.price.toFixed(2)}</div>
                          </div>
                          <div className="col-span-1">
                            <div
                              className={`font-medium ${item.changePercent >= 0 ? "text-green-400" : "text-red-400"}`}
                            >
                              {item.changePercent >= 0 ? "+" : ""}
                              {item.changePercent.toFixed(2)}%
                            </div>
                          </div>
                          <div className="col-span-1">
                            <div className="text-slate-300 text-sm">{(item.volume / 1000000).toFixed(1)}M</div>
                          </div>
                          <div className="col-span-1">
                            <div
                              className={`text-sm ${
                                item.rsi > 70 ? "text-red-400" : item.rsi < 30 ? "text-green-400" : "text-slate-300"
                              }`}
                            >
                              {item.rsi.toFixed(1)}
                            </div>
                          </div>
                          <div className="col-span-2">
                            <div className="flex flex-wrap gap-1">
                              {item.signals.slice(0, 2).map((signal, idx) => (
                                <Badge key={idx} className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 text-xs">
                                  {signal}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="col-span-2">
                            <div className="text-slate-300 text-sm">{item.marketCap}</div>
                          </div>
                          <div className="col-span-1">
                            <div className="flex items-center space-x-1">
                              <Button variant="ghost" size="icon" className="w-6 h-6 text-slate-400 hover:text-white">
                                <Eye className="w-3 h-3" />
                              </Button>
                              <Button variant="ghost" size="icon" className="w-6 h-6 text-slate-400 hover:text-white">
                                <Star className="w-3 h-3" />
                              </Button>
                              <Button variant="ghost" size="icon" className="w-6 h-6 text-slate-400 hover:text-white">
                                <Bell className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}

                      {filteredResults.length === 0 && !isLoading && (
                        <div className="text-center py-8 text-slate-400">
                          No results found. Try adjusting your filters or search criteria.
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Presets Tab */}
            <TabsContent value="presets" className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Scan Presets</h2>
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Preset
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SCAN_PRESETS.map((preset) => (
                  <Card
                    key={preset.id}
                    className={`backdrop-blur-xl transition-all duration-300 hover:scale-105 cursor-pointer group ${
                      selectedPreset === preset.id
                        ? "border-purple-500/40 bg-purple-500/10"
                        : getColorClasses(preset.color)
                    }`}
                    onClick={() => handlePresetSelect(preset.id)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between mb-2">
                        <preset.icon className={`w-6 h-6 ${getIconColor(preset.color)}`} />
                        <Badge className="bg-slate-700 text-slate-300 border-slate-600 text-xs">Preset</Badge>
                      </div>
                      <CardTitle className="text-white text-lg">{preset.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-300 text-sm mb-4">{preset.description}</p>
                      <div className="space-y-2">
                        {preset.criteria.priceChange && (
                          <div className="text-xs text-slate-400">
                            Price Change: {preset.criteria.priceChange[0]}% to {preset.criteria.priceChange[1]}%
                          </div>
                        )}
                        {preset.criteria.volume && (
                          <div className="text-xs text-slate-400">
                            Volume: {preset.criteria.volume[0]}% to {preset.criteria.volume[1]}%
                          </div>
                        )}
                        {preset.criteria.rsi && (
                          <div className="text-xs text-slate-400">
                            RSI: {preset.criteria.rsi[0]} to {preset.criteria.rsi[1]}
                          </div>
                        )}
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
