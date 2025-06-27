"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"
import {
  TrendingUp,
  DollarSign,
  Users,
  BarChart3,
  Wallet,
  Shield,
  HelpCircle,
  Settings,
  Crown,
  Star,
  Target,
  Zap,
  Gift,
  Activity,
  PieChart,
  LineChart,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Eye,
  Send,
  Download,
  Upload,
  Bell,
  CheckCircle,
  AlertTriangle,
  Clock,
  Mail,
  Phone,
  Calendar,
  Copy,
  MessageSquare,
  Headphones,
  BookOpen,
  Sparkles,
  CandlestickChart,
  PiggyBank,
  CloudLightningIcon as Lightning,
  Share2,
  XCircle,
} from "lucide-react"
import KYCForm from "@/components/KYCForm"
import AddTransactionModal from "@/components/portfolio/AddTransactionModal"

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

interface PortfolioData {
  totalValue: number
  totalCost: number
  totalProfitLoss: number
  totalProfitLossPercent: number
  dayChange: number
  dayChangePercent: number
  assets: Array<{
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
  }>
  transactions: Array<{
    id: string
    symbol: string
    type: "buy" | "sell"
    quantity: number
    price: number
    date: string
    total: number
  }>
}

interface TradingData {
  totalTrades: number
  successRate: number
  totalPnL: number
  bestTrade: number
  worstTrade: number
  avgTradeSize: number
}

