"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useToast } from "@/components/ui/use-toast"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Wallet,
  BarChart3,
  Users,
  Plus,
  Download,
  FileText,
  Activity,
  Target,
  Award,
  Clock,
  Shield,
  CheckCircle,
  AlertCircle,
} from "lucide-react"
import KYCForm from "@/components/KYCForm"
import AddTransactionModal from "@/components/portfolio/AddTransactionModal"

interface Transaction {
  id: string
  symbol: string
  type: "buy" | "sell"
  quantity: number
  price: number
  date: string
  total: number
}

interface Asset {
  symbol: string
  name: string
  holdings: number
  avgBuyPrice: number
  currentPrice: number
  value: number
  profitLoss: number
  profitLossPercent: number
  change24h: number
  change7d: number
  allocation: number
}

interface PortfolioData {
  totalValue: number
  totalCost: number
  totalProfitLoss: number
  totalProfitLossPercent: number
  dayChange: number
  dayChangePercent: number
  assets: Asset[]
  transactions: Transaction[]
}

interface DashboardUser {
  id: string
  email: string
  name?: string
  avatarUrl?: string
  kycStatus?: "not_started" | "pending" | "approved" | "rejected"
  isAdmin?: boolean
  createdAt?: string
  investmentExperience?: string
  riskTolerance?: string
}

interface DashboardClientProps {
  user: DashboardUser
}

interface ReferralStats {
  totalReferrals: number
  activeReferrals: number
  totalEarnings: number
  pendingEarnings: number
  conversionRate: number
  tier: string
  nextTierProgress: number
}

interface WalletData {
  id: string
  name: string
  type: "custody" | "multisig" | "mpc"
  balance: number
  currency: string
  status: "active" | "pending" | "locked"
  lastActivity: string
}

interface TradingData {
  totalTrades: number
  successRate: number
  totalPnL: number
  bestTrade: number
  worstTrade: number
  avgTradeSize: number
}

