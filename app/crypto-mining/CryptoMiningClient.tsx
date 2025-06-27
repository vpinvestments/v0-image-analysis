"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  Calculator,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Zap,
  HardDrive,
  Thermometer,
  Activity,
  BarChart3,
  Clock,
  Coins,
  Settings,
  AlertTriangle,
  CheckCircle,
} from "lucide-react"

interface MiningData {
  cryptocurrency: string
  algorithm: string
  blockReward: number
  difficulty: number
  networkHashrate: string
  price: number
  change24h: number
}

interface HardwareData {
  name: string
  hashrate: string
  power: number
  price: number
  efficiency: number
  algorithm: string[]
}

interface MiningCalculation {
  dailyRevenue: number
  dailyCosts: number
  dailyProfit: number
  monthlyProfit: number
  yearlyProfit: number
  breakEvenDays: number
  roi: number
  efficiency: number
}

export default function CryptoMiningClient() {
  const [selectedCrypto, setSelectedCrypto] = useState("bitcoin")
  const [selectedHardware, setSelectedHardware] = useState("antminer-s19-pro")
  const [quantity, setQuantity] = useState(1)
  const [uptime, setUptime] = useState(95)
  const [electricityRate, setElectricityRate] = useState(0.12)
  const [poolFee, setPoolFee] = useState(1)
  const [maintenanceFee, setMaintenanceFee] = useState(2)
  const [initialInvestment, setInitialInvestment] = useState(0)
  const [calculation, setCalculation] = useState<MiningCalculation | null>(null)
  const [priceScenario, setPriceScenario] = useState("current")

  const cryptoData: MiningData[] = [
    {
      cryptocurrency: "Bitcoin",
      algorithm: "SHA-256",
      blockReward: 6.25,
      difficulty: 62463471666286.48,
      networkHashrate: "450 EH/s",
      price: 43250,
      change24h: 2.5,
    },
    {
      cryptocurrency: "Ethereum",
      algorithm: "Ethash",
      blockReward: 2.0,
      difficulty: 17179869184000000,
      networkHashrate: "950 TH/s",
      price: 2650,
      change24h: -1.2,
    },
    {
      cryptocurrency: "Litecoin",
      algorithm: "Scrypt",
      blockReward: 12.5,
      difficulty: 26707293.91,
      networkHashrate: "750 TH/s",
      price: 72,
      change24h: 3.8,
    },
  ]

  const hardwareData: HardwareData[] = [
    {
      name: "Antminer S19 Pro",
      hashrate: "110 TH/s",
      power: 3250,
      price: 2500,
      efficiency: 29.5,
      algorithm: ["SHA-256"],
    },
    {
      name: "Antminer S19j Pro",
      hashrate: "100 TH/s",
      power: 3050,
      price: 2200,
      efficiency: 30.5,
      algorithm: ["SHA-256"],
    },
    {
      name: "WhatsMiner M30S++",
      hashrate: "112 TH/s",
      power: 3472,
      price: 2800,
      efficiency: 31,
      algorithm: ["SHA-256"],
    },
    {
      name: "Antminer L7",
      hashrate: "9.5 GH/s",
      power: 3425,
      price: 6000,
      efficiency: 360.5,
      algorithm: ["Scrypt"],
    },
  ]

  const mineableCoins = [
    { name: "Bitcoin", symbol: "BTC", algorithm: "SHA-256", profitability: "High", difficulty: "Very High" },
    { name: "Bitcoin Cash", symbol: "BCH", algorithm: "SHA-256", profitability: "Medium", difficulty: "High" },
    { name: "Litecoin", symbol: "LTC", algorithm: "Scrypt", profitability: "Medium", difficulty: "Medium" },
    { name: "Dogecoin", symbol: "DOGE", algorithm: "Scrypt", profitability: "Low", difficulty: "Low" },
    { name: "Ethereum Classic", symbol: "ETC", algorithm: "Ethash", profitability: "Medium", difficulty: "Medium" },
    { name: "Monero", symbol: "XMR", algorithm: "RandomX", profitability: "Low", difficulty: "Low" },
  ]

  useEffect(() => {
    calculateMining()
  }, [selectedCrypto, selectedHardware, quantity, uptime, electricityRate, poolFee, maintenanceFee, priceScenario])

  useEffect(() => {
    const hardware = hardwareData.find((h) => h.name.toLowerCase().replace(/\s+/g, "-") === selectedHardware)
    if (hardware) {
      setInitialInvestment(hardware.price * quantity * 1.1) // Include 10% setup costs
    }
  }, [selectedHardware, quantity])

  const calculateMining = () => {
    const crypto = cryptoData.find((c) => c.cryptocurrency.toLowerCase() === selectedCrypto)
    const hardware = hardwareData.find((h) => h.name.toLowerCase().replace(/\s+/g, "-") === selectedHardware)

    if (!crypto || !hardware) return

    // Price adjustments based on scenario
    let adjustedPrice = crypto.price
    if (priceScenario === "bearish") adjustedPrice *= 0.7
    if (priceScenario === "bullish") adjustedPrice *= 1.5

    // Basic mining calculation (simplified)
    const hashrateNum = Number.parseFloat(hardware.hashrate.split(" ")[0])
    const hashrateUnit = hardware.hashrate.split(" ")[1]

    // Convert to H/s for calculation
    let hashrateInHs = hashrateNum
    if (hashrateUnit.includes("T")) hashrateInHs *= 1e12
    if (hashrateUnit.includes("G")) hashrateInHs *= 1e9
    if (hashrateUnit.includes("M")) hashrateInHs *= 1e6

    // Daily mining calculation
    const dailyBlocks = 144 // Bitcoin blocks per day
    const networkHashrateNum = Number.parseFloat(crypto.networkHashrate.split(" ")[0])
    const networkUnit = crypto.networkHashrate.split(" ")[1]

    let networkHashrateInHs = networkHashrateNum
    if (networkUnit.includes("E")) networkHashrateInHs *= 1e18
    if (networkUnit.includes("T")) networkHashrateInHs *= 1e12

    const hashSharePercentage = (hashrateInHs * quantity * (uptime / 100)) / networkHashrateInHs
    const dailyCoins = dailyBlocks * crypto.blockReward * hashSharePercentage
    const dailyRevenue = dailyCoins * adjustedPrice

    // Mining rewards (95% after pool fees)
    const miningRewards = dailyRevenue * (1 - poolFee / 100)

    // Transaction fees (5% of revenue)
    const transactionFees = dailyRevenue * 0.05

    const grossDailyRevenue = miningRewards + transactionFees

    // Daily costs
    const electricityCost = (hardware.power * quantity * 24 * electricityRate) / 1000
    const poolFeeCost = grossDailyRevenue * (poolFee / 100)
    const maintenanceCost = grossDailyRevenue * (maintenanceFee / 100)
    const coolingCost = electricityCost * 0.3 // 30% of electricity for cooling

    const totalDailyCosts = electricityCost + poolFeeCost + maintenanceCost + coolingCost
    const dailyProfit = grossDailyRevenue - totalDailyCosts

    const monthlyProfit = dailyProfit * 30
    const yearlyProfit = dailyProfit * 365
    const breakEvenDays = initialInvestment / dailyProfit
    const roi = (yearlyProfit / initialInvestment) * 100
    const efficiency = (grossDailyRevenue / totalDailyCosts) * 100

    setCalculation({
      dailyRevenue: grossDailyRevenue,
      dailyCosts: totalDailyCosts,
      dailyProfit,
      monthlyProfit,
      yearlyProfit,
      breakEvenDays,
      roi,
      efficiency,
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const formatNumber = (num: number, decimals = 2) => {
    return num.toFixed(decimals)
  }

  const getProfitabilityColor = (profitability: string) => {
    switch (profitability) {
      case "High":
        return "bg-green-500/20 text-green-300 border-green-500/30"
      case "Medium":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30"
      case "Low":
        return "bg-red-500/20 text-red-300 border-red-500/30"
      default:
        return "bg-gray-500/20 text-gray-300 border-gray-500/30"
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Very High":
        return "bg-red-500/20 text-red-300 border-red-500/30"
      case "High":
        return "bg-orange-500/20 text-orange-300 border-orange-500/30"
      case "Medium":
        return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30"
      case "Low":
        return "bg-green-500/20 text-green-300 border-green-500/30"
      default:
        return "bg-gray-500/20 text-gray-300 border-gray-500/30"
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2">
          <div className="p-3 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-full">
            <Activity className="h-8 w-8 text-blue-400" />
          </div>
          <h1 className="text-4xl font-bold text-white">Crypto Mining Center</h1>
        </div>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Real-time mining profitability analysis, hardware comparison, and comprehensive mining insights
        </p>
      </div>

      {/* Navigation Tabs */}
      <Tabs defaultValue="profitability" className="w-full">
        <TabsList className="grid w-full grid-cols-4 glass-card">
          <TabsTrigger value="profitability" className="flex items-center space-x-2">
            <Calculator className="h-4 w-4" />
            <span>Profitability</span>
          </TabsTrigger>
          <TabsTrigger value="coins" className="flex items-center space-x-2">
            <Coins className="h-4 w-4" />
            <span>Mineable Coins</span>
          </TabsTrigger>
          <TabsTrigger value="hardware" className="flex items-center space-x-2">
            <HardDrive className="h-4 w-4" />
            <span>Hardware</span>
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center space-x-2">
            <BarChart3 className="h-4 w-4" />
            <span>Analytics</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profitability" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Configuration Panel */}
            <Card className="glass-card border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-white">
                  <Settings className="h-5 w-5" />
                  <span>Advanced Mining Configuration</span>
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Configure your complete mining setup parameters
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="crypto" className="text-gray-200">
                    Cryptocurrency
                  </Label>
                  <Select value={selectedCrypto} onValueChange={setSelectedCrypto}>
                    <SelectTrigger className="glass-input text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="glass-dropdown">
                      <SelectItem value="bitcoin">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                          <span className="text-white">Bitcoin (BTC)</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hardware" className="text-gray-200">
                    Mining Hardware
                  </Label>
                  <Select value={selectedHardware} onValueChange={setSelectedHardware}>
                    <SelectTrigger className="glass-input text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="glass-dropdown">
                      {hardwareData.map((hardware) => (
                        <SelectItem
                          key={hardware.name.toLowerCase().replace(/\s+/g, "-")}
                          value={hardware.name.toLowerCase().replace(/\s+/g, "-")}
                        >
                          <div className="text-white">
                            {hardware.name}
                            <div className="text-xs text-gray-300">
                              {hardware.hashrate} • {hardware.power}W • ${hardware.price.toLocaleString()}
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="quantity" className="text-gray-200">
                      Quantity
                    </Label>
                    <Input
                      id="quantity"
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="glass-input text-white"
                      min="1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="uptime" className="text-gray-200">
                      Uptime (%)
                    </Label>
                    <Input
                      id="uptime"
                      type="number"
                      value={uptime}
                      onChange={(e) => setUptime(Number(e.target.value))}
                      className="glass-input text-white"
                      min="0"
                      max="100"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="electricity" className="text-gray-200">
                    <div className="flex items-center space-x-2">
                      <Zap className="h-4 w-4" />
                      <span>Electricity Region</span>
                    </div>
                  </Label>
                  <Select value="custom" onValueChange={() => {}}>
                    <SelectTrigger className="glass-input text-white">
                      <SelectValue placeholder="Custom Rate" />
                    </SelectTrigger>
                    <SelectContent className="glass-dropdown">
                      <SelectItem value="custom" className="text-white">
                        Custom Rate
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="electricity-cost" className="text-gray-200">
                    Electricity Cost ($/kWh)
                  </Label>
                  <Input
                    id="electricity-cost"
                    type="number"
                    step="0.01"
                    value={electricityRate}
                    onChange={(e) => setElectricityRate(Number(e.target.value))}
                    className="glass-input text-white"
                  />
                  <p className="text-xs text-gray-400">Global average: $0.15/kWh</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="pool-fee" className="text-gray-200">
                      Pool Fee (%)
                    </Label>
                    <Input
                      id="pool-fee"
                      type="number"
                      step="0.1"
                      value={poolFee}
                      onChange={(e) => setPoolFee(Number(e.target.value))}
                      className="glass-input text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maintenance" className="text-gray-200">
                      Maintenance (%)
                    </Label>
                    <Input
                      id="maintenance"
                      type="number"
                      step="0.1"
                      value={maintenanceFee}
                      onChange={(e) => setMaintenanceFee(Number(e.target.value))}
                      className="glass-input text-white"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="investment" className="text-gray-200">
                    Initial Investment ($)
                  </Label>
                  <Input
                    id="investment"
                    type="text"
                    value="Auto-calculated"
                    className="glass-input text-white bg-gray-800/50"
                    disabled
                  />
                  <p className="text-xs text-gray-400">Includes hardware + 10% setup costs</p>
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-200">Price Scenario Analysis</Label>
                  <div className="grid grid-cols-3 gap-2">
                    <Button
                      variant={priceScenario === "bearish" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPriceScenario("bearish")}
                      className={priceScenario === "bearish" ? "bg-red-600 hover:bg-red-700" : "glass-button"}
                    >
                      <TrendingDown className="h-4 w-4 mr-1" />
                      Bearish
                    </Button>
                    <Button
                      variant={priceScenario === "current" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPriceScenario("current")}
                      className={priceScenario === "current" ? "bg-blue-600 hover:bg-blue-700" : "glass-button"}
                    >
                      <BarChart3 className="h-4 w-4 mr-1" />
                      Current
                    </Button>
                    <Button
                      variant={priceScenario === "bullish" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPriceScenario("bullish")}
                      className={priceScenario === "bullish" ? "bg-green-600 hover:bg-green-700" : "glass-button"}
                    >
                      <TrendingUp className="h-4 w-4 mr-1" />
                      Bullish
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Results Panel */}
            <div className="lg:col-span-2 space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="glass-card bg-green-900/30 border-green-500/30">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-5 w-5 text-green-400" />
                      <div>
                        <p className="text-sm text-green-200">Daily Net Profit</p>
                        <p className="text-lg font-bold text-green-300">
                          {calculation ? formatCurrency(calculation.dailyProfit) : "$0.00"}
                        </p>
                        <p className="text-xs text-green-400">Per 1 unit • {uptime}% uptime</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card bg-blue-900/30 border-blue-500/30">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="h-5 w-5 text-blue-400" />
                      <div>
                        <p className="text-sm text-blue-200">Annual ROI</p>
                        <p className="text-lg font-bold text-blue-300">
                          {calculation ? formatNumber(calculation.roi, 1) : "0.0"}%
                        </p>
                        <p className="text-xs text-blue-400">
                          {calculation?.roi > 100 ? "Excellent" : calculation?.roi > 50 ? "Good" : "Poor"}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card bg-orange-900/30 border-orange-500/30">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-orange-400" />
                      <div>
                        <p className="text-sm text-orange-200">Break Even (Days)</p>
                        <p className="text-lg font-bold text-orange-300">
                          {calculation ? Math.round(calculation.breakEvenDays) : "0"}
                        </p>
                        <p className="text-xs text-orange-400">
                          {calculation ? `${formatNumber(calculation.breakEvenDays / 30, 1)} months` : "0 months"}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card bg-purple-900/30 border-purple-500/30">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <Activity className="h-5 w-5 text-purple-400" />
                      <div>
                        <p className="text-sm text-purple-200">Efficiency Ratio</p>
                        <p className="text-lg font-bold text-purple-300">
                          {calculation ? formatNumber(calculation.efficiency, 1) : "0.0"}%
                        </p>
                        <p className="text-xs text-purple-400">Revenue vs Total Costs</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Revenue & Cost Analysis */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="glass-card border-white/20">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-white">
                      <BarChart3 className="h-5 w-5" />
                      <span>Complete Revenue & Cost Analysis</span>
                    </CardTitle>
                    <CardDescription className="text-gray-300">
                      Detailed breakdown of all mining economics
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Revenue Section */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-green-900/20 rounded-lg border border-green-500/30">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                          <span className="text-green-200">Gross Daily Revenue</span>
                        </div>
                        <span className="font-bold text-green-300">
                          {calculation ? formatCurrency(calculation.dailyRevenue) : "$0.00"}
                        </span>
                      </div>

                      <div className="pl-4 space-y-2 text-sm">
                        <div className="flex justify-between text-gray-300">
                          <span className="flex items-center space-x-2">
                            <TrendingDown className="h-4 w-4" />
                            <span>Mining Rewards (95%)</span>
                          </span>
                          <span>{calculation ? formatCurrency(calculation.dailyRevenue * 0.95) : "$0.00"}</span>
                        </div>
                        <div className="flex justify-between text-gray-300">
                          <span className="flex items-center space-x-2">
                            <Coins className="h-4 w-4" />
                            <span>Transaction Fees (5%)</span>
                          </span>
                          <span>{calculation ? formatCurrency(calculation.dailyRevenue * 0.05) : "$0.00"}</span>
                        </div>
                      </div>
                    </div>

                    {/* Costs Section */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-red-900/20 rounded-lg border border-red-500/30">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                          <span className="text-red-200">Total Daily Costs</span>
                        </div>
                        <span className="font-bold text-red-300">
                          {calculation ? formatCurrency(calculation.dailyCosts) : "$0.00"}
                        </span>
                      </div>

                      <div className="pl-4 space-y-2 text-sm">
                        <div className="flex justify-between text-gray-300">
                          <span className="flex items-center space-x-2">
                            <Zap className="h-4 w-4" />
                            <span>Electricity ({electricityRate} $/kWh)</span>
                          </span>
                          <span>
                            {calculation
                              ? formatCurrency(
                                  ((hardwareData.find(
                                    (h) => h.name.toLowerCase().replace(/\s+/g, "-") === selectedHardware,
                                  )?.power || 0) *
                                    quantity *
                                    24 *
                                    electricityRate) /
                                    1000,
                                )
                              : "$0.00"}
                          </span>
                        </div>
                        <div className="flex justify-between text-gray-300">
                          <span className="flex items-center space-x-2">
                            <Activity className="h-4 w-4" />
                            <span>Pool Fees ({poolFee}%)</span>
                          </span>
                          <span>
                            {calculation ? formatCurrency(calculation.dailyRevenue * (poolFee / 100)) : "$0.00"}
                          </span>
                        </div>
                        <div className="flex justify-between text-gray-300">
                          <span className="flex items-center space-x-2">
                            <Settings className="h-4 w-4" />
                            <span>Maintenance ({maintenanceFee}%)</span>
                          </span>
                          <span>
                            {calculation ? formatCurrency(calculation.dailyRevenue * (maintenanceFee / 100)) : "$0.00"}
                          </span>
                        </div>
                        <div className="flex justify-between text-gray-300">
                          <span className="flex items-center space-x-2">
                            <Thermometer className="h-4 w-4" />
                            <span>Cooling (30% of electricity)</span>
                          </span>
                          <span>
                            {calculation
                              ? formatCurrency(
                                  (((hardwareData.find(
                                    (h) => h.name.toLowerCase().replace(/\s+/g, "-") === selectedHardware,
                                  )?.power || 0) *
                                    quantity *
                                    24 *
                                    electricityRate) /
                                    1000) *
                                    0.3,
                                )
                              : "$0.00"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Net Profit */}
                    <div className="flex items-center justify-between p-3 bg-blue-900/20 rounded-lg border border-blue-500/30">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <span className="text-blue-200">Net Daily Profit</span>
                      </div>
                      <span className="font-bold text-blue-300">
                        {calculation ? formatCurrency(calculation.dailyProfit) : "$0.00"}
                      </span>
                    </div>
                  </CardContent>
                </Card>

                {/* Profitability Timeline */}
                <Card className="glass-card border-white/20">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-white">
                      <Clock className="h-5 w-5" />
                      <span>Comprehensive Profitability Timeline</span>
                    </CardTitle>
                    <CardDescription className="text-gray-300">
                      Projected earnings and investment recovery analysis
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-gray-800/30 rounded-lg border border-gray-600/30">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-white">
                            {calculation ? formatCurrency(calculation.dailyProfit) : "$0.00"}
                          </p>
                          <p className="text-sm text-gray-300">Daily</p>
                          <p className="text-xs text-gray-400">24 hours</p>
                        </div>
                      </div>
                      <div className="p-4 bg-blue-900/20 rounded-lg border border-blue-500/30">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-blue-300">
                            {calculation ? formatCurrency(calculation.dailyProfit * 7) : "$0.00"}
                          </p>
                          <p className="text-sm text-blue-200">Weekly</p>
                          <p className="text-xs text-blue-400">7 days</p>
                        </div>
                      </div>
                      <div className="p-4 bg-green-900/20 rounded-lg border border-green-500/30">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-green-300">
                            {calculation ? formatCurrency(calculation.monthlyProfit) : "$0.00"}
                          </p>
                          <p className="text-sm text-green-200">Monthly</p>
                          <p className="text-xs text-green-400">30 days</p>
                        </div>
                      </div>
                      <div className="p-4 bg-purple-900/20 rounded-lg border border-purple-500/30">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-purple-300">
                            {calculation ? formatCurrency(calculation.yearlyProfit) : "$0.00"}
                          </p>
                          <p className="text-sm text-purple-200">Yearly</p>
                          <p className="text-xs text-purple-400">365 days</p>
                        </div>
                      </div>
                    </div>

                    {/* Investment Recovery Analysis */}
                    <div className="space-y-4 p-4 bg-gray-800/20 rounded-lg border border-gray-600/30">
                      <h4 className="font-semibold text-white flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>Investment Recovery Analysis</span>
                      </h4>

                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-300">Total Initial Investment:</span>
                          <span className="font-bold text-white">{formatCurrency(initialInvestment)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-300">Daily Net Profit:</span>
                          <span className="font-bold text-white">
                            {calculation ? formatCurrency(calculation.dailyProfit) : "$0.00"}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-300">Break-even Timeline:</span>
                          <span className="font-bold text-white">
                            {calculation
                              ? `${Math.round(calculation.breakEvenDays)} days (${formatNumber(calculation.breakEvenDays / 30, 1)} months)`
                              : "  days (${formatNumber(calculation.breakEvenDays / 30, 1)} months)` : '0 days (0.0 months)"}
                          </span>
                        </div>
                      </div>

                      {/* Recovery Progress Bar */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Recovery Progress</span>
                          <span className="text-gray-400">
                            {calculation && calculation.breakEvenDays > 0
                              ? `${Math.min(100, (30 / calculation.breakEvenDays) * 100).toFixed(1)}%`
                              : "0%"}
                          </span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                            style={{
                              width:
                                calculation && calculation.breakEvenDays > 0
                                  ? `${Math.min(100, (30 / calculation.breakEvenDays) * 100)}%`
                                  : "0%",
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Profit Margin Analysis */}
              <Card className="glass-card border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Profit Margin Analysis</CardTitle>
                  <CardDescription className="text-gray-300">30.0%</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="p-3 bg-green-900/20 rounded-lg border border-green-500/30">
                        <p className="text-sm text-green-200">Revenue</p>
                        <p className="text-lg font-bold text-green-300">100%</p>
                      </div>
                      <div className="p-3 bg-red-900/20 rounded-lg border border-red-500/30">
                        <p className="text-sm text-red-200">Costs</p>
                        <p className="text-lg font-bold text-red-300">70%</p>
                      </div>
                      <div className="p-3 bg-blue-900/20 rounded-lg border border-blue-500/30">
                        <p className="text-sm text-blue-200">Profit</p>
                        <p className="text-lg font-bold text-blue-300">30%</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="coins" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mineableCoins.map((coin) => (
              <Card key={coin.symbol} className="glass-card border-white/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-full flex items-center justify-center">
                        <Coins className="h-5 w-5 text-blue-400" />
                      </div>
                      <div>
                        <CardTitle className="text-white">{coin.name}</CardTitle>
                        <p className="text-sm text-gray-400">{coin.symbol}</p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Algorithm:</span>
                      <Badge variant="outline" className="glass-button text-white">
                        {coin.algorithm}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Profitability:</span>
                      <Badge className={getProfitabilityColor(coin.profitability)}>{coin.profitability}</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Difficulty:</span>
                      <Badge className={getDifficultyColor(coin.difficulty)}>{coin.difficulty}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="hardware" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {hardwareData.map((hardware) => (
              <Card key={hardware.name} className="glass-card border-white/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-blue-600/20 rounded-lg flex items-center justify-center">
                        <HardDrive className="h-6 w-6 text-green-400" />
                      </div>
                      <div>
                        <CardTitle className="text-white">{hardware.name}</CardTitle>
                        <p className="text-sm text-gray-400">Mining Hardware</p>
                      </div>
                    </div>
                    <Badge className="bg-blue-900/30 text-blue-300 border-blue-500/30">
                      ${hardware.price.toLocaleString()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Activity className="h-4 w-4 text-blue-400" />
                        <span className="text-sm text-gray-300">Hashrate</span>
                      </div>
                      <p className="font-bold text-white">{hardware.hashrate}</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Zap className="h-4 w-4 text-yellow-400" />
                        <span className="text-sm text-gray-300">Power</span>
                      </div>
                      <p className="font-bold text-white">{hardware.power}W</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-green-400" />
                        <span className="text-sm text-gray-300">Efficiency</span>
                      </div>
                      <p className="font-bold text-white">{hardware.efficiency} W/TH</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Settings className="h-4 w-4 text-purple-400" />
                        <span className="text-sm text-gray-300">Algorithm</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {hardware.algorithm.map((algo) => (
                          <Badge key={algo} variant="outline" className="glass-button text-xs text-white">
                            {algo}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="glass-card border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Mining Performance Metrics</CardTitle>
                <CardDescription className="text-gray-300">
                  Real-time mining statistics and performance indicators
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-900/20 rounded-lg border border-green-500/30">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                      <span className="text-green-200">Mining Status</span>
                    </div>
                    <Badge className="bg-green-500/20 text-green-300 border-green-500/30">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-900/20 rounded-lg border border-blue-500/30">
                    <div className="flex items-center space-x-2">
                      <Activity className="h-5 w-5 text-blue-400" />
                      <span className="text-blue-200">Current Hashrate</span>
                    </div>
                    <span className="font-bold text-blue-300">110 TH/s</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-yellow-900/20 rounded-lg border border-yellow-500/30">
                    <div className="flex items-center space-x-2">
                      <Thermometer className="h-5 w-5 text-yellow-400" />
                      <span className="text-yellow-200">Temperature</span>
                    </div>
                    <span className="font-bold text-yellow-300">65°C</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-900/20 rounded-lg border border-purple-500/30">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-purple-400" />
                      <span className="text-purple-200">Uptime</span>
                    </div>
                    <span className="font-bold text-purple-300">99.2%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Network Statistics</CardTitle>
                <CardDescription className="text-gray-300">
                  Current network conditions and mining difficulty
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-orange-900/20 rounded-lg border border-orange-500/30">
                    <div className="flex items-center space-x-2">
                      <BarChart3 className="h-5 w-5 text-orange-400" />
                      <span className="text-orange-200">Network Hashrate</span>
                    </div>
                    <span className="font-bold text-orange-300">450 EH/s</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-red-900/20 rounded-lg border border-red-500/30">
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="h-5 w-5 text-red-400" />
                      <span className="text-red-200">Difficulty</span>
                    </div>
                    <span className="font-bold text-red-300">62.46T</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-teal-900/20 rounded-lg border border-teal-500/30">
                    <div className="flex items-center space-x-2">
                      <Coins className="h-5 w-5 text-teal-400" />
                      <span className="text-teal-200">Block Reward</span>
                    </div>
                    <span className="font-bold text-teal-300">6.25 BTC</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-cyan-900/20 rounded-lg border border-cyan-500/30">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-cyan-400" />
                      <span className="text-cyan-200">Block Time</span>
                    </div>
                    <span className="font-bold text-cyan-300">10 min</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