export default function DashboardClient({ user }: DashboardClientProps) {
  const router = useRouter()
  const { logout } = useAuth()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("overview")
  const [referralStats, setReferralStats] = useState<ReferralStats | null>(null)
  const [wallets, setWallets] = useState<WalletData[]>([])
  const [portfolio, setPortfolio] = useState<PortfolioData | null>(null)
  const [trading, setTrading] = useState<TradingData | null>(null)
  const [loading, setLoading] = useState(true)
  const [showAddTransaction, setShowAddTransaction] = useState(false)
  const [analyticsData, setAnalyticsData] = useState<any>(null)
  const [loadingAnalytics, setLoadingAnalytics] = useState(false)

  useEffect(() => {
    // Load dashboard data
    const loadDashboardData = async () => {
      try {
        // Simulate API calls
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Mock data
        setReferralStats({
          totalReferrals: 12,
          activeReferrals: 8,
          totalEarnings: 2450.5,
          pendingEarnings: 125.75,
          conversionRate: 67,
          tier: "Gold",
          nextTierProgress: 75,
        })

        setWallets([
          {
            id: "1",
            name: "Main Wallet",
            type: "custody",
            balance: 15420.5,
            currency: "USD",
            status: "active",
            lastActivity: "2024-01-15T10:30:00Z",
          },
          {
            id: "2",
            name: "Trading Wallet",
            type: "multisig",
            balance: 8750.25,
            currency: "USD",
            status: "active",
            lastActivity: "2024-01-15T09:15:00Z",
          },
        ])

        setPortfolio({
          totalValue: 24170.75,
          totalCost: 20000,
          totalProfitLoss: 4170.75,
          totalProfitLossPercent: 20.85,
          dayChange: 1250.3,
          dayChangePercent: 5.45,
          assets: [
            {
              symbol: "BTC",
              name: "Bitcoin",
              holdings: 0.5,
              avgBuyPrice: 25000,
              currentPrice: 45000,
              value: 22500,
              profitLoss: 10000,
              profitLossPercent: 80,
              change24h: 7.3,
              change7d: 12.5,
              allocation: 52,
            },
            {
              symbol: "ETH",
              name: "Ethereum",
              holdings: 3.2,
              avgBuyPrice: 1800,
              currentPrice: 2890,
              value: 9248,
              profitLoss: 3488,
              profitLossPercent: 60.6,
              change24h: 4.6,
              change7d: 8.2,
              allocation: 30,
            },
            {
              symbol: "SOL",
              name: "Solana",
              holdings: 45,
              avgBuyPrice: 60,
              currentPrice: 98.5,
              value: 4432.5,
              profitLoss: 1732.5,
              profitLossPercent: 64.2,
              change24h: 2.1,
              change7d: -3.1,
              allocation: 13,
            },
            {
              symbol: "ADA",
              name: "Cardano",
              holdings: 2500,
              avgBuyPrice: 0.45,
              currentPrice: 0.55,
              value: 1375,
              profitLoss: 250,
              profitLossPercent: 22.2,
              change24h: 1.1,
              change7d: 5.8,
              allocation: 5,
            },
          ],
          transactions: [
            {
              id: "1",
              symbol: "BTC",
              type: "buy",
              quantity: 0.5,
              price: 25000,
              date: "2024-01-10",
              total: 12500,
            },
            {
              id: "2",
              symbol: "ETH",
              type: "buy",
              quantity: 3.2,
              price: 1800,
              date: "2024-01-12",
              total: 5760,
            },
          ],
        })

        setTrading({
          totalTrades: 156,
          successRate: 73.5,
          totalPnL: 4250.8,
          bestTrade: 850.5,
          worstTrade: -125.3,
          avgTradeSize: 1250,
        })
      } catch (error) {
        console.error("Error loading dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [])

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const getKycStatusColor = (status?: string) => {
    switch (status) {
      case "approved":
        return "bg-green-500"
      case "pending":
        return "bg-yellow-500"
      case "rejected":
        return "bg-red-500"
      default:
        return "bg-gray-400"
    }
  }

  const getKycStatusIcon = (status?: string) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="h-4 w-4" />
      case "pending":
        return <Clock className="h-4 w-4" />
      case "rejected":
        return <XCircle className="h-4 w-4" />
      default:
        return <AlertTriangle className="h-4 w-4" />
    }
  }

  const handleTransactionAdded = () => {
    setShowAddTransaction(false)
    // Reload portfolio data
    if (user?.id) {
      const loadData = async () => {
        const response = await fetch(`/api/portfolio?userId=${user.id}`)
        if (response.ok) {
          const data = await response.json()
          setPortfolio(data)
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
    if (!portfolio) return

    try {
      // Create comprehensive portfolio report
      const reportData = {
        generatedAt: new Date().toISOString(),
        user: {
          email: user?.email,
          id: user?.id,
        },
        summary: {
          totalValue: portfolio.totalValue,
          totalCost: portfolio.totalCost,
          totalProfitLoss: portfolio.totalProfitLoss,
          totalProfitLossPercent: portfolio.totalProfitLossPercent,
          dayChange: portfolio.dayChange,
          dayChangePercent: portfolio.dayChangePercent,
        },
        assets: portfolio.assets,
        transactions: portfolio.transactions,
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
        ...portfolio.assets.map((asset) => [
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
        ...portfolio.transactions.map((transaction) => [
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
    if (!portfolio) return

    try {
      setLoadingAnalytics(true)

      // Calculate advanced analytics
      const analytics = {
        performance: {
          totalReturn: portfolio.totalProfitLoss,
          totalReturnPercent: portfolio.totalProfitLossPercent,
          dayChange: portfolio.dayChange,
          dayChangePercent: portfolio.dayChangePercent,
          sharpeRatio: calculateSharpeRatio(portfolio),
          volatility: calculateVolatility(portfolio),
        },
        diversification: {
          assetCount: portfolio.assets.length,
          concentrationRisk: calculateConcentrationRisk(portfolio.assets),
          topHolding: portfolio.assets.reduce(
            (max, asset) => (asset.allocation > (max?.allocation || 0) ? asset : max),
            null,
          ),
        },
        riskMetrics: {
          valueAtRisk: calculateVaR(portfolio),
          maxDrawdown: calculateMaxDrawdown(portfolio),
          beta: calculateBeta(portfolio),
        },
        tradingActivity: {
          totalTransactions: portfolio.transactions.length,
          buyTransactions: portfolio.transactions.filter((t) => t.type === "buy").length,
          sellTransactions: portfolio.transactions.filter((t) => t.type === "sell").length,
          avgTransactionSize:
            portfolio.transactions.reduce((sum, t) => sum + t.total, 0) / portfolio.transactions.length || 0,
        },
        recommendations: generateRecommendations(portfolio),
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
    const riskFreeRate = 0.02
    const excessReturn = data.totalProfitLossPercent / 100 - riskFreeRate
    const volatility = Math.abs(data.dayChangePercent / 100) * Math.sqrt(365)
    return volatility > 0 ? excessReturn / volatility : 0
  }

  const calculateVolatility = (data: PortfolioData): number => {
    return (Math.abs(data.dayChangePercent) * Math.sqrt(365)) / 100
  }

  const calculateConcentrationRisk = (assets: any[]): number => {
    return assets.reduce((sum, asset) => sum + Math.pow(asset.allocation / 100, 2), 0)
  }

  const calculateVaR = (data: PortfolioData): number => {
    const volatility = calculateVolatility(data)
    return data.totalValue * volatility * 1.645
  }

  const calculateMaxDrawdown = (data: PortfolioData): number => {
    return Math.min(0, data.totalProfitLoss)
  }

  const calculateBeta = (data: PortfolioData): number => {
    return 1.2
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-400/30 border-t-blue-400 rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-r-purple-400 rounded-full animate-spin animation-delay-150"></div>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Loading Dashboard
            </h3>
            <p className="text-slate-300">Preparing your personalized experience...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/10 to-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-green-400/10 to-blue-600/10 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-400/5 to-pink-600/5 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Avatar className="h-16 w-16 ring-4 ring-white/20 shadow-xl">
                  <AvatarImage src={user.avatarUrl || "/placeholder.svg"} />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-xl font-bold">
                    {user.name?.charAt(0) || user.email.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div
                  className={`absolute -bottom-1 -right-1 w-6 h-6 ${getKycStatusColor(user.kycStatus)} rounded-full border-2 border-slate-800 flex items-center justify-center`}
                >
                  {getKycStatusIcon(user.kycStatus)}
                </div>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Welcome back, {user.name || "Investor"}!</h1>
                <p className="text-slate-300 flex items-center space-x-2">
                  <span>{user.email}</span>
                  {user.isAdmin && (
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                      <Crown className="h-3 w-3 mr-1" />
                      Admin
                    </Badge>
                  )}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                className="glass-button border-white/20 text-white hover:bg-white/10 bg-transparent"
              >
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
              <Button
                variant="outline"
                onClick={handleLogout}
                className="glass-button border-red-400/30 text-red-300 hover:bg-red-500/10 hover:border-red-400/50 bg-transparent"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>

        {/* Main Dashboard */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 mb-8 glass-nav border-white/10 p-1">
            <TabsTrigger
              value="overview"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-300"
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger
              value="portfolio"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-blue-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-300"
            >
              <PieChart className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Portfolio</span>
            </TabsTrigger>
            <TabsTrigger
              value="wallets"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-pink-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-300"
            >
              <Wallet className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Wallets</span>
            </TabsTrigger>
            <TabsTrigger
              value="trading"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-orange-500 data-[state=active]:to-red-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-300"
            >
              <TrendingUp className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Trading</span>
            </TabsTrigger>
            <TabsTrigger
              value="referrals"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-500 data-[state=active]:to-orange-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-300"
            >
              <Users className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Referrals</span>
            </TabsTrigger>
            <TabsTrigger
              value="analysis"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-teal-500 data-[state=active]:to-green-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-300"
            >
              <LineChart className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Analysis</span>
            </TabsTrigger>
            <TabsTrigger
              value="support"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-purple-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-300"
            >
              <HelpCircle className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Support</span>
            </TabsTrigger>
            <TabsTrigger
              value="kyc"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-500 data-[state=active]:to-pink-600 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-300"
            >
              <Shield className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">KYC</span>
            </TabsTrigger>
            {user.isAdmin && (
              <TabsTrigger
                value="admin"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-gray-700 data-[state=active]:to-gray-900 data-[state=active]:text-white text-slate-300 hover:text-white transition-all duration-300"
              >
                <Crown className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Admin</span>
              </TabsTrigger>
            )}
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="glass-card border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-400 group-hover:text-slate-300 transition-colors">
                        Total Portfolio
                      </p>
                      <p className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                        ${portfolio?.totalValue.toLocaleString() || "0"}
                      </p>
                      <div className="flex items-center mt-2">
                        <TrendingUp className="h-4 w-4 text-green-400 mr-1" />
                        <span className="text-sm text-green-400 font-medium">
                          +{portfolio?.dayChangePercent.toFixed(2) || "0"}% today
                        </span>
                      </div>
                    </div>
                    <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <DollarSign className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-400 group-hover:text-slate-300 transition-colors">
                        Active Wallets
                      </p>
                      <p className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        {wallets.filter((w) => w.status === "active").length}
                      </p>
                      <p className="text-sm text-slate-400 mt-2">
                        ${wallets.reduce((sum, w) => sum + w.balance, 0).toLocaleString()} total
                      </p>
                    </div>
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Wallet className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-400 group-hover:text-slate-300 transition-colors">
                        Trading P&L
                      </p>
                      <p className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                        ${trading?.totalPnL.toLocaleString() || "0"}
                      </p>
                      <p className="text-sm text-green-400 mt-2 font-medium">
                        {trading?.successRate || "0"}% success rate
                      </p>
                    </div>
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <TrendingUp className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 group">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-400 group-hover:text-slate-300 transition-colors">
                        Referral Earnings
                      </p>
                      <p className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                        ${referralStats?.totalEarnings.toLocaleString() || "0"}
                      </p>
                      <div className="flex items-center mt-2">
                        <Star className="h-4 w-4 text-yellow-400 mr-1" />
                        <span className="text-sm text-yellow-400 font-medium">
                          {referralStats?.tier || "Bronze"} Tier
                        </span>
                      </div>
                    </div>
                    <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Users className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="glass-card border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center text-xl font-bold text-white">
                  <Zap className="h-6 w-6 mr-3 text-yellow-400" />
                  Quick Actions
                </CardTitle>
                <CardDescription className="text-slate-400">Access your most used features instantly</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button
                    onClick={() => router.push("/dashboard/portfolio")}
                    className="h-20 bg-gradient-to-br from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    <div className="text-center">
                      <PieChart className="h-6 w-6 mx-auto mb-1" />
                      <span className="text-sm font-medium">Portfolio</span>
                    </div>
                  </Button>
                  <Button
                    onClick={() => router.push("/dashboard/trading-apis")}
                    className="h-20 bg-gradient-to-br from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    <div className="text-center">
                      <TrendingUp className="h-6 w-6 mx-auto mb-1" />
                      <span className="text-sm font-medium">Trading</span>
                    </div>
                  </Button>
                  <Button
                    onClick={() => router.push("/vp-vault")}
                    className="h-20 bg-gradient-to-br from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    <div className="text-center">
                      <Shield className="h-6 w-6 mx-auto mb-1" />
                      <span className="text-sm font-medium">VP Vault</span>
                    </div>
                  </Button>
                  <Button
                    onClick={() => router.push("/dashboard/ai-market-analysis")}
                    className="h-20 bg-gradient-to-br from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    <div className="text-center">
                      <BarChart3 className="h-6 w-6 mx-auto mb-1" />
                      <span className="text-sm font-medium">AI Analysis</span>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="glass-card border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center text-xl font-bold text-white">
                  <Activity className="h-6 w-6 mr-3 text-blue-400" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { icon: TrendingUp, text: "Executed BTC buy order", time: "2 hours ago", color: "text-green-400" },
                    { icon: Wallet, text: "Wallet transaction completed", time: "4 hours ago", color: "text-blue-400" },
                    { icon: Users, text: "New referral joined", time: "1 day ago", color: "text-purple-400" },
                    { icon: Shield, text: "KYC verification updated", time: "2 days ago", color: "text-orange-400" },
                  ].map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-4 p-3 rounded-lg hover:bg-white/5 transition-colors"
                    >
                      <div
                        className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center ${activity.color}`}
                      >
                        <activity.icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-white">{activity.text}</p>
                        <p className="text-sm text-slate-400">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Portfolio Overview */}
              <Card className="lg:col-span-2 glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="flex items-center text-xl font-bold text-white">
                    <PieChart className="h-6 w-6 mr-3 text-green-400" />
                    Portfolio Overview
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Your cryptocurrency holdings and performance
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="text-center p-6 bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-xl border border-white/10">
                      <h3 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                        ${portfolio?.totalValue.toLocaleString() || "0"}
                      </h3>
                      <div className="flex items-center justify-center mt-2">
                        <ArrowUpRight className="h-5 w-5 text-green-400 mr-1" />
                        <span className="text-green-400 font-semibold">
                          +${portfolio?.dayChange.toLocaleString() || "0"} (
                          {portfolio?.dayChangePercent.toFixed(2) || "0"}%)
                        </span>
                      </div>
                      <p className="text-slate-400 mt-1">24h change</p>
                    </div>

                    <div className="space-y-4">
                      {portfolio?.assets.map((asset, index) => (
                        <div
                          key={asset.symbol}
                          className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300 border border-white/10"
                        >
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                              <span className="text-white font-bold">{asset.symbol.slice(0, 2)}</span>
                            </div>
                            <div>
                              <h4 className="font-semibold text-white">{asset.name}</h4>
                              <p className="text-sm text-slate-400">{asset.symbol}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-white">${asset.value.toLocaleString()}</p>
                            <div className="flex items-center">
                              {asset.profitLossPercent >= 0 ? (
                                <ArrowUpRight className="h-4 w-4 text-green-400 mr-1" />
                              ) : (
                                <ArrowDownRight className="h-4 w-4 text-red-400 mr-1" />
                              )}
                              <span
                                className={`text-sm font-medium ${asset.profitLossPercent >= 0 ? "text-green-400" : "text-red-400"}`}
                              >
                                {asset.profitLossPercent >= 0 ? "+" : ""}
                                {asset.profitLossPercent.toFixed(2)}%
                              </span>
                            </div>
                          </div>
                          <div className="w-16">
                            <div className="w-full bg-white/20 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full transition-all duration-500"
                                style={{ width: `${asset.allocation}%` }}
                              ></div>
                            </div>
                            <p className="text-xs text-slate-400 mt-1 text-center">{asset.allocation}%</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Portfolio Actions */}
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="flex items-center text-lg font-bold text-white">
                    <Target className="h-5 w-5 mr-2 text-purple-400" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button
                    onClick={() => router.push("/dashboard/portfolio")}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View Full Portfolio
                  </Button>
                  <Button
                    onClick={() => setShowAddTransaction(true)}
                    variant="outline"
                    className="w-full glass-button border-green-400/30 text-green-300 hover:bg-green-500/10 hover:border-green-400/50 bg-transparent"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Transaction
                  </Button>
                  <Button
                    onClick={handleExportReport}
                    variant="outline"
                    className="w-full glass-button border-blue-400/30 text-blue-300 hover:bg-blue-500/10 hover:border-blue-400/50 bg-transparent"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export Report
                  </Button>
                  <Button
                    onClick={handleAnalytics}
                    disabled={loadingAnalytics}
                    variant="outline"
                    className="w-full glass-button border-purple-400/30 text-purple-300 hover:bg-purple-500/10 hover:border-purple-400/50 bg-transparent"
                  >
                    <BarChart3 className="h-4 w-4 mr-2" />
                    {loadingAnalytics ? "Generating..." : "Analytics"}
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Analytics Results */}
            {analyticsData && (
              <Card className="glass-card border-white/10">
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
                            <AlertTriangle className="h-5 w-5 text-yellow-400 mt-0.5 flex-shrink-0" />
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

          {/* Wallets Tab */}
          <TabsContent value="wallets" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {wallets.map((wallet) => (
                <Card
                  key={wallet.id}
                  className="glass-card border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center text-lg font-bold text-white">
                        <Wallet className="h-5 w-5 mr-2 text-purple-400" />
                        {wallet.name}
                      </CardTitle>
                      <Badge
                        className={`${wallet.status === "active" ? "bg-green-500" : "bg-yellow-500"} text-white border-0`}
                      >
                        {wallet.status}
                      </Badge>
                    </div>
                    <CardDescription className="capitalize text-slate-400">{wallet.type} wallet</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl border border-white/10">
                      <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        ${wallet.balance.toLocaleString()}
                      </h3>
                      <p className="text-slate-400 mt-1">{wallet.currency} Balance</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Type</span>
                        <Badge variant="outline" className="capitalize border-white/20 text-slate-300">
                          {wallet.type}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Last Activity</span>
                        <span className="text-sm font-medium text-white">
                          {new Date(wallet.lastActivity).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        variant="outline"
                        className="glass-button border-green-400/30 text-green-300 hover:bg-green-500/10 hover:border-green-400/50 bg-transparent"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Send
                      </Button>
                      <Button
                        variant="outline"
                        className="glass-button border-blue-400/30 text-blue-300 hover:bg-blue-500/10 hover:border-blue-400/50 bg-transparent"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Receive
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Wallet Actions */}
            <Card className="glass-card border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center text-xl font-bold text-white">
                  <Plus className="h-6 w-6 mr-3 text-blue-400" />
                  Wallet Management
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Create and manage your cryptocurrency wallets
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button className="h-20 bg-gradient-to-br from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                    <div className="text-center">
                      <Plus className="h-6 w-6 mx-auto mb-1" />
                      <span className="text-sm font-medium">Create Wallet</span>
                    </div>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 glass-button border-green-400/30 text-green-300 hover:bg-green-500/10 hover:border-green-400/50 bg-transparent"
                  >
                    <div className="text-center">
                      <Upload className="h-6 w-6 mx-auto mb-1" />
                      <span className="text-sm font-medium">Import Wallet</span>
                    </div>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 glass-button border-purple-400/30 text-purple-300 hover:bg-purple-500/10 hover:border-purple-400/50 bg-transparent"
                  >
                    <div className="text-center">
                      <Settings className="h-6 w-6 mx-auto mb-1" />
                      <span className="text-sm font-medium">Settings</span>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Trading Tab */}
          <TabsContent value="trading" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Trading Stats */}
              <Card className="lg:col-span-2 glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="flex items-center text-xl font-bold text-white">
                    <TrendingUp className="h-6 w-6 mr-3 text-orange-400" />
                    Trading Performance
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Your trading statistics and performance metrics
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-xl border border-white/10">
                      <h3 className="text-2xl font-bold text-green-400">{trading?.totalTrades || 0}</h3>
                      <p className="text-slate-400 text-sm">Total Trades</p>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl border border-white/10">
                      <h3 className="text-2xl font-bold text-blue-400">{trading?.successRate || 0}%</h3>
                      <p className="text-slate-400 text-sm">Success Rate</p>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl border border-white/10">
                      <h3 className="text-2xl font-bold text-purple-400">${trading?.totalPnL.toLocaleString() || 0}</h3>
                      <p className="text-slate-400 text-sm">Total P&L</p>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-br from-green-500/10 to-teal-500/10 rounded-xl border border-white/10">
                      <h3 className="text-2xl font-bold text-green-400">${trading?.bestTrade.toLocaleString() || 0}</h3>
                      <p className="text-slate-400 text-sm">Best Trade</p>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-xl border border-white/10">
                      <h3 className="text-2xl font-bold text-red-400">${trading?.worstTrade.toLocaleString() || 0}</h3>
                      <p className="text-slate-400 text-sm">Worst Trade</p>
                    </div>
                    <div className="text-center p-4 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-xl border border-white/10">
                      <h3 className="text-2xl font-bold text-yellow-400">
                        ${trading?.avgTradeSize.toLocaleString() || 0}
                      </h3>
                      <p className="text-slate-400 text-sm">Avg Trade Size</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Trading Actions */}
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="flex items-center text-lg font-bold text-white">
                    <Lightning className="h-5 w-5 mr-2 text-green-400" />
                    Quick Trade
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button
                    onClick={() => router.push("/dashboard/trading-apis")}
                    className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Open Trading Platform
                  </Button>
                  <Button
                    onClick={() => router.push("/dashboard/trading-signals")}
                    variant="outline"
                    className="w-full glass-button border-purple-400/30 text-purple-300 hover:bg-purple-500/10 hover:border-purple-400/50"
                  >
                    <Target className="h-4 w-4 mr-2" />
                    Trading Signals
                  </Button>
                  <Button
                    onClick={() => router.push("/dashboard/technical-analysis")}
                    variant="outline"
                    className="w-full glass-button border-blue-400/30 text-blue-300 hover:bg-blue-500/10 hover:border-blue-400/50"
                  >
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Technical Analysis
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full glass-button border-orange-400/30 text-orange-300 hover:bg-orange-500/10 hover:border-orange-400/50 bg-transparent"
                  >
                    <Activity className="h-4 w-4 mr-2" />
                    Trade History
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Recent Trades */}
            <Card className="glass-card border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center text-xl font-bold text-white">
                  <Activity className="h-6 w-6 mr-3 text-blue-400" />
                  Recent Trades
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      pair: "BTC/USDT",
                      side: "BUY",
                      amount: "0.5",
                      price: "45,230",
                      pnl: "+$1,250",
                      time: "2 hours ago",
                    },
                    {
                      pair: "ETH/USDT",
                      side: "SELL",
                      amount: "2.5",
                      price: "2,890",
                      pnl: "+$450",
                      time: "4 hours ago",
                    },
                    { pair: "SOL/USDT", side: "BUY", amount: "15", price: "98.50", pnl: "-$125", time: "1 day ago" },
                  ].map((trade, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300 border border-white/10"
                    >
                      <div className="flex items-center space-x-4">
                        <Badge className={`${trade.side === "BUY" ? "bg-green-500" : "bg-red-500"} border-0`}>
                          {trade.side}
                        </Badge>
                        <div>
                          <h4 className="font-semibold text-white">{trade.pair}</h4>
                          <p className="text-sm text-slate-400">
                            {trade.amount} @ ${trade.price}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-semibold ${trade.pnl.startsWith("+") ? "text-green-400" : "text-red-400"}`}>
                          {trade.pnl}
                        </p>
                        <p className="text-sm text-slate-400">{trade.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Referrals Tab */}
          <TabsContent value="referrals" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Referral Stats */}
              <Card className="lg:col-span-2 glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="flex items-center text-xl font-bold text-white">
                    <Users className="h-6 w-6 mr-3 text-yellow-400" />
                    Referral Program
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Earn rewards by inviting friends to VP Investments
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-xl border border-white/10">
                        <h3 className="text-2xl font-bold text-yellow-400">{referralStats?.totalReferrals || 0}</h3>
                        <p className="text-slate-400 text-sm">Total Referrals</p>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-green-500/10 to-teal-500/10 rounded-xl border border-white/10">
                        <h3 className="text-2xl font-bold text-green-400">{referralStats?.activeReferrals || 0}</h3>
                        <p className="text-slate-400 text-sm">Active</p>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl border border-white/10">
                        <h3 className="text-2xl font-bold text-blue-400">
                          ${referralStats?.totalEarnings.toLocaleString() || 0}
                        </h3>
                        <p className="text-slate-400 text-sm">Total Earned</p>
                      </div>
                      <div className="text-center p-4 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl border border-white/10">
                        <h3 className="text-2xl font-bold text-purple-400">
                          ${referralStats?.pendingEarnings.toLocaleString() || 0}
                        </h3>
                        <p className="text-slate-400 text-sm">Pending</p>
                      </div>
                    </div>

                    <div className="p-6 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-xl border border-white/10">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <Star className="h-5 w-5 text-yellow-400" />
                          <span className="font-semibold text-white">
                            Current Tier: {referralStats?.tier || "Bronze"}
                          </span>
                        </div>
                        <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
                          {referralStats?.conversionRate || 0}% conversion
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300">Progress to next tier</span>
                          <span className="text-white">{referralStats?.nextTierProgress || 0}%</span>
                        </div>
                        <Progress value={referralStats?.nextTierProgress || 0} className="h-2" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Referral Actions */}
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="flex items-center text-lg font-bold text-white">
                    <Gift className="h-5 w-5 mr-2 text-purple-400" />
                    Share & Earn
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-lg border border-white/10">
                    <p className="text-sm font-medium text-slate-300 mb-2">Your Referral Code</p>
                    <div className="flex items-center space-x-2">
                      <code className="flex-1 px-3 py-2 bg-white/10 rounded border border-white/20 text-sm font-mono text-white">
                        VP{user.id.slice(-6).toUpperCase()}
                      </code>
                      <Button
                        size="sm"
                        variant="outline"
                        className="glass-button border-white/20 text-white bg-transparent"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <Button
                    onClick={() => router.push("/community/referrals")}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    View Full Program
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full glass-button border-green-400/30 text-green-300 hover:bg-green-500/10 hover:border-green-400/50 bg-transparent"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Materials
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full glass-button border-blue-400/30 text-blue-300 hover:bg-blue-500/10 hover:border-blue-400/50 bg-transparent"
                  >
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Analytics
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Recent Referrals */}
            <Card className="glass-card border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center text-xl font-bold text-white">
                  <Users className="h-6 w-6 mr-3 text-blue-400" />
                  Recent Referrals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      name: "John D.",
                      email: "john@example.com",
                      status: "Active",
                      earnings: "$125",
                      date: "2 days ago",
                    },
                    {
                      name: "Sarah M.",
                      email: "sarah@example.com",
                      status: "Pending",
                      earnings: "$0",
                      date: "5 days ago",
                    },
                    {
                      name: "Mike R.",
                      email: "mike@example.com",
                      status: "Active",
                      earnings: "$89",
                      date: "1 week ago",
                    },
                  ].map((referral, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300 border border-white/10"
                    >
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-gradient-to-br from-blue-400 to-purple-500 text-white">
                            {referral.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold text-white">{referral.name}</h4>
                          <p className="text-sm text-slate-400">{referral.email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge
                          className={`${referral.status === "Active" ? "bg-green-500" : "bg-yellow-500"} border-0`}
                        >
                          {referral.status}
                        </Badge>
                        <p className="text-sm text-slate-400 mt-1">
                          {referral.earnings} • {referral.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analysis Tab */}
          <TabsContent value="analysis" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Market Analysis */}
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="flex items-center text-xl font-bold text-white">
                    <LineChart className="h-6 w-6 mr-3 text-teal-400" />
                    Market Analysis
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    AI-powered insights and technical analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button
                    onClick={() => router.push("/dashboard/ai-market-analysis")}
                    className="w-full bg-gradient-to-r from-teal-500 to-green-600 hover:from-teal-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <BarChart3 className="h-4 w-4 mr-2" />
                    AI Market Analysis
                  </Button>
                  <Button
                    onClick={() => router.push("/dashboard/technical-analysis")}
                    variant="outline"
                    className="w-full glass-button border-blue-400/30 text-blue-300 hover:bg-blue-500/10 hover:border-blue-400/50"
                  >
                    <CandlestickChart className="h-4 w-4 mr-2" />
                    Technical Analysis
                  </Button>
                  <Button
                    onClick={() => router.push("/dashboard/trading-signals")}
                    variant="outline"
                    className="w-full glass-button border-purple-400/30 text-purple-300 hover:bg-purple-500/10 hover:border-purple-400/50"
                  >
                    <Target className="h-4 w-4 mr-2" />
                    Trading Signals
                  </Button>
                  <Button
                    onClick={() => router.push("/on-chain-analytics")}
                    variant="outline"
                    className="w-full glass-button border-orange-400/30 text-orange-300 hover:bg-orange-500/10 hover:border-orange-400/50"
                  >
                    <Activity className="h-4 w-4 mr-2" />
                    On-Chain Analytics
                  </Button>
                </CardContent>
              </Card>

              {/* Tools & Calculators */}
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="flex items-center text-xl font-bold text-white">
                    <Target className="h-6 w-6 mr-3 text-blue-400" />
                    Tools & Calculators
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Professional trading and investment tools
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button
                    onClick={() => router.push("/portfolio-calculator")}
                    variant="outline"
                    className="w-full glass-button border-green-400/30 text-green-300 hover:bg-green-500/10 hover:border-green-400/50"
                  >
                    <PieChart className="h-4 w-4 mr-2" />
                    Portfolio Calculator
                  </Button>
                  <Button
                    onClick={() => router.push("/risk-assessment")}
                    variant="outline"
                    className="w-full glass-button border-red-400/30 text-red-300 hover:bg-red-500/10 hover:border-red-400/50"
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    Risk Assessment
                  </Button>
                  <Button
                    onClick={() => router.push("/dca-planner")}
                    variant="outline"
                    className="w-full glass-button border-blue-400/30 text-blue-300 hover:bg-blue-500/10 hover:border-blue-400/50"
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    DCA Planner
                  </Button>
                  <Button
                    onClick={() => router.push("/retirement-planning")}
                    variant="outline"
                    className="w-full glass-button border-purple-400/30 text-purple-300 hover:bg-purple-500/10 hover:border-purple-400/50"
                  >
                    <PiggyBank className="h-4 w-4 mr-2" />
                    Retirement Planning
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Analysis Insights */}
            <Card className="glass-card border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center text-xl font-bold text-white">
                  <Sparkles className="h-6 w-6 mr-3 text-yellow-400" />
                  Market Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-6 bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-xl border border-white/10">
                    <TrendingUp className="h-8 w-8 text-green-400 mx-auto mb-3" />
                    <h3 className="font-semibold text-white mb-2">Bullish Trend</h3>
                    <p className="text-sm text-slate-400">Market showing strong upward momentum</p>
                  </div>
                  <div className="text-center p-6 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-xl border border-white/10">
                    <Activity className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
                    <h3 className="font-semibold text-white mb-2">High Volume</h3>
                    <p className="text-sm text-slate-400">Increased trading activity detected</p>
                  </div>
                  <div className="text-center p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl border border-white/10">
                    <Target className="h-8 w-8 text-purple-400 mx-auto mb-3" />
                    <h3 className="font-semibold text-white mb-2">Key Levels</h3>
                    <p className="text-sm text-slate-400">Important support and resistance identified</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Support Center */}
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="flex items-center text-xl font-bold text-white">
                    <HelpCircle className="h-6 w-6 mr-3 text-indigo-400" />
                    Support Center
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Get help with your account and trading questions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button
                    onClick={() => router.push("/dashboard/support")}
                    className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Create Support Ticket
                  </Button>
                  <Button
                    onClick={() => router.push("/support")}
                    variant="outline"
                    className="w-full glass-button border-blue-400/30 text-blue-300 hover:bg-blue-500/10 hover:border-blue-400/50"
                  >
                    <Headphones className="h-4 w-4 mr-2" />
                    Live Chat Support
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full glass-button border-green-400/30 text-green-300 hover:bg-green-500/10 hover:border-green-400/50 bg-transparent"
                  >
                    <BookOpen className="h-4 w-4 mr-2" />
                    Knowledge Base
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full glass-button border-purple-400/30 text-purple-300 hover:bg-purple-500/10 hover:border-purple-400/50 bg-transparent"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Schedule Call
                  </Button>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="flex items-center text-xl font-bold text-white">
                    <Phone className="h-6 w-6 mr-3 text-blue-400" />
                    Contact Information
                  </CardTitle>
                  <CardDescription className="text-slate-400">Multiple ways to reach our support team</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-lg border border-white/10">
                      <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                        <Mail className="h-5 w-5 text-blue-400" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">Email Support</p>
                        <p className="text-sm text-slate-300">support@vp-investments.eu</p>
                        <p className="text-xs text-slate-400">Response within 2-4 hours</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-green-500/10 to-teal-500/10 rounded-lg border border-white/10">
                      <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                        <Phone className="h-5 w-5 text-green-400" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">Phone Support</p>
                        <p className="text-sm text-slate-300">+1 (555) 123-4567</p>
                        <p className="text-xs text-slate-400">Available 24/7</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg border border-white/10">
                      <div className="w-10 h-10 bg-purple-500/20 rounded-full flex items-center justify-center">
                        <MessageSquare className="h-5 w-5 text-purple-400" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">Live Chat</p>
                        <p className="text-sm text-slate-300">Instant messaging support</p>
                        <p className="text-xs text-slate-400">Mon-Fri 9AM-6PM EST</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* FAQ Section */}
            <Card className="glass-card border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center text-xl font-bold text-white">
                  <BookOpen className="h-6 w-6 mr-3 text-orange-400" />
                  Frequently Asked Questions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    {
                      question: "How do I reset my password?",
                      answer: "Click 'Forgot Password' on the login page and follow the instructions.",
                    },
                    {
                      question: "How long does KYC verification take?",
                      answer: "KYC verification typically takes 1-3 business days to complete.",
                    },
                    {
                      question: "What are the trading fees?",
                      answer: "Trading fees vary by exchange and are displayed before each trade.",
                    },
                    {
                      question: "How do I withdraw funds?",
                      answer: "Go to your wallet, select the currency, and click 'Send' to withdraw.",
                    },
                  ].map((faq, index) => (
                    <details key={index} className="group">
                      <summary className="flex cursor-pointer items-center justify-between rounded-lg bg-white/5 p-4 font-medium hover:bg-white/10 transition-colors text-white">
                        {faq.question}
                        <Plus className="h-4 w-4 group-open:rotate-45 transition-transform text-slate-400" />
                      </summary>
                      <div className="mt-3 px-4 pb-4">
                        <p className="text-slate-300">{faq.answer}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* KYC Tab */}
          <TabsContent value="kyc" className="space-y-6">
            <Card className="glass-card border-white/10">
              <CardHeader>
                <CardTitle className="flex items-center text-xl font-bold text-white">
                  <Shield className="h-6 w-6 mr-3 text-red-400" />
                  Know Your Customer (KYC) Verification
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Complete your identity verification to unlock all platform features
                </CardDescription>
              </CardHeader>
              <CardContent>
                <KYCForm user={user} />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Admin Tab */}
          {user.isAdmin && (
            <TabsContent value="admin" className="space-y-6">
              <Card className="glass-card border-white/10">
                <CardHeader>
                  <CardTitle className="flex items-center text-xl font-bold text-white">
                    <Crown className="h-6 w-6 mr-3 text-yellow-400" />
                    Admin Dashboard
                  </CardTitle>
                  <CardDescription className="text-slate-400">
                    Administrative tools and platform management
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Button
                      onClick={() => router.push("/admin")}
                      className="h-20 bg-gradient-to-br from-gray-700 to-gray-900 hover:from-gray-800 hover:to-black text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                    >
                      <div className="text-center">
                        <Settings className="h-6 w-6 mx-auto mb-1" />
                        <span className="text-sm font-medium">Full Admin Panel</span>
                      </div>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-20 glass-button border-blue-400/30 text-blue-300 hover:bg-blue-500/10 hover:border-blue-400/50 bg-transparent"
                    >
                      <div className="text-center">
                        <Users className="h-6 w-6 mx-auto mb-1" />
                        <span className="text-sm font-medium">User Management</span>
                      </div>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-20 glass-button border-green-400/30 text-green-300 hover:bg-green-500/10 hover:border-green-400/50 bg-transparent"
                    >
                      <div className="text-center">
                        <BarChart3 className="h-6 w-6 mx-auto mb-1" />
                        <span className="text-sm font-medium">Analytics</span>
                      </div>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}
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
