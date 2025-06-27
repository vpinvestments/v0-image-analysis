"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Cpu,
  Zap,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calculator,
  Thermometer,
  Clock,
  BarChart3,
  AlertTriangle,
  CheckCircle,
  Info,
  Pickaxe,
  Coins,
  Activity,
  Settings,
  Globe,
} from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"

interface MiningData {
  coin: string
  symbol: string
  algorithm: string
  price: number
  difficulty: number
  blockReward: number
  networkHashrate: string
  profitability: number
  dailyRevenue: number
  monthlyRevenue: number
  yearlyRevenue: number
  breakEvenDays: number
  roi: number
}

interface HardwareData {
  id: string
  name: string
  hashrate: number
  power: number
  price: number
  efficiency: number
  algorithm: string
  manufacturer: string
  releaseDate: string
  availability: "available" | "limited" | "sold-out"
}

interface ElectricityRate {
  country: string
  region?: string
  rate: number
  currency: string
  flag: string
}

export default function CryptoMiningClient() {
  const [miningData, setMiningData] = useState<MiningData[]>([])
  const [hardwareData, setHardwareData] = useState<HardwareData[]>([])
  const [electricityRates, setElectricityRates] = useState<ElectricityRate[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCoin, setSelectedCoin] = useState("bitcoin")
  const [selectedHardware, setSelectedHardware] = useState("antminer-s19-pro")
  const [electricityCost, setElectricityCost] = useState("0.12")
  const [selectedRegion, setSelectedRegion] = useState("custom")
  const [poolFee, setPoolFee] = useState("1")
  const [calculationResults, setCalculationResults] = useState<any>(null)
  const [quantity, setQuantity] = useState("1")
  const [uptime, setUptime] = useState("95")
  const [maintenanceCost, setMaintenanceCost] = useState("2")
  const [initialInvestment, setInitialInvestment] = useState("")
  const [priceScenario, setPriceScenario] = useState("current")
  const [lastUpdated, setLastUpdated] = useState<string>("")

  useEffect(() => {
    // Initialize with default calculation on component mount
    if (!calculationResults && miningData.length > 0 && hardwareData.length > 0) {
      calculateProfitability()
    }
  }, [miningData, hardwareData])

  useEffect(() => {
    fetchMiningData()
    fetchHardwareData()
  }, [])

  const fetchElectricityRates = async () => {
    // Simulate API call with realistic electricity rates by region
    const mockRates: ElectricityRate[] = [
      { country: "United States", region: "Texas", rate: 0.08, currency: "USD", flag: "🇺🇸" },
      { country: "United States", region: "California", rate: 0.22, currency: "USD", flag: "🇺🇸" },
      { country: "United States", region: "Washington", rate: 0.09, currency: "USD", flag: "🇺🇸" },
      { country: "Canada", region: "Quebec", rate: 0.06, currency: "USD", flag: "🇨🇦" },
      { country: "Canada", region: "Alberta", rate: 0.11, currency: "USD", flag: "🇨🇦" },
      { country: "China", region: "Sichuan", rate: 0.04, currency: "USD", flag: "🇨🇳" },
      { country: "China", region: "Inner Mongolia", rate: 0.05, currency: "USD", flag: "🇨🇳" },
      { country: "Russia", region: "Siberia", rate: 0.03, currency: "USD", flag: "🇷🇺" },
      { country: "Kazakhstan", rate: 0.04, currency: "USD", flag: "🇰🇿" },
      { country: "Iceland", rate: 0.05, currency: "USD", flag: "🇮🇸" },
      { country: "Norway", rate: 0.16, currency: "USD", flag: "🇳🇴" },
      { country: "Sweden", rate: 0.2, currency: "USD", flag: "🇸🇪" },
      { country: "Germany", rate: 0.35, currency: "USD", flag: "🇩🇪" },
      { country: "United Kingdom", rate: 0.28, currency: "USD", flag: "🇬🇧" },
      { country: "France", rate: 0.19, currency: "USD", flag: "🇫🇷" },
      { country: "Netherlands", rate: 0.23, currency: "USD", flag: "🇳🇱" },
      { country: "Iran", rate: 0.02, currency: "USD", flag: "🇮🇷" },
      { country: "Venezuela", rate: 0.01, currency: "USD", flag: "🇻🇪" },
      { country: "Paraguay", rate: 0.05, currency: "USD", flag: "🇵🇾" },
      { country: "Georgia", rate: 0.07, currency: "USD", flag: "🇬🇪" },
    ]
    setElectricityRates(mockRates)
  }

  const fetchMiningData = async () => {
    try {
      const response = await fetch("/api/mining-data")
      const data = await response.json()

      if (data.success && data.miningData) {
        setMiningData(data.miningData)
        setLastUpdated(data.lastUpdated)
        console.log("✅ Mining data updated with live prices:", data.lastUpdated)
      } else {
        console.warn("⚠️ Using fallback mining data:", data.message)
        setMiningData(data.miningData || [])
      }
    } catch (error) {
      console.error("Error fetching mining data:", error)
      // Keep existing fallback data structure but log the error
      const fallbackData: MiningData[] = [
        {
          coin: "Bitcoin",
          symbol: "BTC",
          algorithm: "SHA-256",
          price: 43250,
          difficulty: 67957790298897,
          blockReward: 6.25,
          networkHashrate: "450 EH/s",
          profitability: 85,
          dailyRevenue: 12.45,
          monthlyRevenue: 373.5,
          yearlyRevenue: 4542,
          breakEvenDays: 180,
          roi: 15.2,
        },
        {
          coin: "Ethereum",
          symbol: "ETH",
          algorithm: "Ethash",
          price: 2650,
          difficulty: 0,
          blockReward: 0,
          networkHashrate: "0 TH/s",
          profitability: 0,
          dailyRevenue: 0,
          monthlyRevenue: 0,
          yearlyRevenue: 0,
          breakEvenDays: 0,
          roi: 0,
        },
        {
          coin: "Litecoin",
          symbol: "LTC",
          algorithm: "Scrypt",
          price: 72,
          difficulty: 26742304,
          blockReward: 12.5,
          networkHashrate: "850 TH/s",
          profitability: 65,
          dailyRevenue: 8.2,
          monthlyRevenue: 246,
          yearlyRevenue: 2993,
          breakEvenDays: 220,
          roi: 12.8,
        },
        {
          coin: "Dogecoin",
          symbol: "DOGE",
          algorithm: "Scrypt",
          price: 0.08,
          difficulty: 9654321,
          blockReward: 10000,
          networkHashrate: "650 TH/s",
          profitability: 45,
          dailyRevenue: 5.8,
          monthlyRevenue: 174,
          yearlyRevenue: 2117,
          breakEvenDays: 280,
          roi: 8.5,
        },
        {
          coin: "Monero",
          symbol: "XMR",
          algorithm: "RandomX",
          price: 155,
          difficulty: 285432109876,
          blockReward: 0.6,
          networkHashrate: "2.8 GH/s",
          profitability: 55,
          dailyRevenue: 6.9,
          monthlyRevenue: 207,
          yearlyRevenue: 2518,
          breakEvenDays: 240,
          roi: 10.2,
        },
      ]
      setMiningData(fallbackData)
    }
  }

  const fetchHardwareData = async () => {
    try {
      const mockHardware: HardwareData[] = [
        {
          id: "antminer-s19-pro",
          name: "Antminer S19 Pro",
          hashrate: 110,
          power: 3250,
          price: 2500,
          efficiency: 29.5,
          algorithm: "SHA-256",
          manufacturer: "Bitmain",
          releaseDate: "2021",
          availability: "available",
        },
        {
          id: "antminer-s19j-pro",
          name: "Antminer S19j Pro",
          hashrate: 104,
          power: 3068,
          price: 2200,
          efficiency: 29.5,
          algorithm: "SHA-256",
          manufacturer: "Bitmain",
          releaseDate: "2021",
          availability: "limited",
        },
        {
          id: "whatsminer-m30s",
          name: "WhatsMiner M30S++",
          hashrate: 112,
          power: 3472,
          price: 2800,
          efficiency: 31,
          algorithm: "SHA-256",
          manufacturer: "MicroBT",
          releaseDate: "2021",
          availability: "available",
        },
        {
          id: "antminer-l7",
          name: "Antminer L7",
          hashrate: 9500,
          power: 3425,
          price: 6000,
          efficiency: 0.36,
          algorithm: "Scrypt",
          manufacturer: "Bitmain",
          releaseDate: "2022",
          availability: "limited",
        },
        {
          id: "goldshell-kd6",
          name: "Goldshell KD6",
          hashrate: 29.5,
          power: 2630,
          price: 15000,
          efficiency: 89.2,
          algorithm: "Kadena",
          manufacturer: "Goldshell",
          releaseDate: "2022",
          availability: "sold-out",
        },
      ]
      setHardwareData(mockHardware)
      setLoading(false)

      // Trigger initial calculation after data is loaded
      setTimeout(() => {
        calculateProfitability()
      }, 200)
    } catch (error) {
      console.error("Error fetching hardware data:", error)
      setLoading(false)
    }
  }

  const handleRegionChange = (regionKey: string) => {
    setSelectedRegion(regionKey)
    if (regionKey !== "custom") {
      const rate = electricityRates.find((r) => `${r.country}-${r.region || "main"}` === regionKey)
      if (rate) {
        setElectricityCost(rate.rate.toString())
      }
    }
  }

  const calculateProfitability = () => {
    const coin = miningData.find((c) => c.symbol.toLowerCase() === selectedCoin)
    const hardware = hardwareData.find((h) => h.id === selectedHardware)

    if (!coin || !hardware) return

    const qty = Number.parseInt(quantity) || 1
    const uptimePercent = Number.parseFloat(uptime) / 100 || 0.95
    const maintenancePercent = Number.parseFloat(maintenanceCost) / 100 || 0.02
    const electricityRate = Number.parseFloat(electricityCost) || 0.12
    const poolFeePercent = Number.parseFloat(poolFee) / 100 || 0.01

    // Calculate costs
    const totalPower = hardware.power * qty
    const electricityDaily = (totalPower / 1000) * 24 * electricityRate * uptimePercent
    const coolingCost = electricityDaily * 0.3 // 30% additional for cooling
    const grossRevenue = coin.dailyRevenue * qty * uptimePercent
    const miningRewards = grossRevenue * 0.95 // 95% from block rewards
    const transactionFees = grossRevenue * 0.05 // 5% from transaction fees
    const poolFeeAmount = grossRevenue * poolFeePercent
    const maintenanceDaily = grossRevenue * maintenancePercent

    const totalCosts = electricityDaily + poolFeeAmount + maintenanceDaily + coolingCost
    const dailyProfit = grossRevenue - totalCosts
    const weeklyProfit = dailyProfit * 7
    const monthlyProfit = dailyProfit * 30
    const yearlyProfit = dailyProfit * 365

    const totalInvestment = Number.parseFloat(initialInvestment) || hardware.price * qty + hardware.price * qty * 0.1
    const breakEven = totalInvestment / Math.max(dailyProfit, 0.01)
    const roi = (yearlyProfit / totalInvestment) * 100
    const profitMargin = dailyProfit / grossRevenue
    const efficiency = grossRevenue / totalCosts

    // Scenario calculations
    const bearishPrice = coin.price * 0.7
    const bullishPrice = coin.price * 1.5
    const bearishRevenue = coin.dailyRevenue * 0.7 * qty * uptimePercent
    const bullishRevenue = coin.dailyRevenue * 1.5 * qty * uptimePercent
    const bearishProfit = bearishRevenue - totalCosts
    const bullishProfit = bullishRevenue - totalCosts

    setCalculationResults({
      hardware,
      coin,
      electricityDaily,
      coolingCost,
      poolFeeAmount,
      maintenanceDaily,
      grossRevenue,
      miningRewards,
      transactionFees,
      totalCosts,
      dailyProfit,
      weeklyProfit,
      monthlyProfit,
      yearlyProfit,
      breakEven,
      roi,
      profitMargin,
      efficiency,
      totalInvestment,
      bearishProfit,
      bullishProfit,
      bearishPrice,
      bullishPrice,
    })
  }

  useEffect(() => {
    if (miningData.length > 0 && hardwareData.length > 0) {
      // Add a small delay to ensure all state is updated
      setTimeout(() => {
        calculateProfitability()
      }, 100)
    }
  }, [
    selectedCoin,
    selectedHardware,
    electricityCost,
    poolFee,
    miningData,
    hardwareData,
    quantity,
    uptime,
    maintenanceCost,
    initialInvestment,
    priceScenario,
    selectedRegion,
  ])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(amount)
  }

  const formatHashrate = (hashrate: number, algorithm: string) => {
    if (algorithm === "SHA-256") {
      return `${hashrate} TH/s`
    } else if (algorithm === "Scrypt") {
      return `${hashrate} MH/s`
    } else {
      return `${hashrate} H/s`
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-100">Loading mining data...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <FluidContainer className="py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-blue-100 rounded-full mr-4">
              <Pickaxe className="h-8 w-8 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold text-white">Crypto Mining Center</h1>
          </div>
          <p className="text-xl text-gray-100 max-w-3xl mx-auto">
            Real-time mining profitability analysis, hardware comparison, and comprehensive mining insights
          </p>
        </div>

        {lastUpdated && (
          <div className="text-center mb-4">
            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-green-100 text-green-800">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              Live data • Last updated: {new Date(lastUpdated).toLocaleTimeString()}
            </div>
          </div>
        )}

        <Tabs defaultValue="profitability" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profitability" className="flex items-center">
              <Calculator className="h-4 w-4 mr-2" />
              Profitability
            </TabsTrigger>
            <TabsTrigger value="coins" className="flex items-center">
              <Coins className="h-4 w-4 mr-2" />
              Mineable Coins
            </TabsTrigger>
            <TabsTrigger value="hardware" className="flex items-center">
              <Cpu className="h-4 w-4 mr-2" />
              Hardware
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center">
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Enhanced Profitability Calculator */}
          <TabsContent value="profitability" className="space-y-6">
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
              {/* Enhanced Calculator Inputs */}
              <Card className="bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/20 dark:border-white/10">
                <CardHeader>
                  <CardTitle className="flex items-center text-white">
                    <Settings className="h-5 w-5 mr-2" />
                    Advanced Mining Configuration
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Configure your complete mining setup parameters
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="coin" className="text-white">
                      Cryptocurrency
                    </Label>
                    <Select value={selectedCoin} onValueChange={setSelectedCoin}>
                      <SelectTrigger className="bg-white/5">
                        <SelectValue placeholder="Select coin" className="text-white" />
                      </SelectTrigger>
                      <SelectContent className="bg-white/10 backdrop-blur-md border-white/20">
                        {miningData.map((coin) => (
                          <SelectItem
                            key={coin.symbol.toLowerCase()}
                            value={coin.symbol.toLowerCase()}
                            className="text-white"
                          >
                            <div className="flex items-center">
                              <div className="w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-2"></div>
                              {coin.coin} ({coin.symbol})
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="hardware" className="text-white">
                      Mining Hardware
                    </Label>
                    <Select value={selectedHardware} onValueChange={setSelectedHardware}>
                      <SelectTrigger className="bg-white/5">
                        <SelectValue placeholder="Select hardware" className="text-white" />
                      </SelectTrigger>
                      <SelectContent className="bg-white/10 backdrop-blur-md border-white/20">
                        {hardwareData.map((hw) => (
                          <SelectItem key={hw.id} value={hw.id} className="text-white">
                            <div className="flex flex-col">
                              <span>{hw.name}</span>
                              <span className="text-xs text-gray-300">
                                {formatHashrate(hw.hashrate, hw.algorithm)} • {hw.power}W • {formatCurrency(hw.price)}
                              </span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="quantity" className="text-white">
                        Quantity
                      </Label>
                      <Input
                        id="quantity"
                        type="number"
                        min="1"
                        max="1000"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder="1"
                        className="bg-white/5 text-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor="uptime" className="text-white">
                        Uptime (%)
                      </Label>
                      <Input
                        id="uptime"
                        type="number"
                        min="0"
                        max="100"
                        value={uptime}
                        onChange={(e) => setUptime(e.target.value)}
                        placeholder="95"
                        className="bg-white/5 text-white"
                      />
                    </div>
                  </div>

                  {/* Electricity Cost by Region */}
                  <div>
                    <Label htmlFor="region" className="flex items-center text-white">
                      <Globe className="h-4 w-4 mr-1" />
                      Electricity Region
                    </Label>
                    <Select value={selectedRegion} onValueChange={handleRegionChange}>
                      <SelectTrigger className="bg-white/5">
                        <SelectValue placeholder="Select region" className="text-white" />
                      </SelectTrigger>
                      <SelectContent className="max-h-60 bg-white/10 backdrop-blur-md border-white/20">
                        <SelectItem value="custom" className="text-white">
                          <div className="flex items-center">
                            <span className="mr-2">⚙️</span>
                            Custom Rate
                          </div>
                        </SelectItem>
                        {electricityRates
                          .sort((a, b) => a.rate - b.rate)
                          .map((rate) => (
                            <SelectItem
                              key={`${rate.country}-${rate.region || "main"}`}
                              value={`${rate.country}-${rate.region || "main"}`}
                              className="text-white"
                            >
                              <div className="flex items-center justify-between w-full">
                                <div className="flex items-center">
                                  <span className="mr-2">{rate.flag}</span>
                                  <span>
                                    {rate.country}
                                    {rate.region && ` (${rate.region})`}
                                  </span>
                                </div>
                                <span className="ml-2 text-sm font-semibold text-green-600">
                                  ${rate.rate.toFixed(3)}/kWh
                                </span>
                              </div>
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="electricity" className="text-white">
                      Electricity Cost ($/kWh)
                    </Label>
                    <Input
                      id="electricity"
                      type="number"
                      step="0.001"
                      value={electricityCost}
                      onChange={(e) => setElectricityCost(e.target.value)}
                      placeholder="0.12"
                      disabled={selectedRegion !== "custom"}
                      className="bg-white/5 text-white"
                    />
                    <div className="text-xs text-gray-300 mt-1">
                      {selectedRegion !== "custom" ? "Rate set by selected region" : "Global average: $0.15/kWh"}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="pool-fee" className="text-white">
                        Pool Fee (%)
                      </Label>
                      <Input
                        id="pool-fee"
                        type="number"
                        step="0.1"
                        min="0"
                        max="10"
                        value={poolFee}
                        onChange={(e) => setPoolFee(e.target.value)}
                        placeholder="1"
                        className="bg-white/5 text-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor="maintenance" className="text-white">
                        Maintenance (%)
                      </Label>
                      <Input
                        id="maintenance"
                        type="number"
                        step="0.1"
                        min="0"
                        max="20"
                        value={maintenanceCost}
                        onChange={(e) => setMaintenanceCost(e.target.value)}
                        placeholder="2"
                        className="bg-white/5 text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="initial-investment" className="text-white">
                      Initial Investment ($)
                    </Label>
                    <Input
                      id="initial-investment"
                      type="number"
                      min="0"
                      value={initialInvestment}
                      onChange={(e) => setInitialInvestment(e.target.value)}
                      placeholder="Auto-calculated"
                      className="bg-white/5 text-white"
                    />
                    <div className="text-xs text-gray-300 mt-1">Includes hardware + 10% setup costs</div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-white">Price Scenario Analysis</Label>
                    <div className="grid grid-cols-3 gap-1">
                      <Button
                        variant={priceScenario === "bearish" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setPriceScenario("bearish")}
                        className="text-xs"
                      >
                        🐻 Bearish
                      </Button>
                      <Button
                        variant={priceScenario === "current" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setPriceScenario("current")}
                        className="text-xs"
                      >
                        📊 Current
                      </Button>
                      <Button
                        variant={priceScenario === "bullish" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setPriceScenario("bullish")}
                        className="text-xs"
                      >
                        🚀 Bullish
                      </Button>
                    </div>
                  </div>

                  <Button onClick={calculateProfitability} className="w-full" size="lg">
                    <Calculator className="h-4 w-4 mr-2" />
                    Calculate Advanced Profitability
                  </Button>
                </CardContent>
              </Card>

              {/* Enhanced Results */}
              <div className="xl:col-span-3 space-y-6">
                {calculationResults && (
                  <>
                    {/* Enhanced Quick Stats Overview */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <Card className="bg-green-100 dark:bg-green-900/30 border-green-200 dark:border-green-700 p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-2xl font-bold text-green-700">
                              {formatCurrency(calculationResults.dailyProfit)}
                            </div>
                            <div className="text-sm text-green-600">Daily Net Profit</div>
                          </div>
                          <DollarSign className="h-8 w-8 text-green-600" />
                        </div>
                        <div className="mt-2 text-xs text-green-600">
                          Per {quantity} unit{Number.parseInt(quantity) > 1 ? "s" : ""} • {uptime}% uptime
                        </div>
                      </Card>

                      <Card className="bg-blue-100 dark:bg-blue-900/30 border-blue-200 dark:border-blue-700 p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-2xl font-bold text-blue-700">{calculationResults.roi.toFixed(1)}%</div>
                            <div className="text-sm text-blue-600">Annual ROI</div>
                          </div>
                          <TrendingUp className="h-8 w-8 text-blue-600" />
                        </div>
                        <div className="mt-2 text-xs text-blue-600">
                          {calculationResults.roi > 20
                            ? "🔥 Excellent"
                            : calculationResults.roi > 10
                              ? "✅ Good"
                              : calculationResults.roi > 0
                                ? "⚠️ Poor"
                                : "❌ Loss"}
                        </div>
                      </Card>

                      <Card className="bg-orange-100 dark:bg-orange-900/30 border-orange-200 dark:border-orange-700 p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-2xl font-bold text-orange-700">
                              {Math.round(calculationResults.breakEven)}
                            </div>
                            <div className="text-sm text-orange-600">Break Even (Days)</div>
                          </div>
                          <Clock className="h-8 w-8 text-orange-600" />
                        </div>
                        <div className="mt-2 text-xs text-orange-600">
                          {calculationResults.breakEven < 365
                            ? `⚡ ${(calculationResults.breakEven / 30).toFixed(1)} months`
                            : "⏳ Over 1 year"}
                        </div>
                      </Card>

                      <Card className="bg-purple-100 dark:bg-purple-900/30 border-purple-200 dark:border-purple-700 p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-2xl font-bold text-purple-700">
                              {(calculationResults.efficiency * 100).toFixed(1)}%
                            </div>
                            <div className="text-sm text-purple-600">Efficiency Ratio</div>
                          </div>
                          <Activity className="h-8 w-8 text-purple-600" />
                        </div>
                        <div className="mt-2 text-xs text-purple-600">Revenue vs Total Costs</div>
                      </Card>
                    </div>

                    {/* Detailed Revenue & Cost Analysis */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <Card className="bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/20 dark:border-white/10">
                        <CardHeader>
                          <CardTitle className="flex items-center text-white">
                            <BarChart3 className="h-5 w-5 mr-2" />
                            Complete Revenue & Cost Analysis
                          </CardTitle>
                          <CardDescription className="text-gray-300">
                            Detailed breakdown of all mining economics
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-3">
                            {/* Revenue Section */}
                            <div className="bg-green-100 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-700 flex justify-between items-center p-4">
                              <div className="flex items-center">
                                <div className="w-4 h-4 bg-green-500 rounded-full mr-3"></div>
                                <span className="font-semibold text-green-800 dark:text-green-200">
                                  Gross Daily Revenue
                                </span>
                              </div>
                              <span className="font-bold text-green-700 text-lg">
                                +{formatCurrency(calculationResults.grossRevenue)}
                              </span>
                            </div>

                            <div className="space-y-2 ml-7 text-sm">
                              <div className="flex justify-between p-2 bg-green-25 rounded">
                                <span className="text-gray-200">💎 Mining Rewards (95%)</span>
                                <span className="font-medium">+{formatCurrency(calculationResults.miningRewards)}</span>
                              </div>
                              <div className="flex justify-between p-2 bg-green-25 rounded">
                                <span className="text-gray-200">💰 Transaction Fees (5%)</span>
                                <span className="font-medium">
                                  +{formatCurrency(calculationResults.transactionFees)}
                                </span>
                              </div>
                            </div>

                            <hr className="border-gray-300" />

                            {/* Costs Section */}
                            <div className="bg-red-100 dark:bg-red-900/30 rounded-lg border border-red-200 dark:border-red-700 flex justify-between items-center p-4">
                              <div className="flex items-center">
                                <div className="w-4 h-4 bg-red-500 rounded-full mr-3"></div>
                                <span className="font-semibold text-red-800 dark:text-red-200">Total Daily Costs</span>
                              </div>
                              <span className="font-bold text-red-700 text-lg">
                                -{formatCurrency(calculationResults.totalCosts)}
                              </span>
                            </div>

                            <div className="space-y-2 ml-7 text-sm">
                              <div className="flex justify-between p-2 bg-red-25 rounded">
                                <span className="text-gray-200">
                                  ⚡ Electricity ({Number.parseFloat(electricityCost).toFixed(3)} $/kWh)
                                </span>
                                <span className="font-medium">
                                  -{formatCurrency(calculationResults.electricityDaily)}
                                </span>
                              </div>
                              <div className="flex justify-between p-2 bg-red-25 rounded">
                                <span className="text-gray-200">🏊 Pool Fees ({poolFee}%)</span>
                                <span className="font-medium">-{formatCurrency(calculationResults.poolFeeAmount)}</span>
                              </div>
                              <div className="flex justify-between p-2 bg-red-25 rounded">
                                <span className="text-gray-200">🔧 Maintenance ({maintenanceCost}%)</span>
                                <span className="font-medium">
                                  -{formatCurrency(calculationResults.maintenanceDaily)}
                                </span>
                              </div>
                              <div className="flex justify-between p-2 bg-red-25 rounded">
                                <span className="text-gray-200">❄️ Cooling (30% of electricity)</span>
                                <span className="font-medium">-{formatCurrency(calculationResults.coolingCost)}</span>
                              </div>
                            </div>

                            <hr className="border-gray-300" />

                            {/* Net Profit */}
                            <div className="bg-blue-100 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-700 flex justify-between items-center p-4">
                              <div className="flex items-center">
                                <div className="w-4 h-4 bg-blue-500 rounded-full mr-3"></div>
                                <span className="font-semibold text-blue-800 dark:text-blue-200">Net Daily Profit</span>
                              </div>
                              <span
                                className={`font-bold text-lg ${
                                  calculationResults.dailyProfit > 0 ? "text-blue-700" : "text-red-700"
                                }`}
                              >
                                {calculationResults.dailyProfit > 0 ? "+" : ""}
                                {formatCurrency(calculationResults.dailyProfit)}
                              </span>
                            </div>
                          </div>

                          {/* Enhanced Profit Margin Indicator */}
                          <div className="mt-6 p-4 bg-white/5 rounded-lg">
                            <div className="flex justify-between text-sm mb-3">
                              <span className="font-medium text-white">Profit Margin Analysis</span>
                              <span className="font-bold text-white">
                                {(calculationResults.profitMargin * 100).toFixed(1)}%
                              </span>
                            </div>
                            <Progress
                              value={Math.max(0, Math.min(100, calculationResults.profitMargin * 100))}
                              className="h-3"
                            />
                            <div className="text-xs text-gray-300 mt-2 flex justify-between">
                              <span>
                                {calculationResults.profitMargin > 0.3
                                  ? "🔥 Excellent margin"
                                  : calculationResults.profitMargin > 0.15
                                    ? "✅ Good margin"
                                    : calculationResults.profitMargin > 0
                                      ? "⚠️ Thin margin"
                                      : "❌ Operating at loss"}
                              </span>
                              <span>Target: 20%+</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Enhanced Time-based Projections */}
                      <Card className="bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/20 dark:border-white/10">
                        <CardHeader>
                          <CardTitle className="flex items-center text-white">
                            <Clock className="h-5 w-5 mr-2" />
                            Comprehensive Profitability Timeline
                          </CardTitle>
                          <CardDescription className="text-gray-300">
                            Projected earnings and investment recovery analysis
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-6">
                            {/* Time-based Earnings Grid */}
                            <div className="grid grid-cols-2 gap-4">
                              <div className="text-center p-4 bg-white/5 rounded-lg border">
                                <div className="text-xl font-bold text-white">
                                  {formatCurrency(calculationResults.dailyProfit)}
                                </div>
                                <div className="text-sm text-gray-100">📅 Daily</div>
                                <div className="text-xs text-gray-300 mt-1">24 hours</div>
                              </div>
                              <div className="text-center p-4 bg-blue-100 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-700">
                                <div className="text-xl font-bold text-blue-700">
                                  {formatCurrency(calculationResults.weeklyProfit)}
                                </div>
                                <div className="text-sm text-blue-600">📊 Weekly</div>
                                <div className="text-xs text-blue-500 mt-1">7 days</div>
                              </div>
                              <div className="text-center p-4 bg-green-100 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-700">
                                <div className="text-xl font-bold text-green-700">
                                  {formatCurrency(calculationResults.monthlyProfit)}
                                </div>
                                <div className="text-sm text-green-600">💰 Monthly</div>
                                <div className="text-xs text-green-500 mt-1">30 days</div>
                              </div>
                              <div className="text-center p-4 bg-purple-100 dark:bg-purple-900/30 rounded-lg border border-purple-200 dark:border-purple-700">
                                <div className="text-xl font-bold text-purple-700">
                                  {formatCurrency(calculationResults.yearlyProfit)}
                                </div>
                                <div className="text-sm text-purple-600">🎯 Yearly</div>
                                <div className="text-xs text-purple-500 mt-1">365 days</div>
                              </div>
                            </div>

                            {/* Enhanced Break-even Analysis */}
                            <div className="bg-orange-100 dark:bg-orange-900/30 rounded-lg border border-orange-200 dark:border-orange-700 p-4">
                              <h4 className="font-semibold text-orange-800 dark:text-orange-200 mb-3 flex items-center">
                                <Clock className="h-4 w-4 mr-2" />
                                Investment Recovery Analysis
                              </h4>
                              <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-200">💵 Total Initial Investment:</span>
                                  <span className="font-semibold text-orange-800 dark:text-orange-200">
                                    {formatCurrency(calculationResults.totalInvestment)}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-200">📈 Daily Net Profit:</span>
                                  <span className="font-semibold text-orange-800 dark:text-orange-200">
                                    {formatCurrency(calculationResults.dailyProfit)}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-200">⏰ Break-even Timeline:</span>
                                  <span className="font-semibold text-orange-800 dark:text-orange-200">
                                    {Math.round(calculationResults.breakEven)} days (
                                    {(calculationResults.breakEven / 30).toFixed(1)} months)
                                  </span>
                                </div>
                                <div className="mt-4">
                                  <div className="flex justify-between text-xs mb-2">
                                    <span>Recovery Progress</span>
                                    <span>
                                      {calculationResults.breakEven < 365
                                        ? `${((365 / calculationResults.breakEven) * 100).toFixed(0)}% within 1 year`
                                        : "Beyond 1 year"}
                                    </span>
                                  </div>
                                  <Progress
                                    value={Math.min(100, (365 / calculationResults.breakEven) * 100)}
                                    className="h-3"
                                  />
                                  <div className="text-xs text-gray-300 mt-2">
                                    {calculationResults.breakEven < 180
                                      ? "🚀 Fast recovery"
                                      : calculationResults.breakEven < 365
                                        ? "✅ Good recovery"
                                        : calculationResults.breakEven < 730
                                          ? "⚠️ Slow recovery"
                                          : "❌ Very slow recovery"}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Enhanced Scenario Analysis */}
                    <Card className="bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/20 dark:border-white/10">
                      <CardHeader>
                        <CardTitle className="flex items-center text-white">
                          <TrendingUp className="h-5 w-5 mr-2" />
                          Advanced Market Scenario Analysis
                        </CardTitle>
                        <CardDescription className="text-gray-300">
                          Profitability analysis under different market conditions and price movements
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {/* Bearish Scenario */}
                          <div className="p-5 border-2 border-red-200 dark:border-red-700 rounded-xl bg-red-50 dark:bg-red-900/20">
                            <div className="flex items-center mb-4">
                              <TrendingDown className="h-6 w-6 text-red-600 mr-3" />
                              <div>
                                <h4 className="font-bold text-red-800 dark:text-red-200">🐻 Bearish Scenario</h4>
                                <p className="text-xs text-red-600">30% price decline</p>
                              </div>
                            </div>
                            <div className="space-y-3 text-sm">
                              <div className="flex justify-between p-2 bg-white/50 rounded">
                                <span className="text-gray-200">Price:</span>
                                <span className="font-semibold text-red-700">
                                  {formatCurrency(calculationResults.bearishPrice)}
                                </span>
                              </div>
                              <div className="flex justify-between p-2 bg-white/50 rounded">
                                <span className="text-gray-200">Daily Profit:</span>
                                <span
                                  className={`font-bold ${
                                    calculationResults.bearishProfit > 0 ? "text-green-600" : "text-red-600"
                                  }`}
                                >
                                  {formatCurrency(calculationResults.bearishProfit)}
                                </span>
                              </div>
                              <div className="flex justify-between p-2 bg-white/50 rounded">
                                <span className="text-gray-200">Monthly:</span>
                                <span className="font-semibold">
                                  {formatCurrency(calculationResults.bearishProfit * 30)}
                                </span>
                              </div>
                              <div className="flex justify-between p-2 bg-white/50 rounded">
                                <span className="text-gray-200">Break-even:</span>
                                <span className="font-semibold">
                                  {calculationResults.bearishProfit > 0
                                    ? `${Math.round(
                                        calculationResults.totalInvestment / calculationResults.bearishProfit,
                                      )} days`
                                    : "❌ Never"}
                                </span>
                              </div>
                              <div className="mt-3 p-2 bg-red-100 rounded text-center">
                                <span className="text-xs font-medium text-red-800 dark:text-red-200">
                                  {calculationResults.bearishProfit > 0 ? "Still Profitable" : "Operating at Loss"}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Current Scenario */}
                          <div className="p-5 border-2 border-blue-200 dark:border-blue-700 rounded-xl bg-blue-50 dark:bg-blue-900/20">
                            <div className="flex items-center mb-4">
                              <Activity className="h-6 w-6 text-blue-600 mr-3" />
                              <div>
                                <h4 className="font-bold text-blue-800 dark:text-blue-200">📊 Current Market</h4>
                                <p className="text-xs text-blue-600">Present price levels</p>
                              </div>
                            </div>
                            <div className="space-y-3 text-sm">
                              <div className="flex justify-between p-2 bg-white/50 rounded">
                                <span className="text-gray-200">Price:</span>
                                <span className="font-semibold text-blue-700">
                                  {formatCurrency(calculationResults.coin.price)}
                                </span>
                              </div>
                              <div className="flex justify-between p-2 bg-white/50 rounded">
                                <span className="text-gray-200">Daily Profit:</span>
                                <span
                                  className={`font-bold ${
                                    calculationResults.dailyProfit > 0 ? "text-green-600" : "text-red-600"
                                  }`}
                                >
                                  {formatCurrency(calculationResults.dailyProfit)}
                                </span>
                              </div>
                              <div className="flex justify-between p-2 bg-white/50 rounded">
                                <span className="text-gray-200">Monthly:</span>
                                <span className="font-semibold">
                                  {formatCurrency(calculationResults.monthlyProfit)}
                                </span>
                              </div>
                              <div className="flex justify-between p-2 bg-white/50 rounded">
                                <span className="text-gray-200">Break-even:</span>
                                <span className="font-semibold">{Math.round(calculationResults.breakEven)} days</span>
                              </div>
                              <div className="mt-3 p-2 bg-blue-100 rounded text-center">
                                <span className="text-xs font-medium text-blue-800 dark:text-blue-200">
                                  Baseline Scenario
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Bullish Scenario */}
                          <div className="p-5 border-2 border-green-200 dark:border-green-700 rounded-xl bg-green-50 dark:bg-green-900/20">
                            <div className="flex items-center mb-4">
                              <TrendingUp className="h-6 w-6 text-green-600 mr-3" />
                              <div>
                                <h4 className="font-bold text-green-800 dark:text-green-200">🚀 Bullish Scenario</h4>
                                <p className="text-xs text-green-600">50% price increase</p>
                              </div>
                            </div>
                            <div className="space-y-3 text-sm">
                              <div className="flex justify-between p-2 bg-white/50 rounded">
                                <span className="text-gray-200">Price:</span>
                                <span className="font-semibold text-green-700">
                                  {formatCurrency(calculationResults.bullishPrice)}
                                </span>
                              </div>
                              <div className="flex justify-between p-2 bg-white/50 rounded">
                                <span className="text-gray-200">Daily Profit:</span>
                                <span className="font-bold text-green-600">
                                  {formatCurrency(calculationResults.bullishProfit)}
                                </span>
                              </div>
                              <div className="flex justify-between p-2 bg-white/50 rounded">
                                <span className="text-gray-200">Monthly:</span>
                                <span className="font-semibold">
                                  {formatCurrency(calculationResults.bullishProfit * 30)}
                                </span>
                              </div>
                              <div className="flex justify-between p-2 bg-white/50 rounded">
                                <span className="text-gray-200">Break-even:</span>
                                <span className="font-semibold">
                                  {Math.round(calculationResults.totalInvestment / calculationResults.bullishProfit)}{" "}
                                  days
                                </span>
                              </div>
                              <div className="mt-3 p-2 bg-green-100 rounded text-center">
                                <span className="text-xs font-medium text-green-800 dark:text-green-200">
                                  High Profitability
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Enhanced Risk Assessment */}
                    <Card className="bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/20 dark:border-white/10">
                      <CardHeader>
                        <CardTitle className="flex items-center text-white">
                          <AlertTriangle className="h-5 w-5 mr-2" />
                          Comprehensive Risk Assessment & Mitigation
                        </CardTitle>
                        <CardDescription className="text-gray-300">
                          Critical factors that could impact profitability and strategies to manage them
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div>
                            <h4 className="font-bold text-red-600 mb-4 flex items-center">
                              <AlertTriangle className="h-5 w-5 mr-2" />
                              ⚠️ Critical Risk Factors
                            </h4>
                            <div className="space-y-4">
                              <div className="flex items-start p-4 bg-red-100 dark:bg-red-900/30 rounded-lg border border-red-200 dark:border-red-700">
                                <AlertTriangle className="h-5 w-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                                <div>
                                  <div className="font-semibold text-red-800 dark:text-red-200">
                                    Extreme Price Volatility
                                  </div>
                                  <div className="text-sm text-red-700 mt-1">
                                    Crypto prices can drop 50-80% in bear markets, severely impacting profitability
                                  </div>
                                  <div className="text-xs text-red-600 mt-2 font-medium">
                                    Impact: High • Probability: Medium
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-start p-4 bg-orange-100 dark:bg-orange-900/30 rounded-lg border border-orange-200 dark:border-orange-700">
                                <AlertTriangle className="h-5 w-5 text-orange-600 mr-3 mt-0.5 flex-shrink-0" />
                                <div>
                                  <div className="font-semibold text-orange-800 dark:text-orange-200">
                                    Network Difficulty Increases
                                  </div>
                                  <div className="text-sm text-orange-700 mt-1">
                                    Rising difficulty reduces mining rewards as more miners join the network
                                  </div>
                                  <div className="text-xs text-orange-600 mt-2 font-medium">
                                    Impact: Medium • Probability: High
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-start p-4 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg border border-yellow-200 dark:border-yellow-700">
                                <AlertTriangle className="h-5 w-5 text-yellow-600 mr-3 mt-0.5 flex-shrink-0" />
                                <div>
                                  <div className="font-semibold text-yellow-800 dark:text-yellow-200">
                                    Hardware Obsolescence
                                  </div>
                                  <div className="text-sm text-yellow-700 mt-1">
                                    Newer, more efficient miners can make current hardware unprofitable
                                  </div>
                                  <div className="text-xs text-yellow-600 mt-2 font-medium">
                                    Impact: High • Probability: Medium
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-start p-4 bg-purple-100 dark:bg-purple-900/30 rounded-lg border border-purple-200 dark:border-purple-700">
                                <AlertTriangle className="h-5 w-5 text-purple-600 mr-3 mt-0.5 flex-shrink-0" />
                                <div>
                                  <div className="font-semibold text-purple-800 dark:text-purple-200">
                                    Regulatory Changes
                                  </div>
                                  <div className="text-sm text-purple-700 mt-1">
                                    Government regulations could ban or restrict mining operations
                                  </div>
                                  <div className="text-xs text-purple-600 mt-2 font-medium">
                                    Impact: Very High • Probability: Low
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div>
                            <h4 className="font-bold text-green-600 mb-4 flex items-center">
                              <CheckCircle className="h-5 w-5 mr-2" />✅ Proven Mitigation Strategies
                            </h4>
                            <div className="space-y-4">
                              <div className="flex items-start p-4 bg-green-100 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-700">
                                <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                                <div>
                                  <div className="font-semibold text-green-800 dark:text-green-200">
                                    Diversified Mining Portfolio
                                  </div>
                                  <div className="text-sm text-green-700 mt-1">
                                    Mine multiple cryptocurrencies to spread risk across different algorithms
                                  </div>
                                  <div className="text-xs text-green-600 mt-2 font-medium">
                                    Effectiveness: High • Implementation: Medium
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-start p-4 bg-blue-100 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-700">
                                <CheckCircle className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                                <div>
                                  <div className="font-semibold text-blue-800 dark:text-blue-200">
                                    Secure Low-Cost Electricity
                                  </div>
                                  <div className="text-sm text-blue-700 mt-1">
                                    Lock in long-term contracts or use renewable energy sources
                                  </div>
                                  <div className="text-xs text-blue-600 mt-2 font-medium">
                                    Effectiveness: Very High • Implementation: Hard
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-start p-4 bg-purple-100 dark:bg-purple-900/30 rounded-lg border border-purple-200 dark:border-purple-700">
                                <CheckCircle className="h-5 w-5 text-purple-600 mr-3 mt-0.5 flex-shrink-0" />
                                <div>
                                  <div className="font-semibold text-purple-800 dark:text-purple-200">
                                    Regular Profit Taking
                                  </div>
                                  <div className="text-sm text-purple-700 mt-1">
                                    Convert mined coins to stable assets regularly to lock in profits
                                  </div>
                                  <div className="text-xs text-purple-600 mt-2 font-medium">
                                    Effectiveness: High • Implementation: Easy
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-start p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                                <CheckCircle className="h-5 w-5 text-indigo-600 mr-3 mt-0.5 flex-shrink-0" />
                                <div>
                                  <div className="font-semibold text-indigo-800">Professional Monitoring</div>
                                  <div className="text-sm text-indigo-700 mt-1">
                                    Use monitoring tools to track performance and optimize operations
                                  </div>
                                  <div className="text-xs text-indigo-600 mt-2 font-medium">
                                    Effectiveness: Medium • Implementation: Easy
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Enhanced Hardware Performance Analysis */}
                    <Card className="bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/20 dark:border-white/10">
                      <CardHeader>
                        <CardTitle className="flex items-center text-white">
                          <Cpu className="h-5 w-5 mr-2" />
                          Advanced Hardware Performance Analysis
                        </CardTitle>
                        <CardDescription className="text-gray-300">
                          Detailed technical analysis of your selected mining hardware configuration
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          {/* Hardware Overview Stats */}
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            <div className="text-center p-4 bg-blue-100 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-700">
                              <Activity className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                              <div className="text-xl font-bold text-blue-700">
                                {formatHashrate(
                                  calculationResults.hardware.hashrate * Number.parseInt(quantity),
                                  calculationResults.hardware.algorithm,
                                )}
                              </div>
                              <div className="text-sm text-blue-600">Total Hashrate</div>
                              <div className="text-xs text-blue-500 mt-1">
                                {calculationResults.hardware.hashrate} TH/s × {quantity}
                              </div>
                            </div>
                            <div className="text-center p-4 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg border border-yellow-200 dark:border-yellow-700">
                              <Zap className="h-8 w-8 text-yellow-600 mx-auto mb-3" />
                              <div className="text-xl font-bold text-yellow-700">
                                {(calculationResults.hardware.power * Number.parseInt(quantity)).toLocaleString()}W
                              </div>
                              <div className="text-sm text-yellow-600">Total Power Draw</div>
                              <div className="text-xs text-yellow-500 mt-1">
                                {calculationResults.hardware.power}W × {quantity}
                              </div>
                            </div>
                            <div className="text-center p-4 bg-green-100 dark:bg-green-900/30 rounded-lg border border-green-200 dark:border-green-700">
                              <Thermometer className="h-8 w-8 text-green-600 mx-auto mb-3" />
                              <div className="text-xl font-bold text-green-700">
                                {calculationResults.hardware.efficiency} J/TH
                              </div>
                              <div className="text-sm text-green-600">Power Efficiency</div>
                              <div className="text-xs text-green-500 mt-1">
                                {calculationResults.hardware.efficiency < 30
                                  ? "🔥 Excellent"
                                  : calculationResults.hardware.efficiency < 35
                                    ? "✅ Good"
                                    : "⚠️ Average"}
                              </div>
                            </div>
                            <div className="text-center p-4 bg-purple-100 dark:bg-purple-900/30 rounded-lg border border-purple-200 dark:border-purple-700">
                              <DollarSign className="h-8 w-8 text-purple-600 mx-auto mb-3" />
                              <div className="text-xl font-bold text-purple-700">
                                {formatCurrency(calculationResults.hardware.price * Number.parseInt(quantity))}
                              </div>
                              <div className="text-sm text-purple-600">Hardware Investment</div>
                              <div className="text-xs text-purple-500 mt-1">
                                {formatCurrency(calculationResults.hardware.price)} × {quantity}
                              </div>
                            </div>
                          </div>

                          {/* Advanced Performance Metrics */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-4 bg-white/5 rounded-lg">
                              <h4 className="font-semibold mb-4 flex items-center text-white">
                                <BarChart3 className="h-4 w-4 mr-2" />
                                Performance Efficiency Metrics
                              </h4>
                              <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-200">Hash Rate per Dollar Invested:</span>
                                  <span className="font-semibold">
                                    {(calculationResults.hardware.hashrate / calculationResults.hardware.price).toFixed(
                                      3,
                                    )}{" "}
                                    TH/s/$
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-200">Daily Revenue per TH/s:</span>
                                  <span className="font-semibold">
                                    {formatCurrency(
                                      calculationResults.coin.dailyRevenue / calculationResults.hardware.hashrate,
                                    )}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-200">Power Efficiency Ranking:</span>
                                  <span className="font-semibold">
                                    {calculationResults.hardware.efficiency < 30
                                      ? "🥇 Top Tier"
                                      : calculationResults.hardware.efficiency < 35
                                        ? "🥈 High Performance"
                                        : "🥉 Standard"}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-200">Revenue to Power Ratio:</span>
                                  <span className="font-semibold">
                                    {(
                                      (calculationResults.coin.dailyRevenue * Number.parseInt(quantity)) /
                                      (calculationResults.hardware.power * Number.parseInt(quantity))
                                    ).toFixed(4)}{" "}
                                    $/W
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="p-4 bg-white/5 rounded-lg">
                              <h4 className="font-semibold mb-4 flex items-center text-white">
                                <Settings className="h-4 w-4 mr-2" />
                                Operational Impact Analysis
                              </h4>
                              <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-200">Downtime Cost (per 1% uptime loss):</span>
                                  <span className="font-semibold text-red-600">
                                    -{formatCurrency(calculationResults.dailyProfit * 0.01)} /day
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-200">Heat Generation (BTU/hr):</span>
                                  <span className="font-semibold">
                                    {(calculationResults.hardware.power * Number.parseInt(quantity) * 3.412).toFixed(0)}{" "}
                                    BTU/hr
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-200">Cooling Power Required:</span>
                                  <span className="font-semibold">
                                    {(calculationResults.hardware.power * Number.parseInt(quantity) * 0.3).toFixed(0)}W
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-200">Monthly Electricity Bill:</span>
                                  <span className="font-semibold text-orange-600">
                                    {formatCurrency(
                                      (calculationResults.electricityDaily + calculationResults.coolingCost) * 30,
                                    )}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Hardware Comparison */}
                          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                            <h4 className="font-semibold text-blue-800 mb-3">📊 Hardware Performance Summary</h4>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                              <div className="text-center">
                                <div className="text-lg font-bold text-blue-700">
                                  {calculationResults.hardware.efficiency < 30
                                    ? "A+"
                                    : calculationResults.hardware.efficiency < 35
                                      ? "A"
                                      : "B"}
                                </div>
                                <div className="text-blue-600">Efficiency Grade</div>
                              </div>
                              <div className="text-center">
                                <div className="text-lg font-bold text-blue-700">
                                  {calculationResults.roi > 20
                                    ? "Excellent"
                                    : calculationResults.roi > 10
                                      ? "Good"
                                      : "Poor"}
                                </div>
                                <div className="text-blue-600">ROI Rating</div>
                              </div>
                              <div className="text-center">
                                <div className="text-lg font-bold text-blue-700">
                                  {calculationResults.breakEven < 180
                                    ? "Fast"
                                    : calculationResults.breakEven < 365
                                      ? "Medium"
                                      : "Slow"}
                                </div>
                                <div className="text-blue-600">Recovery Speed</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Mineable Coins */}
          <TabsContent value="coins" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {miningData.map((coin) => (
                <Card
                  key={coin.symbol}
                  className="hover:shadow-lg transition-shadow bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/20 dark:border-white/10"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center text-white">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mr-3">
                          <span className="text-white text-sm font-bold">{coin.symbol[0]}</span>
                        </div>
                        {coin.coin}
                      </CardTitle>
                      <Badge
                        variant={
                          coin.profitability > 70 ? "default" : coin.profitability > 40 ? "secondary" : "destructive"
                        }
                      >
                        {coin.profitability}% Profitable
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-300">Algorithm: {coin.algorithm}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-300">Price</span>
                        <div className="font-semibold text-white">{formatCurrency(coin.price)}</div>
                      </div>
                      <div>
                        <span className="text-gray-300">Block Reward</span>
                        <div className="font-semibold text-white">
                          {coin.blockReward} {coin.symbol}
                        </div>
                      </div>
                      <div>
                        <span className="text-gray-300">Network Hashrate</span>
                        <div className="font-semibold text-white">{coin.networkHashrate}</div>
                      </div>
                      <div>
                        <span className="text-gray-300">Daily Revenue</span>
                        <div className="font-semibold text-green-600">{formatCurrency(coin.dailyRevenue)}</div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-white">Profitability</span>
                        <span className="text-white">{coin.profitability}%</span>
                      </div>
                      <Progress value={coin.profitability} className="h-2" />
                    </div>

                    {coin.symbol === "ETH" && (
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                        <div className="flex items-center">
                          <AlertTriangle className="h-4 w-4 text-yellow-600 mr-2" />
                          <span className="text-sm text-yellow-800 dark:text-yellow-200">
                            Ethereum mining ended with The Merge (Sept 2022)
                          </span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Hardware */}
          <TabsContent value="hardware" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {hardwareData.map((hardware) => (
                <Card
                  key={hardware.id}
                  className="hover:shadow-lg transition-shadow bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/20 dark:border-white/10"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center text-white">
                        <Cpu className="h-5 w-5 mr-2" />
                        {hardware.name}
                      </CardTitle>
                      <Badge
                        variant={
                          hardware.availability === "available"
                            ? "default"
                            : hardware.availability === "limited"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {hardware.availability === "available"
                          ? "Available"
                          : hardware.availability === "limited"
                            ? "Limited"
                            : "Sold Out"}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-300">
                      {hardware.manufacturer} • {hardware.releaseDate}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center">
                        <Activity className="h-4 w-4 text-blue-600 mr-2" />
                        <div>
                          <span className="text-gray-300 block">Hashrate</span>
                          <span className="font-semibold text-white">
                            {formatHashrate(hardware.hashrate, hardware.algorithm)}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Zap className="h-4 w-4 text-yellow-600 mr-2" />
                        <div>
                          <span className="text-gray-300 block">Power</span>
                          <span className="font-semibold text-white">{hardware.power}W</span>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <DollarSign className="h-4 w-4 text-green-600 mr-2" />
                        <div>
                          <span className="text-gray-300 block">Price</span>
                          <span className="font-semibold text-white">{formatCurrency(hardware.price)}</span>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <Thermometer className="h-4 w-4 text-red-600 mr-2" />
                        <div>
                          <span className="text-gray-300 block">Efficiency</span>
                          <span className="font-semibold text-white">{hardware.efficiency} J/TH</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <span className="text-gray-300 text-sm">Algorithm</span>
                      <div className="font-semibold text-white">{hardware.algorithm}</div>
                    </div>

                    <Button
                      className="w-full"
                      variant={hardware.availability === "sold-out" ? "secondary" : "default"}
                      disabled={hardware.availability === "sold-out"}
                    >
                      {hardware.availability === "sold-out" ? "Sold Out" : "View Details"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/20 dark:border-white/10">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg text-white">Total Network Hashrate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-600">450 EH/s</div>
                  <div className="text-sm text-gray-300">Bitcoin Network</div>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600">+2.5% this week</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/20 dark:border-white/10">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg text-white">Mining Difficulty</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-purple-600">67.96T</div>
                  <div className="text-sm text-gray-300">Current Difficulty</div>
                  <div className="flex items-center mt-2">
                    <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
                    <span className="text-sm text-red-600">-1.2% adjustment</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/20 dark:border-white/10">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg text-white">Average ROI</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">12.8%</div>
                  <div className="text-sm text-gray-300">Annual Return</div>
                  <div className="flex items-center mt-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600">Above average</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/20 dark:border-white/10">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg text-white">Break Even Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-600">180 days</div>
                  <div className="text-sm text-gray-300">Average Period</div>
                  <div className="flex items-center mt-2">
                    <Info className="h-4 w-4 text-blue-600 mr-1" />
                    <span className="text-sm text-blue-600">Market dependent</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Mining Tips */}
            <Card className="bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/20 dark:border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center text-white">
                  <Info className="h-5 w-5 mr-2" />
                  Mining Tips & Best Practices
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-green-600">✅ Do's</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-white">Research electricity costs in your area</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-white">Join reputable mining pools</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-white">Monitor hardware temperatures</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-white">Calculate ROI before investing</span>
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold text-red-600">❌ Don'ts</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start">
                        <AlertTriangle className="h-4 w-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-white">Don't ignore cooling requirements</span>
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="h-4 w-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-white">Don't mine without proper ventilation</span>
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="h-4 w-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-white">Don't forget about noise levels</span>
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="h-4 w-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-white">Don't invest more than you can afford</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </FluidContainer>
    </div>
  )
}
