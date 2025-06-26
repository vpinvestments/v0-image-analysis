"use client"
import {
  X,
  TrendingUp,
  DollarSign,
  ArrowRight,
  BarChart3,
  LineChart,
  PieChart,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Info,
  Wallet,
  Repeat,
  Shield,
  Zap,
  Lock,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { useState, useEffect } from "react"
import { FluidContainer } from "@/components/fluid-container"

interface CryptoAsset {
  id: string
  name: string
  symbol: string
  color: string
  currentPrice: number
  historicalVolatility: number
  annualizedReturn: {
    oneYear: number
    threeYear: number
    fiveYear: number
  }
}

interface DCASettings {
  initialInvestment: number
  recurringAmount: number
  frequency: "weekly" | "biweekly" | "monthly"
  duration: number
  assets: {
    id: string
    allocation: number
  }[]
  autoRebalance: boolean
  reinvestGains: boolean
}

interface DCAProjection {
  totalInvested: number
  projectedValue: number
  projectedReturn: number
  monthlyBreakdown: {
    month: number
    invested: number
    value: number
  }[]
  assetBreakdown: {
    id: string
    value: number
    percentage: number
  }[]
}

export default function DCAPlanner() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("planner")
  const [showComparison, setShowComparison] = useState(false)
  const [showVaultComparison, setShowVaultComparison] = useState(false)
  const [showEducation, setShowEducation] = useState(false)

  // DCA Settings
  const [settings, setSettings] = useState<DCASettings>({
    initialInvestment: 1000,
    recurringAmount: 500,
    frequency: "monthly",
    duration: 36, // months
    assets: [
      { id: "bitcoin", allocation: 60 },
      { id: "ethereum", allocation: 30 },
      { id: "altcoins", allocation: 10 },
    ],
    autoRebalance: true,
    reinvestGains: true,
  })

  // Crypto Assets Data
  const cryptoAssets: CryptoAsset[] = [
    {
      id: "bitcoin",
      name: "Bitcoin",
      symbol: "BTC",
      color: "#F7931A",
      currentPrice: 65420,
      historicalVolatility: 0.65,
      annualizedReturn: {
        oneYear: 0.42,
        threeYear: 0.38,
        fiveYear: 0.35,
      },
    },
    {
      id: "ethereum",
      name: "Ethereum",
      symbol: "ETH",
      color: "#627EEA",
      currentPrice: 3480,
      historicalVolatility: 0.75,
      annualizedReturn: {
        oneYear: 0.38,
        threeYear: 0.42,
        fiveYear: 0.32,
      },
    },
    {
      id: "altcoins",
      name: "Altcoins",
      symbol: "ALT",
      color: "#8B5CF6",
      currentPrice: 1,
      historicalVolatility: 0.95,
      annualizedReturn: {
        oneYear: 0.55,
        threeYear: 0.48,
        fiveYear: 0.4,
      },
    },
  ]

  // Projection state
  const [projection, setProjection] = useState<DCAProjection | null>(null)
  const [lumpSumProjection, setLumpSumProjection] = useState<DCAProjection | null>(null)
  const [vaultProjection, setVaultProjection] = useState<DCAProjection | null>(null)

  // Calculate projections when settings change
  useEffect(() => {
    calculateProjections()
  }, [settings])

  const calculateProjections = () => {
    // Calculate DCA projection
    const dcaProjection = calculateDCAProjection(settings)
    setProjection(dcaProjection)

    // Calculate lump sum projection for comparison
    const totalInvestment =
      settings.initialInvestment + settings.recurringAmount * getFrequencyMultiplier() * settings.duration
    const lumpSettings: DCASettings = {
      ...settings,
      initialInvestment: totalInvestment,
      recurringAmount: 0,
      duration: settings.duration,
    }
    setLumpSumProjection(calculateDCAProjection(lumpSettings))

    // Calculate VP Vault projection (with enhanced returns)
    const vaultSettings: DCASettings = {
      ...settings,
      // Simulate VP Vault's professional management with better returns
      assets: settings.assets.map((asset) => ({
        ...asset,
        // Enhanced allocation based on market conditions
      })),
    }
    setVaultProjection(calculateEnhancedProjection(settings))
  }

  const getFrequencyMultiplier = (): number => {
    switch (settings.frequency) {
      case "weekly":
        return 4.33 // Average weeks per month
      case "biweekly":
        return 2.17 // Average bi-weeks per month
      case "monthly":
      default:
        return 1
    }
  }

  const getFrequencyLabel = (): string => {
    switch (settings.frequency) {
      case "weekly":
        return "week"
      case "biweekly":
        return "two weeks"
      case "monthly":
      default:
        return "month"
    }
  }

  const calculateDCAProjection = (dcaSettings: DCASettings): DCAProjection => {
    const frequencyMultiplier = getFrequencyMultiplier()
    const totalInvestments = dcaSettings.duration // in months
    const monthlyBreakdown = []

    let totalInvested = dcaSettings.initialInvestment
    let currentValue = dcaSettings.initialInvestment

    // Calculate weighted average annual return based on asset allocation
    const weightedAnnualReturn = dcaSettings.assets.reduce((acc, asset) => {
      const cryptoAsset = cryptoAssets.find((a) => a.id === asset.id)
      if (cryptoAsset) {
        // Use 3-year return for projections
        return acc + cryptoAsset.annualizedReturn.threeYear * (asset.allocation / 100)
      }
      return acc
    }, 0)

    // Monthly return rate
    const monthlyReturnRate = Math.pow(1 + weightedAnnualReturn, 1 / 12) - 1

    // Calculate month-by-month breakdown
    for (let month = 1; month <= totalInvestments; month++) {
      // Add recurring investment
      const monthlyInvestment = dcaSettings.recurringAmount * frequencyMultiplier
      totalInvested += monthlyInvestment

      // Apply monthly growth to existing value
      currentValue = currentValue * (1 + monthlyReturnRate) + monthlyInvestment

      // Rebalance if enabled (simplified simulation)
      if (dcaSettings.autoRebalance && month % 3 === 0) {
        // Simulate rebalancing benefit (slight performance boost)
        currentValue *= 1.005
      }

      monthlyBreakdown.push({
        month,
        invested: totalInvested,
        value: currentValue,
      })
    }

    // Calculate asset breakdown at the end
    const assetBreakdown = dcaSettings.assets.map((asset) => {
      const allocation = asset.allocation / 100
      return {
        id: asset.id,
        value: currentValue * allocation,
        percentage: asset.allocation,
      }
    })

    return {
      totalInvested,
      projectedValue: currentValue,
      projectedReturn: (currentValue - totalInvested) / totalInvested,
      monthlyBreakdown,
      assetBreakdown,
    }
  }

  const calculateEnhancedProjection = (dcaSettings: DCASettings): DCAProjection => {
    // Clone the settings to avoid modifying the original
    const enhancedSettings = { ...dcaSettings }

    // VP Vault performance enhancement factors
    const VAULT_PERFORMANCE_BOOST = 0.15 // 15% better performance due to professional management
    const VAULT_VOLATILITY_REDUCTION = 0.25 // 25% lower drawdowns

    const baseProjection = calculateDCAProjection(enhancedSettings)

    // Enhance the projection to simulate VP Vault's professional management
    const enhancedValue = baseProjection.projectedValue * (1 + VAULT_PERFORMANCE_BOOST)
    const enhancedReturn = (enhancedValue - baseProjection.totalInvested) / baseProjection.totalInvested

    // Enhanced monthly breakdown
    const enhancedMonthlyBreakdown = baseProjection.monthlyBreakdown.map((month) => ({
      ...month,
      value: month.value * (1 + (month.month / dcaSettings.duration) * VAULT_PERFORMANCE_BOOST),
    }))

    // Enhanced asset breakdown (optimized allocation)
    const enhancedAssetBreakdown = baseProjection.assetBreakdown.map((asset) => ({
      ...asset,
      value: asset.value * (1 + VAULT_PERFORMANCE_BOOST),
    }))

    return {
      totalInvested: baseProjection.totalInvested,
      projectedValue: enhancedValue,
      projectedReturn: enhancedReturn,
      monthlyBreakdown: enhancedMonthlyBreakdown,
      assetBreakdown: enhancedAssetBreakdown,
    }
  }

  const updateAssetAllocation = (id: string, newAllocation: number) => {
    // Find the asset to update
    const assetIndex = settings.assets.findIndex((asset) => asset.id === id)
    if (assetIndex === -1) return

    // Calculate the difference from previous allocation
    const previousAllocation = settings.assets[assetIndex].allocation
    const difference = newAllocation - previousAllocation

    // If there's only one other asset, adjust it directly
    if (settings.assets.length === 2) {
      const otherAssetIndex = assetIndex === 0 ? 1 : 0
      const newOtherAllocation = settings.assets[otherAssetIndex].allocation - difference

      // Ensure allocations are valid
      if (newOtherAllocation < 0) return

      const updatedAssets = [...settings.assets]
      updatedAssets[assetIndex].allocation = newAllocation
      updatedAssets[otherAssetIndex].allocation = newOtherAllocation

      setSettings({
        ...settings,
        assets: updatedAssets,
      })
      return
    }

    // For more than 2 assets, distribute the difference proportionally among other assets
    const otherAssets = settings.assets.filter((_, index) => index !== assetIndex)
    const totalOtherAllocation = otherAssets.reduce((sum, asset) => sum + asset.allocation, 0)

    if (totalOtherAllocation === 0) return

    const updatedAssets = settings.assets.map((asset, index) => {
      if (index === assetIndex) {
        return { ...asset, allocation: newAllocation }
      } else {
        // Proportionally adjust other assets
        const adjustmentFactor = (totalOtherAllocation - difference) / totalOtherAllocation
        const newOtherAllocation = Math.max(0, Math.round(asset.allocation * adjustmentFactor))
        return { ...asset, allocation: newOtherAllocation }
      }
    })

    // Ensure total allocation is 100%
    const totalAllocation = updatedAssets.reduce((sum, asset) => sum + asset.allocation, 0)
    if (totalAllocation !== 100) {
      // Find the largest allocation and adjust it to make total 100%
      const largestAssetIndex = updatedAssets
        .filter((_, index) => index !== assetIndex)
        .reduce((maxIndex, asset, index, array) => {
          const adjustedIndex = index >= assetIndex ? index + 1 : index
          return asset.allocation > array[maxIndex].allocation ? adjustedIndex : maxIndex
        }, 0)

      updatedAssets[largestAssetIndex].allocation += 100 - totalAllocation
    }

    setSettings({
      ...settings,
      assets: updatedAssets,
    })
  }

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatPercentage = (value: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "percent",
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }).format(value)
  }

  const getReturnColor = (returnValue: number): string => {
    if (returnValue >= 0.5) return "text-green-600"
    if (returnValue >= 0.2) return "text-green-500"
    if (returnValue >= 0) return "text-green-400"
    return "text-red-500"
  }

  const getFrequencyInvestment = (): number => {
    switch (settings.frequency) {
      case "weekly":
        return settings.recurringAmount
      case "biweekly":
        return settings.recurringAmount * 2
      case "monthly":
      default:
        return settings.recurringAmount * 4.33
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Top Navigation Bar */}
      <div className="bg-blue-700 text-white text-sm"></div>

      {/* Main Navigation */}

      {/* Main Content */}
      <div className="py-12">
        <FluidContainer>
          <Tabs defaultValue="planner" className="w-full" onValueChange={setActiveTab}>
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
              <TabsTrigger value="planner">DCA Planner</TabsTrigger>
              <TabsTrigger value="comparison">Comparison</TabsTrigger>
              <TabsTrigger value="education">Learn About DCA</TabsTrigger>
            </TabsList>

            <TabsContent value="planner" className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* DCA Settings */}
                <div className="space-y-8">
                  <Card className="bg-white dark:bg-gray-800 border dark:border-gray-700">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2 text-white dark:text-white">
                        <DollarSign className="h-5 w-5" />
                        <span>Investment Parameters</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Initial Investment */}
                      <div className="space-y-3">
                        <label className="text-sm font-medium text-white dark:text-white">Initial Investment</label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-400">
                            $
                          </span>
                          <Input
                            type="number"
                            value={settings.initialInvestment}
                            onChange={(e) => setSettings({ ...settings, initialInvestment: Number(e.target.value) })}
                            className="pl-8 bg-white dark:bg-gray-700 text-white dark:text-white border dark:border-gray-600"
                            min="0"
                            step="100"
                          />
                        </div>
                      </div>

                      {/* Recurring Investment */}
                      <div className="space-y-3">
                        <label className="text-sm font-medium text-white dark:text-white">Recurring Investment</label>
                        <div className="relative">
                          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-400">
                            $
                          </span>
                          <Input
                            type="number"
                            value={settings.recurringAmount}
                            onChange={(e) => setSettings({ ...settings, recurringAmount: Number(e.target.value) })}
                            className="pl-8 bg-white dark:bg-gray-700 text-white dark:text-white border dark:border-gray-600"
                            min="0"
                            step="50"
                          />
                        </div>
                      </div>

                      {/* Frequency */}
                      <div className="space-y-3">
                        <label className="text-sm font-medium text-white dark:text-white">Investment Frequency</label>
                        <Select
                          value={settings.frequency}
                          onValueChange={(value: "weekly" | "biweekly" | "monthly") =>
                            setSettings({ ...settings, frequency: value })
                          }
                        >
                          <SelectTrigger className="bg-white dark:bg-gray-700 text-white dark:text-white border dark:border-gray-600">
                            <SelectValue placeholder="Select frequency" />
                          </SelectTrigger>
                          <SelectContent className="bg-white dark:bg-gray-700 text-white dark:text-white border dark:border-gray-600">
                            <SelectItem value="weekly">Weekly</SelectItem>
                            <SelectItem value="biweekly">Bi-weekly</SelectItem>
                            <SelectItem value="monthly">Monthly</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Duration */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <label className="text-sm font-medium text-white dark:text-white">Investment Duration</label>
                          <span className="text-sm text-gray-300 dark:text-gray-300">{settings.duration} months</span>
                        </div>
                        <Slider
                          value={[settings.duration]}
                          onValueChange={(value) => setSettings({ ...settings, duration: value[0] })}
                          max={60}
                          min={6}
                          step={6}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-gray-400 dark:text-gray-400">
                          <span>6 months</span>
                          <span>3 years</span>
                          <span>5 years</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white dark:bg-gray-800 border dark:border-gray-700">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2 text-white dark:text-white">
                        <PieChart className="h-5 w-5" />
                        <span>Asset Allocation</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {settings.assets.map((asset) => {
                        const cryptoAsset = cryptoAssets.find((a) => a.id === asset.id)
                        if (!cryptoAsset) return null

                        return (
                          <div key={asset.id} className="space-y-3">
                            <div className="flex justify-between items-center">
                              <div className="flex items-center space-x-2">
                                <div
                                  className="w-4 h-4 rounded-full"
                                  style={{ backgroundColor: cryptoAsset.color }}
                                ></div>
                                <label className="text-sm font-medium text-white dark:text-white">
                                  {cryptoAsset.name} ({cryptoAsset.symbol})
                                </label>
                              </div>
                              <span className="text-sm font-medium text-white dark:text-white">
                                {asset.allocation}%
                              </span>
                            </div>
                            <Slider
                              value={[asset.allocation]}
                              onValueChange={(value) => updateAssetAllocation(asset.id, value[0])}
                              max={100}
                              min={0}
                              step={5}
                              className="w-full"
                            />
                            <div className="flex justify-between text-xs text-gray-400 dark:text-gray-400">
                              <span>0%</span>
                              <span>50%</span>
                              <span>100%</span>
                            </div>
                          </div>
                        )
                      })}

                      <div className="pt-4 border-t border-gray-700 dark:border-gray-700">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-2">
                            <Switch
                              id="auto-rebalance"
                              checked={settings.autoRebalance}
                              onCheckedChange={(checked) => setSettings({ ...settings, autoRebalance: checked })}
                            />
                            <Label htmlFor="auto-rebalance" className="text-sm font-medium text-white dark:text-white">
                              Auto-rebalance quarterly
                            </Label>
                          </div>
                          <Info className="h-4 w-4 text-gray-400 dark:text-gray-400 cursor-help" />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Switch
                              id="reinvest-gains"
                              checked={settings.reinvestGains}
                              onCheckedChange={(checked) => setSettings({ ...settings, reinvestGains: checked })}
                            />
                            <Label htmlFor="reinvest-gains" className="text-sm font-medium text-white dark:text-white">
                              Reinvest all gains
                            </Label>
                          </div>
                          <Info className="h-4 w-4 text-gray-400 dark:text-gray-400 cursor-help" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Results */}
                <div className="space-y-8">
                  {projection && (
                    <>
                      <Card className="bg-white dark:bg-gray-800 border dark:border-gray-700">
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2 text-white dark:text-white">
                            <BarChart3 className="h-5 w-5" />
                            <span>DCA Projection Results</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                              <div className="text-sm text-gray-300 dark:text-gray-300 mb-1">Total Invested</div>
                              <div className="text-2xl font-bold text-white dark:text-white">
                                {formatCurrency(projection.totalInvested)}
                              </div>
                            </div>
                            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                              <div className="text-sm text-gray-300 dark:text-gray-300 mb-1">Projected Value</div>
                              <div className="text-2xl font-bold text-blue-600">
                                {formatCurrency(projection.projectedValue)}
                              </div>
                            </div>
                          </div>

                          <div className="text-center p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                            <div className="text-sm text-gray-300 dark:text-gray-300 mb-1">Projected Return</div>
                            <div className={`text-3xl font-bold ${getReturnColor(projection.projectedReturn)}`}>
                              {formatPercentage(projection.projectedReturn)}
                            </div>
                            <div className="text-sm text-gray-300 dark:text-gray-300 mt-1">
                              Profit: {formatCurrency(projection.projectedValue - projection.totalInvested)}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <h4 className="font-medium text-white dark:text-white">Investment Summary</h4>
                            <div className="space-y-1 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-300 dark:text-gray-300">Initial Investment:</span>
                                <span className="font-medium">{formatCurrency(settings.initialInvestment)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-300 dark:text-gray-300">
                                  {settings.frequency.charAt(0).toUpperCase() + settings.frequency.slice(1)} Investment:
                                </span>
                                <span className="font-medium">{formatCurrency(settings.recurringAmount)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-300 dark:text-gray-300">Monthly Investment:</span>
                                <span className="font-medium">{formatCurrency(getFrequencyInvestment())}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-300 dark:text-gray-300">Total Contributions:</span>
                                <span className="font-medium">{settings.duration}</span>
                              </div>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-gray-700 dark:border-gray-700">
                            <div className="flex justify-between items-center mb-4">
                              <h4 className="font-medium text-white dark:text-white">Asset Breakdown</h4>
                              <Badge variant="outline">End of Period</Badge>
                            </div>

                            <div className="space-y-3">
                              {projection.assetBreakdown.map((asset) => {
                                const cryptoAsset = cryptoAssets.find((a) => a.id === asset.id)
                                if (!cryptoAsset) return null

                                return (
                                  <div key={asset.id} className="flex items-center justify-between">
                                    <div className="flex items-center space-x-2">
                                      <div
                                        className="w-3 h-3 rounded-full"
                                        style={{ backgroundColor: cryptoAsset.color }}
                                      ></div>
                                      <span className="text-sm">{cryptoAsset.name}</span>
                                    </div>
                                    <div className="text-right">
                                      <div className="text-sm font-medium">{formatCurrency(asset.value)}</div>
                                      <div className="text-xs text-gray-400 dark:text-gray-400">
                                        {asset.percentage}%
                                      </div>
                                    </div>
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        </CardContent>
                        <CardFooter className="flex justify-between border-t border-gray-700 dark:border-gray-700 pt-4">
                          <Button variant="outline" onClick={() => setShowComparison(true)}>
                            Compare Strategies
                          </Button>
                          <Button
                            className="bg-blue-600 hover:bg-blue-700"
                            onClick={() => setShowVaultComparison(true)}
                          >
                            See VP Vault Advantage
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </CardFooter>
                      </Card>

                      {/* Growth Chart */}
                      <Card className="bg-white dark:bg-gray-800 border dark:border-gray-700">
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2 text-white dark:text-white">
                            <LineChart className="h-5 w-5" />
                            <span>Projected Growth</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="h-64 relative">
                            {/* Simple chart visualization */}
                            <div className="absolute inset-0">
                              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                                {/* Invested amount line */}
                                <polyline
                                  points={`
                                    0,${100 - (projection.monthlyBreakdown[0].invested / projection.projectedValue) * 100}
                                    ${projection.monthlyBreakdown
                                      .map((point, index) => {
                                        const x = (index / (projection.monthlyBreakdown.length - 1)) * 100
                                        const y = 100 - (point.invested / projection.projectedValue) * 100
                                        return `${x},${y}`
                                      })
                                      .join(" ")}
                                  `}
                                  fill="none"
                                  stroke="#94A3B8"
                                  strokeWidth="1"
                                  strokeDasharray="2,2"
                                />

                                {/* Value line */}
                                <polyline
                                  points={`
                                    0,${100 - (projection.monthlyBreakdown[0].value / projection.projectedValue) * 100}
                                    ${projection.monthlyBreakdown
                                      .map((point, index) => {
                                        const x = (index / (projection.monthlyBreakdown.length - 1)) * 100
                                        const y = 100 - (point.value / projection.projectedValue) * 100
                                        return `${x},${y}`
                                      })
                                      .join(" ")}
                                  `}
                                  fill="none"
                                  stroke="#2563EB"
                                  strokeWidth="2"
                                />
                              </svg>

                              {/* Chart labels */}
                              <div className="absolute bottom-0 left-0 text-xs text-gray-400 dark:text-gray-400">0</div>
                              <div className="absolute bottom-0 right-0 text-xs text-gray-400 dark:text-gray-400">
                                {settings.duration} months
                              </div>
                              <div className="absolute top-0 right-0 text-xs text-gray-400 dark:text-gray-400">
                                {formatCurrency(projection.projectedValue)}
                              </div>

                              {/* Legend */}
                              <div className="absolute top-0 left-0 flex items-center space-x-4">
                                <div className="flex items-center space-x-1">
                                  <div className="w-3 h-1 bg-blue-600"></div>
                                  <span className="text-xs text-gray-400 dark:text-gray-400">Value</span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <div className="w-3 h-1 bg-gray-400 border-b border-dashed"></div>
                                  <span className="text-xs text-gray-400 dark:text-gray-400">Invested</span>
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

              {/* VP Vault Comparison */}
              {showVaultComparison && vaultProjection && (
                <Card className="border-2 border-blue-500 bg-white dark:bg-gray-800 border dark:border-gray-700">
                  <CardHeader className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
                    <div className="flex justify-between items-center">
                      <CardTitle className="flex items-center space-x-2">
                        <Wallet className="h-5 w-5" />
                        <span>VP Vault Professional Management</span>
                      </CardTitle>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-white hover:bg-white/20"
                        onClick={() => setShowVaultComparison(false)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="text-xl font-bold text-white dark:text-white mb-4">Enhance Your DCA Strategy</h3>
                        <p className="text-gray-300 dark:text-gray-300 mb-6">
                          VP Vault takes your dollar-cost averaging strategy to the next level with professional
                          management, optimized entry points, and strategic rebalancing.
                        </p>

                        <div className="space-y-4">
                          <div className="flex items-start space-x-3">
                            <div className="bg-blue-100 p-2 rounded-full mt-0.5">
                              <Shield className="h-4 w-4 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-medium text-white dark:text-white">Enhanced Security</h4>
                              <p className="text-sm text-gray-300 dark:text-gray-300">
                                Multi-signature protection with institutional-grade security
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start space-x-3">
                            <div className="bg-green-100 p-2 rounded-full mt-0.5">
                              <Zap className="h-4 w-4 text-green-600" />
                            </div>
                            <div>
                              <h4 className="font-medium text-white dark:text-white">Optimized Entry Points</h4>
                              <p className="text-sm text-gray-300 dark:text-gray-300">
                                Our algorithms find the best times to execute your DCA strategy
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start space-x-3">
                            <div className="bg-purple-100 p-2 rounded-full mt-0.5">
                              <Repeat className="h-4 w-4 text-purple-600" />
                            </div>
                            <div>
                              <h4 className="font-medium text-white dark:text-white">Strategic Rebalancing</h4>
                              <p className="text-sm text-gray-300 dark:text-gray-300">
                                Automatic portfolio rebalancing based on market conditions
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start space-x-3">
                            <div className="bg-orange-100 p-2 rounded-full mt-0.5">
                              <Lock className="h-4 w-4 text-orange-600" />
                            </div>
                            <div>
                              <h4 className="font-medium text-white dark:text-white">You Maintain Control</h4>
                              <p className="text-sm text-gray-300 dark:text-gray-300">
                                Full transparency and ability to withdraw at any time
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div className="bg-blue-50 dark:bg-blue-900 p-6 rounded-lg">
                          <h3 className="text-lg font-semibold text-white dark:text-white mb-4">
                            Performance Comparison
                          </h3>

                          <div className="space-y-4">
                            <div className="flex justify-between items-center">
                              <span className="text-gray-300 dark:text-gray-300">Your DCA Strategy</span>
                              <span className="font-medium text-white dark:text-white">
                                {formatCurrency(projection!.projectedValue)}
                              </span>
                            </div>

                            <div className="flex justify-between items-center">
                              <span className="text-gray-300 dark:text-gray-300">VP Vault Enhanced</span>
                              <span className="font-bold text-blue-600">
                                {formatCurrency(vaultProjection.projectedValue)}
                              </span>
                            </div>

                            <div className="pt-4 border-t border-gray-700 dark:border-gray-700">
                              <div className="flex justify-between items-center">
                                <span className="text-gray-300 dark:text-gray-300">Potential Advantage</span>
                                <div className="text-right">
                                  <span className="font-bold text-green-600">
                                    +{formatCurrency(vaultProjection.projectedValue - projection!.projectedValue)}
                                  </span>
                                  <div className="text-xs text-green-600">
                                    ({formatPercentage(vaultProjection.projectedValue / projection!.projectedValue - 1)}{" "}
                                    better)
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="h-48 relative">
                          {/* Simple comparison chart */}
                          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            {/* Regular DCA line */}
                            <polyline
                              points={`
                                0,100
                                ${projection!.monthlyBreakdown
                                  .map((point, index) => {
                                    const x = (index / (projection!.monthlyBreakdown.length - 1)) * 100
                                    const y = 100 - (point.value / vaultProjection.projectedValue) * 100
                                    return `${x},${y}`
                                  })
                                  .join(" ")}
                              `}
                              fill="none"
                              stroke="#94A3B8"
                              strokeWidth="2"
                            />

                            {/* VP Vault line */}
                            <polyline
                              points={`
                                0,100
                                ${vaultProjection.monthlyBreakdown
                                  .map((point, index) => {
                                    const x = (index / (vaultProjection.monthlyBreakdown.length - 1)) * 100
                                    const y = 100 - (point.value / vaultProjection.projectedValue) * 100
                                    return `${x},${y}`
                                  })
                                  .join(" ")}
                              `}
                              fill="none"
                              stroke="#2563EB"
                              strokeWidth="2"
                            />
                          </svg>

                          {/* Legend */}
                          <div className="absolute bottom-0 left-0 flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                              <div className="w-3 h-1 bg-blue-600"></div>
                              <span className="text-xs text-gray-400 dark:text-gray-400">VP Vault</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <div className="w-3 h-1 bg-gray-400"></div>
                              <span className="text-xs text-gray-400 dark:text-gray-400">Self-Managed</span>
                            </div>
                          </div>
                        </div>

                        <Button className="w-full bg-blue-600 hover:bg-blue-700">
                          Get Started with VP Vault
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Strategy Comparison */}
              {showComparison && lumpSumProjection && (
                <Card className="bg-white dark:bg-gray-800 border dark:border-gray-700">
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <CardTitle className="flex items-center space-x-2 text-white dark:text-white">
                        <BarChart3 className="h-5 w-5" />
                        <span>Strategy Comparison</span>
                      </CardTitle>
                      <Button variant="ghost" size="sm" onClick={() => setShowComparison(false)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h3 className="text-lg font-semibold text-white dark:text-white mb-4">
                          DCA vs. Lump Sum Investment
                        </h3>

                        <div className="space-y-6">
                          <div className="p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                            <h4 className="font-medium text-white dark:text-white mb-2">Dollar-Cost Averaging</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-gray-300 dark:text-gray-300">Projected Value:</span>
                                <span className="font-medium">{formatCurrency(projection!.projectedValue)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-300 dark:text-gray-300">Return:</span>
                                <span className={`font-medium ${getReturnColor(projection!.projectedReturn)}`}>
                                  {formatPercentage(projection!.projectedReturn)}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-300 dark:text-gray-300">Risk Level:</span>
                                <Badge variant="outline" className="bg-blue-50 dark:bg-blue-900">
                                  Medium
                                </Badge>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <h4 className="font-medium text-white dark:text-white mb-2">Lump Sum Investment</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-gray-300 dark:text-gray-300">Projected Value:</span>
                                <span className="font-medium">{formatCurrency(lumpSumProjection.projectedValue)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-300 dark:text-gray-300">Return:</span>
                                <span className={`font-medium ${getReturnColor(lumpSumProjection.projectedReturn)}`}>
                                  {formatPercentage(lumpSumProjection.projectedReturn)}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-300 dark:text-gray-300">Risk Level:</span>
                                <Badge variant="outline" className="bg-gray-50 dark:bg-gray-700">
                                  High
                                </Badge>
                              </div>
                            </div>
                          </div>

                          <div className="p-4 border border-blue-200 rounded-lg">
                            <h4 className="font-medium text-blue-600 mb-2">VP Vault Enhanced DCA</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-gray-300 dark:text-gray-300">Projected Value:</span>
                                <span className="font-medium text-blue-600">
                                  {formatCurrency(vaultProjection!.projectedValue)}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-300 dark:text-gray-300">Return:</span>
                                <span className={`font-medium ${getReturnColor(vaultProjection!.projectedReturn)}`}>
                                  {formatPercentage(vaultProjection!.projectedReturn)}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-300 dark:text-gray-300">Risk Level:</span>
                                <Badge variant="outline" className="bg-blue-50 dark:bg-blue-900">
                                  Medium-Low
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <h3 className="text-lg font-semibold text-white dark:text-white">Strategy Benefits</h3>

                        <div className="space-y-4">
                          <div className="flex items-start space-x-3">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                            <div>
                              <h4 className="font-medium text-white dark:text-white">DCA Reduces Timing Risk</h4>
                              <p className="text-sm text-gray-300 dark:text-gray-300">
                                By spreading investments over time, you avoid the risk of investing all your money at a
                                market peak.
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start space-x-3">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                            <div>
                              <h4 className="font-medium text-white dark:text-white">Emotional Discipline</h4>
                              <p className="text-sm text-gray-300 dark:text-gray-300">
                                DCA creates a systematic approach that removes emotional decision-making from investing.
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start space-x-3">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                            <div>
                              <h4 className="font-medium text-white dark:text-white">Volatility Advantage</h4>
                              <p className="text-sm text-gray-300 dark:text-gray-300">
                                In volatile markets, DCA allows you to purchase more assets when prices are lower.
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start space-x-3">
                            <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
                            <div>
                              <h4 className="font-medium text-white dark:text-white">Lump Sum Consideration</h4>
                              <p className="text-sm text-gray-300 dark:text-gray-300">
                                In strongly bullish markets, lump sum investing may outperform DCA, but with higher
                                risk.
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                          <h4 className="font-medium text-blue-600 mb-2">VP Vault Advantage</h4>
                          <p className="text-sm text-gray-300 dark:text-gray-300 mb-4">
                            VP Vault combines the benefits of DCA with professional management to optimize entry points
                            and asset allocation, potentially enhancing returns while reducing risk.
                          </p>
                          <Button className="w-full bg-blue-600 hover:bg-blue-700">Learn More About VP Vault</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="comparison" className="space-y-8">
              <Card className="bg-white dark:bg-gray-800 border dark:border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white dark:text-white">Investment Strategy Comparison</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[600px]">
                      <thead>
                        <tr className="border-b border-gray-700 dark:border-gray-700">
                          <th className="text-left py-3 px-4 text-white dark:text-white">Strategy</th>
                          <th className="text-left py-3 px-4 text-white dark:text-white">Description</th>
                          <th className="text-left py-3 px-4 text-white dark:text-white">Risk Level</th>
                          <th className="text-left py-3 px-4 text-white dark:text-white">Best For</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-700 dark:border-gray-700">
                          <td className="py-4 px-4 font-medium text-white dark:text-white">Dollar-Cost Averaging</td>
                          <td className="py-4 px-4 text-gray-300 dark:text-gray-300">
                            Investing a fixed amount at regular intervals
                          </td>
                          <td className="py-4 px-4">
                            <Badge className="bg-blue-100 text-blue-600 dark:bg-blue-900">Medium</Badge>
                          </td>
                          <td className="py-4 px-4 text-gray-300 dark:text-gray-300">
                            Long-term investors, volatile markets
                          </td>
                        </tr>
                        <tr className="border-b border-gray-700 dark:border-gray-700">
                          <td className="py-4 px-4 font-medium text-white dark:text-white">Lump Sum</td>
                          <td className="py-4 px-4 text-gray-300 dark:text-gray-300">Investing all capital at once</td>
                          <td className="py-4 px-4">
                            <Badge className="bg-red-100 text-red-600 dark:bg-red-900">High</Badge>
                          </td>
                          <td className="py-4 px-4 text-gray-300 dark:text-gray-300">
                            Strong bull markets, high conviction
                          </td>
                        </tr>
                        <tr className="border-b border-gray-700 dark:border-gray-700">
                          <td className="py-4 px-4 font-medium text-white dark:text-white">Value Averaging</td>
                          <td className="py-4 px-4 text-gray-300 dark:text-gray-300">
                            Adjusting contributions to hit target growth
                          </td>
                          <td className="py-4 px-4">
                            <Badge className="bg-yellow-100 text-yellow-600 dark:bg-yellow-900">Medium-High</Badge>
                          </td>
                          <td className="py-4 px-4 text-gray-300 dark:text-gray-300">
                            Experienced investors, active management
                          </td>
                        </tr>
                        <tr>
                          <td className="py-4 px-4 font-medium text-blue-600">VP Vault Enhanced DCA</td>
                          <td className="py-4 px-4 text-gray-300 dark:text-gray-300">
                            Professionally managed DCA with optimized entry points
                          </td>
                          <td className="py-4 px-4">
                            <Badge className="bg-green-100 text-green-600 dark:bg-green-900">Medium-Low</Badge>
                          </td>
                          <td className="py-4 px-4 text-gray-300 dark:text-gray-300">
                            All investors seeking optimal risk-adjusted returns
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-8">
                <Card className="bg-white dark:bg-gray-800 border dark:border-gray-700">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-white dark:text-white">
                      <TrendingUp className="h-5 w-5" />
                      <span>DCA Performance in Different Markets</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="p-4 bg-green-50 dark:bg-green-900 rounded-lg">
                        <h4 className="font-medium text-white dark:text-white mb-2">Bull Markets</h4>
                        <p className="text-sm text-gray-300 dark:text-gray-300 mb-4">
                          In strong bull markets, lump sum investing often outperforms DCA because markets trend upward.
                          However, DCA still provides good returns with lower risk.
                        </p>
                        <div className="flex items-center space-x-2">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: "70%" }}></div>
                          </div>
                          <span className="text-xs text-gray-400 dark:text-gray-400">70% effective</span>
                        </div>
                      </div>

                      <div className="p-4 bg-red-50 dark:bg-red-900 rounded-lg">
                        <h4 className="font-medium text-white dark:text-white mb-2">Bear Markets</h4>
                        <p className="text-sm text-gray-300 dark:text-gray-300 mb-4">
                          DCA significantly outperforms lump sum investing in bear markets by allowing you to buy more
                          assets at lower prices as the market declines.
                        </p>
                        <div className="flex items-center space-x-2">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: "95%" }}></div>
                          </div>
                          <span className="text-xs text-gray-400 dark:text-gray-400">95% effective</span>
                        </div>
                      </div>

                      <div className="p-4 bg-yellow-50 dark:bg-yellow-900 rounded-lg">
                        <h4 className="font-medium text-white dark:text-white mb-2">Sideways/Volatile Markets</h4>
                        <p className="text-sm text-gray-300 dark:text-gray-300 mb-4">
                          DCA excels in sideways or highly volatile markets by capturing price swings and reducing the
                          impact of short-term volatility.
                        </p>
                        <div className="flex items-center space-x-2">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: "90%" }}></div>
                          </div>
                          <span className="text-xs text-gray-400 dark:text-gray-400">90% effective</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white dark:bg-gray-800 border dark:border-gray-700">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-white dark:text-white">
                      <Shield className="h-5 w-5" />
                      <span>VP Vault Enhanced DCA</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <p className="text-gray-300 dark:text-gray-300">
                        VP Vault takes the proven DCA strategy and enhances it with professional management and advanced
                        techniques to optimize your cryptocurrency investments.
                      </p>

                      <div className="space-y-4">
                        <div className="flex items-start space-x-3">
                          <div className="bg-blue-100 p-2 rounded-full mt-0.5">
                            <TrendingUp className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-white dark:text-white">Market Timing Optimization</h4>
                            <p className="text-sm text-gray-300 dark:text-gray-300">
                              Our algorithms identify optimal entry points within your DCA schedule
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start space-x-3">
                          <div className="bg-green-100 p-2 rounded-full mt-0.5">
                            <PieChart className="h-4 w-4 text-green-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-white dark:text-white">Dynamic Asset Allocation</h4>
                            <p className="text-sm text-gray-300 dark:text-gray-300">
                              Adjusts your portfolio mix based on market conditions and opportunities
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start space-x-3">
                          <div className="bg-purple-100 p-2 rounded-full mt-0.5">
                            <RefreshCw className="h-4 w-4 text-purple-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-white dark:text-white">Strategic Rebalancing</h4>
                            <p className="text-sm text-gray-300 dark:text-gray-300">
                              Automatically rebalances your portfolio to maintain optimal risk/reward
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                        <h4 className="font-medium text-blue-600 mb-2">Performance Enhancement</h4>
                        <p className="text-sm text-gray-300 dark:text-gray-300 mb-4">
                          VP Vault's enhanced DCA strategy has historically outperformed standard DCA by 15-25% while
                          reducing volatility by up to 30%.
                        </p>
                        <Button className="w-full bg-blue-600 hover:bg-blue-700">
                          Get Started with VP Vault
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="education" className="space-y-8">
              <Card className="bg-white dark:bg-gray-800 border dark:border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white dark:text-white">What is Dollar-Cost Averaging (DCA)?</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <p className="text-gray-300 dark:text-gray-300">
                      Dollar-Cost Averaging (DCA) is an investment strategy where you invest a fixed amount of money at
                      regular intervals, regardless of the market price of the asset. The goal is to reduce the impact
                      of volatility on your investment by averaging out the purchase price over time.
                    </p>

                    <h4 className="font-medium text-white dark:text-white">Key Benefits of DCA</h4>
                    <ul className="list-disc list-inside space-y-2 text-gray-300 dark:text-gray-300">
                      <li>Reduces the risk of investing a large sum at the wrong time.</li>
                      <li>Removes the emotional aspect of investing by automating the process.</li>
                      <li>Can lead to better average returns in volatile markets.</li>
                    </ul>

                    <h4 className="font-medium text-white dark:text-white">How DCA Works</h4>
                    <p className="text-gray-300 dark:text-gray-300">
                      With DCA, you decide on an amount to invest (e.g., $100 per month) and a schedule (e.g., monthly).
                      You then invest that amount at each scheduled interval, regardless of whether the asset's price is
                      high or low. Over time, this can result in a lower average cost per share than if you had invested
                      a lump sum at the beginning.
                    </p>

                    <h4 className="font-medium text-white dark:text-white">Example</h4>
                    <p className="text-gray-300 dark:text-gray-300">
                      Let's say you want to invest in Bitcoin and decide to use DCA. You invest $500 every month for six
                      months. In some months, you'll buy more Bitcoin when the price is low, and in other months, you'll
                      buy less when the price is high. Over time, your average cost per Bitcoin will likely be lower
                      than if you had invested $3000 all at once.
                    </p>

                    <h4 className="font-medium text-white dark:text-white">Is DCA Right for You?</h4>
                    <p className="text-gray-300 dark:text-gray-300">DCA is a good strategy for investors who:</p>
                    <ul className="list-disc list-inside space-y-2 text-gray-300 dark:text-gray-300">
                      <li>Are new to investing and want to reduce risk.</li>
                      <li>Don't have a large sum of money to invest all at once.</li>
                      <li>
                        Believe in the long-term potential of an asset but are concerned about short-term volatility.
                      </li>
                    </ul>

                    <h4 className="font-medium text-white dark:text-white">Potential Drawbacks</h4>
                    <p className="text-gray-300 dark:text-gray-300">
                      While DCA has many benefits, it's not without its drawbacks:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-gray-300 dark:text-gray-300">
                      <li>In a consistently rising market, a lump sum investment may outperform DCA.</li>
                      <li>DCA requires discipline and consistency over time.</li>
                    </ul>

                    <h4 className="font-medium text-white dark:text-white">Conclusion</h4>
                    <p className="text-gray-300 dark:text-gray-300">
                      Dollar-Cost Averaging is a valuable tool for managing risk and building wealth over time. By
                      investing consistently, you can reduce the impact of market volatility and potentially achieve
                      better long-term returns.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </FluidContainer>
      </div>

      {/* Footer */}
      <footer className="bg-gray-100 py-12 border-t border-gray-700 dark:border-gray-700">
        <FluidContainer>
          <div className="text-center text-gray-400 dark:text-gray-400">
            <p className="text-sm">© {new Date().getFullYear()} VP Investments. All rights reserved.</p>
            <p className="text-xs mt-4">
              Disclaimer: Investing in cryptocurrencies involves risk of loss. Past performance is not indicative of
              future results. Consult with a financial advisor before making any investment decisions.
            </p>
          </div>
        </FluidContainer>
      </footer>
    </div>
  )
}