export default function DashboardClient() {
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("overview")
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null)
  const [loading, setLoading] = useState(true)
  const [showAddTransaction, setShowAddTransaction] = useState(false)
  const [analyticsData, setAnalyticsData] = useState<any>(null)
  const [loadingAnalytics, setLoadingAnalytics] = useState(false)

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }
  }, [user, router])

  // Load portfolio data
  useEffect(() => {
    if (!user?.id) return

    const loadPortfolioData = async () => {
      try {
        setLoading(true)
        const response = await fetch(`/api/portfolio?userId=${user.id}`)
        const data = await response.json()

        if (response.ok) {
          setPortfolioData(data)
        } else {
          setPortfolioData({
            totalValue: 0,
            totalCost: 0,
            totalProfitLoss: 0,
            totalProfitLossPercent: 0,
            dayChange: 0,
            dayChangePercent: 0,
            assets: [],
            transactions: [],
          })
        }
      } catch (error) {
        console.error("Error loading portfolio:", error)
        setPortfolioData({
          totalValue: 0,
          totalCost: 0,
          totalProfitLoss: 0,
          totalProfitLossPercent: 0,
          dayChange: 0,
          dayChangePercent: 0,
          assets: [],
          transactions: [],
        })
      } finally {
        setLoading(false)
      }
    }

    loadPortfolioData()
  }, [user?.id])

  const handleTransactionAdded = () => {
    setShowAddTransaction(false)
    // Reload portfolio data
    if (user?.id) {
      const loadData = async () => {
        const response = await fetch(`/api/portfolio?userId=${user.id}`)
        if (response.ok) {
          const data = await response.json()
          setPortfolioData(data)
        }
      }
      loadData()
    }
    toast({
      title: "Success",
      description: "Transaction added successfully",
    })
  }

  const handleExportReport = () => {
    if (!portfolioData) return

    try {
      // Create comprehensive portfolio report
      const reportData = {
        generatedAt: new Date().toISOString(),
        user: {
          email: user?.email,
          id: user?.id,
        },
        summary: {
          totalValue: portfolioData.totalValue,
          totalCost: portfolioData.totalCost,
          totalProfitLoss: portfolioData.totalProfitLoss,
          totalProfitLossPercent: portfolioData.totalProfitLossPercent,
          dayChange: portfolioData.dayChange,
          dayChangePercent: portfolioData.dayChangePercent,
        },
        assets: portfolioData.assets,
        transactions: portfolioData.transactions,
      }

      // Create CSV content for assets
      const assetsCsvContent = [
        [
          "Symbol",
          "Name",
          "Holdings",
          "Avg Buy Price",
          "Current Price",
          "Value",
          "Profit/Loss",
          "Profit/Loss %",
          "24h Change",
          "Allocation %",
        ],
        ...portfolioData.assets.map((asset) => [
          asset.symbol,
          asset.name,
          asset.holdings.toString(),
          asset.avgBuyPrice.toFixed(2),
          asset.currentPrice.toFixed(2),
          asset.value.toFixed(2),
          asset.profitLoss.toFixed(2),
          asset.profitLossPercent.toFixed(2),
          asset.change24h.toFixed(2),
          asset.allocation.toFixed(2),
        ]),
      ]
        .map((row) => row.join(","))
        .join("\n")

      // Create CSV content for transactions
      const transactionsCsvContent = [
        ["Date", "Symbol", "Type", "Quantity", "Price", "Total"],
        ...portfolioData.transactions.map((transaction) => [
          transaction.date,
          transaction.symbol,
          transaction.type,
          transaction.quantity.toString(),
          transaction.price.toFixed(2),
          transaction.total.toFixed(2),
        ]),
      ]
        .map((row) => row.join(","))
        .join("\n")

      // Create and download assets report
      const assetsBlob = new Blob([assetsCsvContent], { type: "text/csv" })
      const assetsUrl = URL.createObjectURL(assetsBlob)
      const assetsLink = document.createElement("a")
      assetsLink.href = assetsUrl
      assetsLink.download = `portfolio-assets-${new Date().toISOString().split("T")[0]}.csv`
      assetsLink.click()
      URL.revokeObjectURL(assetsUrl)

      // Create and download transactions report
      const transactionsBlob = new Blob([transactionsCsvContent], { type: "text/csv" })
      const transactionsUrl = URL.createObjectURL(transactionsBlob)
      const transactionsLink = document.createElement("a")
      transactionsLink.href = transactionsUrl
      transactionsLink.download = `portfolio-transactions-${new Date().toISOString().split("T")[0]}.csv`
      transactionsLink.click()
      URL.revokeObjectURL(transactionsUrl)

      // Create and download JSON report
      const jsonBlob = new Blob([JSON.stringify(reportData, null, 2)], { type: "application/json" })
      const jsonUrl = URL.createObjectURL(jsonBlob)
      const jsonLink = document.createElement("a")
      jsonLink.href = jsonUrl
      jsonLink.download = `portfolio-report-${new Date().toISOString().split("T")[0]}.json`
      jsonLink.click()
      URL.revokeObjectURL(jsonUrl)

      toast({
        title: "Reports Exported",
        description: "Portfolio reports have been downloaded successfully",
      })
    } catch (error) {
      console.error("Error exporting report:", error)
      toast({
        title: "Export Error",
        description: "Failed to export portfolio reports",
        variant: "destructive",
      })
    }
  }

  const handleAnalytics = async () => {
    if (!portfolioData) return

    try {
      setLoadingAnalytics(true)

      // Calculate advanced analytics
      const analytics = {
        performance: {
          totalReturn: portfolioData.totalProfitLoss,
          totalReturnPercent: portfolioData.totalProfitLossPercent,
          dayChange: portfolioData.dayChange,
          dayChangePercent: portfolioData.dayChangePercent,
          sharpeRatio: calculateSharpeRatio(portfolioData),
          volatility: calculateVolatility(portfolioData),
        },
        diversification: {
          assetCount: portfolioData.assets.length,
          concentrationRisk: calculateConcentrationRisk(portfolioData.assets),
          topHolding: portfolioData.assets.reduce(
            (max, asset) => (asset.allocation > (max?.allocation || 0) ? asset : max),
            null,
          ),
        },
        riskMetrics: {
          valueAtRisk: calculateVaR(portfolioData),
          maxDrawdown: calculateMaxDrawdown(portfolioData),
          beta: calculateBeta(portfolioData),
        },
        tradingActivity: {
          totalTransactions: portfolioData.transactions.length,
          buyTransactions: portfolioData.transactions.filter((t) => t.type === "buy").length,
          sellTransactions: portfolioData.transactions.filter((t) => t.type === "sell").length,
          avgTransactionSize:
            portfolioData.transactions.reduce((sum, t) => sum + t.total, 0) / portfolioData.transactions.length || 0,
        },
        recommendations: generateRecommendations(portfolioData),
      }

      setAnalyticsData(analytics)
      toast({
        title: "Analytics Generated",
        description: "Portfolio analytics have been calculated successfully",
      })
    } catch (error) {
      console.error("Error generating analytics:", error)
      toast({
        title: "Analytics Error",
        description: "Failed to generate portfolio analytics",
        variant: "destructive",
      })
    } finally {
      setLoadingAnalytics(false)
    }
  }

  // Helper functions for analytics calculations
  const calculateSharpeRatio = (data: PortfolioData): number => {
    // Simplified Sharpe ratio calculation
    const riskFreeRate = 0.02 // 2% risk-free rate
    const excessReturn = data.totalProfitLossPercent / 100 - riskFreeRate
    const volatility = Math.abs(data.dayChangePercent / 100) * Math.sqrt(365) // Annualized volatility
    return volatility > 0 ? excessReturn / volatility : 0
  }

  const calculateVolatility = (data: PortfolioData): number => {
    // Simplified volatility calculation based on day change
    return (Math.abs(data.dayChangePercent) * Math.sqrt(365)) / 100
  }

  const calculateConcentrationRisk = (assets: Asset[]): number => {
    // Calculate Herfindahl-Hirschman Index
    return assets.reduce((sum, asset) => sum + Math.pow(asset.allocation / 100, 2), 0)
  }

  const calculateVaR = (data: PortfolioData): number => {
    // Simplified 95% VaR calculation
    const volatility = calculateVolatility(data)
    return data.totalValue * volatility * 1.645 // 95% confidence level
  }

  const calculateMaxDrawdown = (data: PortfolioData): number => {
    // Simplified max drawdown based on current loss
    return Math.min(0, data.totalProfitLoss)
  }

  const calculateBeta = (data: PortfolioData): number => {
    // Simplified beta calculation (assuming market correlation)
    return 1.2 // Placeholder - would need market data for real calculation
  }

  const generateRecommendations = (data: PortfolioData): string[] => {
    const recommendations = []

    if (data.assets.length < 5) {
      recommendations.push("Consider diversifying your portfolio with more assets")
    }

    const concentrationRisk = calculateConcentrationRisk(data.assets)
    if (concentrationRisk > 0.25) {
      recommendations.push("Your portfolio is highly concentrated - consider rebalancing")
    }

    if (data.totalProfitLossPercent < -10) {
      recommendations.push("Consider reviewing your investment strategy due to significant losses")
    }

    if (data.transactions.length < 5) {
      recommendations.push("Consider dollar-cost averaging with regular transactions")
    }

    return recommendations
  }

  if (!user) {
    return null
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
          <p className="text-slate-300">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xl">{user.email?.[0]?.toUpperCase()}</span>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">
              Welcome back, {user.isAdmin ? "VP Investments Admin" : "Investor"}!
            </h1>
            <p className="text-slate-400">{user.email}</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white/10 backdrop-blur-md border border-white/20 p-1 rounded-xl">
            <TabsTrigger
              value="overview"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-600 data-[state=active]:text-white text-slate-300"
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger
              value="portfolio"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-600 data-[state=active]:text-white text-slate-300"
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              Portfolio
            </TabsTrigger>
            <TabsTrigger
              value="wallets"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-600 data-[state=active]:text-white text-slate-300"
            >
              <Wallet className="h-4 w-4 mr-2" />
              Wallets
            </TabsTrigger>
            <TabsTrigger
              value="trading"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-600 data-[state=active]:text-white text-slate-300"
            >
              <Activity className="h-4 w-4 mr-2" />
              Trading
            </TabsTrigger>
            <TabsTrigger
              value="referrals"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-600 data-[state=active]:text-white text-slate-300"
            >
              <Users className="h-4 w-4 mr-2" />
              Referrals
            </TabsTrigger>
            <TabsTrigger
              value="analysis"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-600 data-[state=active]:text-white text-slate-300"
            >
              <Target className="h-4 w-4 mr-2" />
              Analysis
            </TabsTrigger>
            <TabsTrigger
              value="support"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-600 data-[state=active]:text-white text-slate-300"
            >
              <Shield className="h-4 w-4 mr-2" />
              Support
            </TabsTrigger>
            <TabsTrigger
              value="kyc"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-600 data-[state=active]:text-white text-slate-300"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              KYC
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-300 flex items-center">
                    <DollarSign className="h-4 w-4 mr-2 text-green-400" />
                    Total Portfolio
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
                    $
                    {portfolioData?.totalValue.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }) || "0.00"}
                  </div>
                  <p
                    className={`text-sm ${(portfolioData?.dayChangePercent || 0) >= 0 ? "text-green-400" : "text-red-400"}`}
                  >
                    {(portfolioData?.dayChangePercent || 0) >= 0 ? "+" : ""}
                    {portfolioData?.dayChangePercent.toFixed(2) || "0.00"}% today
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-300 flex items-center">
                    <Wallet className="h-4 w-4 mr-2 text-purple-400" />
                    Active Wallets
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                    2
                  </div>
                  <p className="text-sm text-slate-400">${portfolioData?.totalValue.toLocaleString() || "0"} total</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-300 flex items-center">
                    <TrendingUp className="h-4 w-4 mr-2 text-orange-400" />
                    Trading P&L
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                    $
                    {portfolioData?.totalProfitLoss.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }) || "0.00"}
                  </div>
                  <p
                    className={`text-sm ${(portfolioData?.totalProfitLossPercent || 0) >= 0 ? "text-green-400" : "text-red-400"}`}
                  >
                    {(portfolioData?.totalProfitLossPercent || 0) >= 0 ? "+" : ""}
                    {portfolioData?.totalProfitLossPercent.toFixed(2) || "0.00"}% success rate
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-300 flex items-center">
                    <Users className="h-4 w-4 mr-2 text-yellow-400" />
                    Referral Earnings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                    $2,450.5
                  </div>
                  <p className="text-sm text-slate-400">15 refs 1m</p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Activity className="h-5 w-5 mr-2 text-yellow-400" />
                  Quick Actions
                </CardTitle>
                <p className="text-slate-400">Access your most used features instantly</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Button
                    className="h-16 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white border-0"
                    onClick={() => setActiveTab("portfolio")}
                  >
                    <Clock className="h-6 w-6 mr-2" />
                    Portfolio
                  </Button>
                  <Button
                    className="h-16 bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white border-0"
                    onClick={() => setActiveTab("trading")}
                  >
                    <TrendingUp className="h-6 w-6 mr-2" />
                    Trading
                  </Button>
                  <Button
                    className="h-16 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white border-0"
                    onClick={() => router.push("/vp-vault")}
                  >
                    <Shield className="h-6 w-6 mr-2" />
                    VP Vault
                  </Button>
                  <Button
                    className="h-16 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white border-0"
                    onClick={() => setActiveTab("analysis")}
                  >
                    <BarChart3 className="h-6 w-6 mr-2" />
                    AI Analysis
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Activity className="h-5 w-5 mr-2 text-blue-400" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-white/5">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <TrendingUp className="h-4 w-4 text-green-400" />
                    <div className="flex-1">
                      <p className="text-white font-medium">Executed BTC buy order</p>
                      <p className="text-slate-400 text-sm">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 rounded-lg bg-white/5">
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <Wallet className="h-4 w-4 text-blue-400" />
                    <div className="flex-1">
                      <p className="text-white font-medium">Wallet transaction completed</p>
                      <p className="text-slate-400 text-sm">4 hours ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            {/* Portfolio Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Portfolio Management</h2>
                <div className="flex items-center space-x-4">
                  <div className="text-3xl font-bold text-white">
                    $
                    {portfolioData?.totalValue.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }) || "0.00"}
                  </div>
                  <div
                    className={`flex items-center space-x-1 ${(portfolioData?.dayChange || 0) >= 0 ? "text-green-400" : "text-red-400"}`}
                  >
                    {(portfolioData?.dayChange || 0) >= 0 ? (
                      <TrendingUp className="h-5 w-5" />
                    ) : (
                      <TrendingDown className="h-5 w-5" />
                    )}
                    <span className="font-semibold">
                      $
                      {Math.abs(portfolioData?.dayChange || 0).toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                    <span className="font-semibold">
                      ({(portfolioData?.dayChangePercent || 0) >= 0 ? "+" : ""}
                      {portfolioData?.dayChangePercent.toFixed(2) || "0.00"}%)
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  onClick={handleExportReport}
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
                <Button
                  variant="outline"
                  onClick={handleAnalytics}
                  disabled={loadingAnalytics}
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  {loadingAnalytics ? "Generating..." : "Analytics"}
                </Button>
                <Button
                  onClick={() => setShowAddTransaction(true)}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white border-0"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Transaction
                </Button>
              </div>
            </div>

            {/* Portfolio Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-300 flex items-center">
                    <DollarSign className="h-4 w-4 mr-2" />
                    All Time Profit
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div
                    className={`text-2xl font-bold ${(portfolioData?.totalProfitLoss || 0) >= 0 ? "text-green-400" : "text-red-400"}`}
                  >
                    {(portfolioData?.totalProfitLoss || 0) >= 0 ? "+" : ""}$
                    {portfolioData?.totalProfitLoss.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }) || "0.00"}
                  </div>
                  <p
                    className={`text-sm ${(portfolioData?.totalProfitLossPercent || 0) >= 0 ? "text-green-400" : "text-red-400"}`}
                  >
                    {(portfolioData?.totalProfitLossPercent || 0) >= 0 ? "+" : ""}
                    {portfolioData?.totalProfitLossPercent.toFixed(2) || "0.00"}%
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-300 flex items-center">
                    <Target className="h-4 w-4 mr-2" />
                    Cost Basis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">
                    $
                    {portfolioData?.totalCost.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }) || "0.00"}
                  </div>
                  <p className="text-sm text-slate-400">Total invested</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-300 flex items-center">
                    <Award className="h-4 w-4 mr-2" />
                    Best Performer
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {portfolioData?.assets.length ? (
                    <>
                      <div className="text-lg font-bold text-white">
                        {portfolioData.assets.reduce(
                          (best, asset) =>
                            asset.profitLossPercent > (best?.profitLossPercent || Number.NEGATIVE_INFINITY)
                              ? asset
                              : best,
                          null,
                        )?.symbol || "N/A"}
                      </div>
                      <p className="text-sm text-green-400">
                        +
                        {portfolioData.assets
                          .reduce(
                            (best, asset) =>
                              asset.profitLossPercent > (best?.profitLossPercent || Number.NEGATIVE_INFINITY)
                                ? asset
                                : best,
                            null,
                          )
                          ?.profitLossPercent.toFixed(2) || "0.00"}
                        %
                      </p>
                    </>
                  ) : (
                    <div className="text-lg text-slate-500">No assets</div>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-slate-300 flex items-center">
                    <TrendingDown className="h-4 w-4 mr-2" />
                    Total Assets
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">{portfolioData?.assets.length || 0}</div>
                  <p className="text-sm text-slate-400">{portfolioData?.transactions.length || 0} transactions</p>
                </CardContent>
              </Card>
            </div>

            {/* Assets Table */}
            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Portfolio Assets</CardTitle>
              </CardHeader>
              <CardContent>
                {portfolioData?.assets.length ? (
                  <Table>
                    <TableHeader>
                      <TableRow className="border-white/20">
                        <TableHead className="text-slate-300">Asset</TableHead>
                        <TableHead className="text-slate-300 text-right">Holdings</TableHead>
                        <TableHead className="text-slate-300 text-right">Avg Price</TableHead>
                        <TableHead className="text-slate-300 text-right">Current Price</TableHead>
                        <TableHead className="text-slate-300 text-right">Value</TableHead>
                        <TableHead className="text-slate-300 text-right">P&L</TableHead>
                        <TableHead className="text-slate-300 text-right">24h Change</TableHead>
                        <TableHead className="text-slate-300 text-right">Allocation</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {portfolioData.assets.map((asset) => (
                        <TableRow key={asset.symbol} className="border-white/10">
                          <TableCell className="text-white font-medium">
                            <div>
                              <div className="font-bold">{asset.symbol}</div>
                              <div className="text-sm text-slate-400">{asset.name}</div>
                            </div>
                          </TableCell>
                          <TableCell className="text-white text-right">{asset.holdings.toFixed(6)}</TableCell>
                          <TableCell className="text-white text-right">${asset.avgBuyPrice.toFixed(2)}</TableCell>
                          <TableCell className="text-white text-right">${asset.currentPrice.toFixed(2)}</TableCell>
                          <TableCell className="text-white text-right">${asset.value.toLocaleString()}</TableCell>
                          <TableCell
                            className={`text-right ${asset.profitLoss >= 0 ? "text-green-400" : "text-red-400"}`}
                          >
                            {asset.profitLoss >= 0 ? "+" : ""}${asset.profitLoss.toFixed(2)}
                            <div className="text-sm">
                              ({asset.profitLoss >= 0 ? "+" : ""}
                              {asset.profitLossPercent.toFixed(2)}%)
                            </div>
                          </TableCell>
                          <TableCell
                            className={`text-right ${asset.change24h >= 0 ? "text-green-400" : "text-red-400"}`}
                          >
                            {asset.change24h >= 0 ? "+" : ""}
                            {asset.change24h.toFixed(2)}%
                          </TableCell>
                          <TableCell className="text-white text-right">{asset.allocation.toFixed(1)}%</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-slate-400 mb-4">No assets in your portfolio yet</p>
                    <Button
                      onClick={() => setShowAddTransaction(true)}
                      className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white border-0"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Your First Transaction
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Analytics Results */}
            {analyticsData && (
              <Card className="bg-white/10 backdrop-blur-md border border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Portfolio Analytics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Performance Metrics */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Performance Metrics</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-white/5 p-4 rounded-lg">
                        <div className="text-sm text-slate-400">Sharpe Ratio</div>
                        <div className="text-xl font-bold text-white">
                          {analyticsData.performance.sharpeRatio.toFixed(2)}
                        </div>
                      </div>
                      <div className="bg-white/5 p-4 rounded-lg">
                        <div className="text-sm text-slate-400">Volatility</div>
                        <div className="text-xl font-bold text-white">
                          {(analyticsData.performance.volatility * 100).toFixed(1)}%
                        </div>
                      </div>
                      <div className="bg-white/5 p-4 rounded-lg">
                        <div className="text-sm text-slate-400">Value at Risk (95%)</div>
                        <div className="text-xl font-bold text-red-400">
                          ${analyticsData.riskMetrics.valueAtRisk.toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Trading Activity */}
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Trading Activity</h3>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="bg-white/5 p-4 rounded-lg">
                        <div className="text-sm text-slate-400">Total Transactions</div>
                        <div className="text-xl font-bold text-white">
                          {analyticsData.tradingActivity.totalTransactions}
                        </div>
                      </div>
                      <div className="bg-white/5 p-4 rounded-lg">
                        <div className="text-sm text-slate-400">Buy Orders</div>
                        <div className="text-xl font-bold text-green-400">
                          {analyticsData.tradingActivity.buyTransactions}
                        </div>
                      </div>
                      <div className="bg-white/5 p-4 rounded-lg">
                        <div className="text-sm text-slate-400">Sell Orders</div>
                        <div className="text-xl font-bold text-red-400">
                          {analyticsData.tradingActivity.sellTransactions}
                        </div>
                      </div>
                      <div className="bg-white/5 p-4 rounded-lg">
                        <div className="text-sm text-slate-400">Avg Transaction</div>
                        <div className="text-xl font-bold text-white">
                          ${analyticsData.tradingActivity.avgTransactionSize.toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Recommendations */}
                  {analyticsData.recommendations.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Recommendations</h3>
                      <div className="space-y-2">
                        {analyticsData.recommendations.map((recommendation: string, index: number) => (
                          <div
                            key={index}
                            className="flex items-start space-x-3 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg"
                          >
                            <AlertCircle className="h-5 w-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                            <p className="text-white text-sm">{recommendation}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Other tabs remain the same... */}
          <TabsContent value="wallets" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Wallet Management</CardTitle>
                <p className="text-slate-400">Manage your cryptocurrency wallets</p>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Wallet className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-400">Wallet management coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trading" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Trading Dashboard</CardTitle>
                <p className="text-slate-400">Execute trades and manage positions</p>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Activity className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-400">Trading interface coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="referrals" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Referral Program</CardTitle>
                <p className="text-slate-400">Earn rewards by referring friends</p>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-400">Referral system coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Market Analysis</CardTitle>
                <p className="text-slate-400">AI-powered market insights and analysis</p>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <BarChart3 className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-400">AI analysis tools coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="support" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Support Center</CardTitle>
                <p className="text-slate-400">Get help and submit support tickets</p>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Shield className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-400">Support system coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="kyc" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border border-white/20">
              <CardHeader>
                <CardTitle className="text-white">KYC Verification</CardTitle>
                <p className="text-slate-400">Complete your identity verification</p>
              </CardHeader>
              <CardContent>
                <KYCForm />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add Transaction Modal */}
        <AddTransactionModal
          isOpen={showAddTransaction}
          onClose={() => setShowAddTransaction(false)}
          onTransactionAdded={handleTransactionAdded}
          userId={user.id}
        />
      </div>
    </div>
  )
}
