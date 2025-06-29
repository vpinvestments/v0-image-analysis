"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Activity,
  Plus,
  Download,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  FileText,
  MessageSquare,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
  Shield,
  CheckCircle,
  Clock,
  AlertCircle,
  User,
  PieChart,
  LineChart,
  Eye,
  EyeOff,
  RefreshCw,
  AlertTriangle,
} from "lucide-react"
import { KYCForm } from "@/components/KYCForm"
import { AddTransactionModal } from "@/components/portfolio/AddTransactionModal"
import { useToast } from "@/hooks/use-toast"

interface UserType {
  id: string
  email: string
  name: string
  isAdmin?: boolean
  kycStatus?: "pending" | "approved" | "rejected" | "not_started"
}

interface DashboardClientProps {
  user: UserType
}

interface Transaction {
  id: string
  type: "buy" | "sell"
  symbol: string
  quantity: number
  price: number
  total: number
  date: string
  exchange?: string
  fees?: number
}

interface PortfolioAsset {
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
  assets: PortfolioAsset[]
  transactions: Transaction[]
}

interface DashboardStats {
  totalPortfolioValue: number
  totalChange24h: number
  changePercentage: number
  activeWallets: number
  tradingPnL: number
  referralEarnings: number
  referralCount: number
}

export default function DashboardClient({ user }: DashboardClientProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("overview")
  const [showAddTransaction, setShowAddTransaction] = useState(false)
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null)
  const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null)
  const [showBalance, setShowBalance] = useState(true)

  // Ensure user has default values
  const safeUser = {
    id: user?.id || "",
    email: user?.email || "",
    name: user?.name || "",
    isAdmin: user?.isAdmin || false,
    kycStatus: user?.kycStatus || "not_started",
  }

  // Get auth token from localStorage or context
  const getAuthToken = () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("token") || localStorage.getItem("authToken")
    }
    return null
  }

  // Fetch complete portfolio data with real prices
  const fetchPortfolioData = async () => {
    try {
      const token = getAuthToken()
      const response = await fetch(`/api/portfolio?userId=${safeUser.id}`, {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `HTTP ${response.status}: Failed to fetch portfolio data`)
      }

      const data = await response.json()
      console.log("Portfolio data received:", data)
      return data
    } catch (error) {
      console.error("Error fetching portfolio:", error)
      throw error
    }
  }

  // Fetch dashboard stats
  const fetchDashboardStats = async () => {
    try {
      const token = getAuthToken()
      const response = await fetch(`/api/dashboard/stats?userId=${safeUser.id}`, {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        console.warn("Dashboard stats API not available, using defaults")
        return {
          totalPortfolioValue: 0,
          totalChange24h: 0,
          changePercentage: 0,
          activeWallets: 0,
          tradingPnL: 0,
          referralEarnings: 0,
          referralCount: 0,
        }
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error("Error fetching dashboard stats:", error)
      // Return default stats if API fails
      return {
        totalPortfolioValue: 0,
        totalChange24h: 0,
        changePercentage: 0,
        activeWallets: 0,
        tradingPnL: 0,
        referralEarnings: 0,
        referralCount: 0,
      }
    }
  }

  // Load all dashboard data
  const loadDashboardData = async () => {
    setLoading(true)
    setError(null)

    try {
      console.log("Loading dashboard data for user:", safeUser.id)

      // Fetch portfolio data with real prices
      const portfolioResult = await fetchPortfolioData()
      console.log("Portfolio result:", portfolioResult)

      setPortfolioData(portfolioResult)

      // Update dashboard stats from portfolio data
      if (portfolioResult) {
        setDashboardStats({
          totalPortfolioValue: portfolioResult.totalValue || 0,
          totalChange24h: portfolioResult.dayChange || 0,
          changePercentage: portfolioResult.dayChangePercent || 0,
          activeWallets: 0, // This would come from wallet API
          tradingPnL: 0, // This would come from trading API
          referralEarnings: 0, // This would come from referral API
          referralCount: 0, // This would come from referral API
        })
      }

      console.log("Dashboard data loaded successfully")
    } catch (error) {
      console.error("Error loading dashboard data:", error)
      setError("Failed to load dashboard data. Please try again.")

      // Set empty portfolio data on error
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

      setDashboardStats({
        totalPortfolioValue: 0,
        totalChange24h: 0,
        changePercentage: 0,
        activeWallets: 0,
        tradingPnL: 0,
        referralEarnings: 0,
        referralCount: 0,
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (safeUser.id) {
      loadDashboardData()
    }
  }, [safeUser.id])

  const handleAddTransaction = async (transaction: Omit<Transaction, "id">) => {
    try {
      const token = getAuthToken()

      const requestBody = {
        userId: safeUser.id,
        symbol: transaction.symbol,
        type: transaction.type,
        quantity: transaction.quantity,
        price: transaction.price,
        date: transaction.date,
        exchange: transaction.exchange,
        fees: transaction.fees,
      }

      console.log("Sending transaction request:", requestBody)

      const response = await fetch("/api/portfolio/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify(requestBody),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        console.error("Transaction API error:", errorData)
        throw new Error(errorData.error || errorData.details || `HTTP ${response.status}: Failed to add transaction`)
      }

      const result = await response.json()
      console.log("Transaction added successfully:", result)

      // Show success message
      toast({
        title: "Transaction Added",
        description: `Successfully added ${transaction.type} transaction for ${transaction.symbol}`,
      })

      // Close modal
      setShowAddTransaction(false)

      // Refresh all portfolio data to get updated calculations with real prices
      console.log("Refreshing portfolio data after transaction...")
      await loadDashboardData()
    } catch (error) {
      console.error("Error adding transaction:", error)
      const errorMessage = error instanceof Error ? error.message : "Failed to add transaction. Please try again."
      setError(errorMessage)

      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      })
    }
  }

  const exportPortfolio = (format: "csv" | "json") => {
    if (!portfolioData || portfolioData.assets.length === 0) {
      toast({
        title: "No Data",
        description: "No portfolio data to export",
        variant: "destructive",
      })
      return
    }

    const data =
      format === "csv"
        ? portfolioData.assets
            .map(
              (asset) =>
                `${asset.symbol},${asset.name},${asset.holdings},${asset.value},${asset.currentPrice},${asset.change24h}%`,
            )
            .join("\n")
        : JSON.stringify(portfolioData.assets, null, 2)

    const blob = new Blob([data], { type: format === "csv" ? "text/csv" : "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `portfolio-${new Date().toISOString().split("T")[0]}.${format}`
    a.click()
    URL.revokeObjectURL(url)

    toast({
      title: "Export Complete",
      description: `Portfolio exported as ${format.toUpperCase()}`,
    })
  }

  const refreshData = async () => {
    await loadDashboardData()
    toast({
      title: "Data Refreshed",
      description: "Dashboard data has been updated with real-time prices",
    })
  }

  const faqData = [
    {
      question: "How do I add a new transaction?",
      answer:
        "Click the 'Add Transaction' button in the Portfolio tab and fill out the form with your transaction details.",
    },
    {
      question: "How is my portfolio value calculated?",
      answer:
        "Your portfolio value is calculated using real-time market prices from TradingView multiplied by your holdings for each asset.",
    },
    {
      question: "Can I export my portfolio data?",
      answer:
        "Yes, you can export your portfolio data in CSV or JSON format using the Export button in the Portfolio tab.",
    },
    {
      question: "How do I complete KYC verification?",
      answer:
        "Go to the KYC tab and fill out the required information. Upload the necessary documents for verification.",
    },
  ]

  // Check if we have any data to show (either assets or transactions)
  const hasPortfolioData = portfolioData && (portfolioData.assets.length > 0 || portfolioData.transactions.length > 0)

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <div className="text-white text-xl">Loading dashboard...</div>
          <div className="text-slate-300 text-sm mt-2">Fetching real-time portfolio data...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {safeUser.name}!</h1>
              <p className="text-slate-300">Manage your cryptocurrency portfolio with real-time TradingView data</p>
            </div>
            <Button
              onClick={refreshData}
              variant="outline"
              size="sm"
              className="border-white/20 text-white hover:bg-white/10 bg-transparent"
              disabled={loading}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-400 mr-2" />
              <span className="text-red-400">{error}</span>
              <Button
                onClick={() => setError(null)}
                variant="ghost"
                size="sm"
                className="ml-auto text-red-400 hover:bg-red-500/20"
              >
                ×
              </Button>
            </div>
          )}
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 bg-white/10 backdrop-blur-md border border-white/20">
            <TabsTrigger value="overview" className="data-[state=active]:bg-white/20 text-white">
              Overview
            </TabsTrigger>
            <TabsTrigger value="portfolio" className="data-[state=active]:bg-white/20 text-white">
              Portfolio
            </TabsTrigger>
            <TabsTrigger value="wallets" className="data-[state=active]:bg-white/20 text-white">
              Wallets
            </TabsTrigger>
            <TabsTrigger value="trading" className="data-[state=active]:bg-white/20 text-white">
              Trading
            </TabsTrigger>
            <TabsTrigger value="referrals" className="data-[state=active]:bg-white/20 text-white">
              Referrals
            </TabsTrigger>
            <TabsTrigger value="analysis" className="data-[state=active]:bg-white/20 text-white">
              Analysis
            </TabsTrigger>
            <TabsTrigger value="support" className="data-[state=active]:bg-white/20 text-white">
              Support
            </TabsTrigger>
            <TabsTrigger value="kyc" className="data-[state=active]:bg-white/20 text-white">
              KYC
            </TabsTrigger>
            {safeUser.isAdmin && (
              <TabsTrigger value="admin" className="data-[state=active]:bg-white/20 text-white">
                Admin
              </TabsTrigger>
            )}
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Real-Time Portfolio Value Banner */}
            <Card className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-md border-white/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-medium text-white mb-1">Real-Time Portfolio Value</h2>
                    <p className="text-slate-300 text-sm">Powered by TradingView data</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-white mb-1">
                      {showBalance
                        ? `$${(portfolioData?.totalValue || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                        : "••••••"}
                    </div>
                    <div
                      className={`text-sm flex items-center justify-end ${
                        (portfolioData?.dayChangePercent || 0) >= 0 ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {(portfolioData?.dayChangePercent || 0) >= 0 ? (
                        <TrendingUp className="h-4 w-4 mr-1" />
                      ) : (
                        <TrendingDown className="h-4 w-4 mr-1" />
                      )}
                      {showBalance ? (
                        <>
                          ${Math.abs(portfolioData?.dayChange || 0).toFixed(2)} (
                          {Math.abs(portfolioData?.dayChangePercent || 0).toFixed(2)}%)
                        </>
                      ) : (
                        "••••"
                      )}
                      <span className="ml-1 text-slate-400">24h</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Cost Basis</CardTitle>
                  <DollarSign className="h-4 w-4 text-blue-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {showBalance ? `$${(portfolioData?.totalCost || 0).toLocaleString()}` : "••••••"}
                  </div>
                  <p className="text-xs text-slate-300">Amount invested</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total P&L</CardTitle>
                  <Activity className="h-4 w-4 text-purple-400" />
                </CardHeader>
                <CardContent>
                  <div
                    className={`text-2xl font-bold ${(portfolioData?.totalProfitLoss || 0) >= 0 ? "text-green-400" : "text-red-400"}`}
                  >
                    {showBalance ? (
                      <>
                        {(portfolioData?.totalProfitLoss || 0) >= 0 ? "+" : ""}$
                        {Math.abs(portfolioData?.totalProfitLoss || 0).toLocaleString()}
                      </>
                    ) : (
                      "••••••"
                    )}
                  </div>
                  <p className="text-xs text-slate-300">
                    {showBalance ? (
                      <>
                        {(portfolioData?.totalProfitLossPercent || 0) >= 0 ? "+" : ""}
                        {(portfolioData?.totalProfitLossPercent || 0).toFixed(2)}% total
                      </>
                    ) : (
                      "••••"
                    )}
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Assets</CardTitle>
                  <PieChart className="h-4 w-4 text-green-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{portfolioData?.assets.length || 0}</div>
                  <p className="text-xs text-slate-300">Different cryptocurrencies</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Transactions</CardTitle>
                  <Activity className="h-4 w-4 text-yellow-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{portfolioData?.transactions.length || 0}</div>
                  <p className="text-xs text-slate-300">Total transactions</p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button
                  onClick={() => setShowAddTransaction(true)}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Transaction
                </Button>
                <Button
                  onClick={() => router.push("/dashboard/trading-apis")}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Trade
                </Button>
                <Button
                  onClick={() => router.push("/dashboard/vp-vault-subscription")}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <Shield className="h-4 w-4 mr-2" />
                  VP Vault
                </Button>
                <Button
                  onClick={() => setActiveTab("portfolio")}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <LineChart className="h-4 w-4 mr-2" />
                  View Portfolio
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                {!portfolioData || portfolioData.transactions.length === 0 ? (
                  <div className="text-center py-8">
                    <Activity className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-white mb-2">No Recent Activity</h3>
                    <p className="text-slate-300 mb-4">Start by adding your first transaction</p>
                    <Button
                      onClick={() => setShowAddTransaction(true)}
                      className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Transaction
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {portfolioData.transactions.slice(0, 5).map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`p-2 rounded-full ${
                              transaction.type === "buy" ? "bg-green-500/20" : "bg-red-500/20"
                            }`}
                          >
                            {transaction.type === "buy" ? (
                              <ArrowUpRight className="h-4 w-4 text-green-400" />
                            ) : (
                              <ArrowDownRight className="h-4 w-4 text-red-400" />
                            )}
                          </div>
                          <div>
                            <p className="text-white font-medium">
                              {transaction.type === "buy" ? "Bought" : "Sold"} {transaction.symbol}
                            </p>
                            <p className="text-slate-300 text-sm">{new Date(transaction.date).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-medium">${transaction.total.toLocaleString()}</p>
                          <p className="text-slate-300 text-sm">
                            {transaction.quantity} {transaction.symbol}
                          </p>
                        </div>
                      </div>
                    ))}
                    {portfolioData.transactions.length > 5 && (
                      <div className="text-center pt-4">
                        <Button
                          onClick={() => setActiveTab("portfolio")}
                          variant="outline"
                          size="sm"
                          className="border-white/20 text-white hover:bg-white/10"
                        >
                          View All Transactions
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white">Portfolio Overview</h2>
                <p className="text-slate-300">
                  Track and manage your cryptocurrency holdings with real-time TradingView prices
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={() => setShowBalance(!showBalance)}
                  variant="outline"
                  size="sm"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  {showBalance ? <EyeOff className="h-4 w-4 mr-2" /> : <Eye className="h-4 w-4 mr-2" />}
                  {showBalance ? "Hide" : "Show"} Balance
                </Button>
                <Button
                  onClick={() => setShowAddTransaction(true)}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  size="sm"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Transaction
                </Button>
                {portfolioData && portfolioData.assets.length > 0 && (
                  <Select onValueChange={(value) => exportPortfolio(value as "csv" | "json")}>
                    <SelectTrigger className="w-[140px] border-white/20 text-white bg-white/10">
                      <Download className="h-4 w-4 mr-2" />
                      <SelectValue placeholder="Export" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="csv">Export CSV</SelectItem>
                      <SelectItem value="json">Export JSON</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </div>
            </div>

            {!hasPortfolioData ? (
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardContent className="text-center py-12">
                  <PieChart className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">No Portfolio Data</h3>
                  <p className="text-slate-300 mb-6">Start building your portfolio by adding your first transaction</p>
                  <Button
                    onClick={() => setShowAddTransaction(true)}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Transaction
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <>
                {/* Portfolio Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="bg-white/10 backdrop-blur-md border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <DollarSign className="h-5 w-5 mr-2 text-green-400" />
                        Current Value
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-white">
                        {showBalance
                          ? `$${(portfolioData?.totalValue || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                          : "••••••"}
                      </div>
                      <div
                        className={`text-sm flex items-center mt-2 ${
                          (portfolioData?.dayChangePercent || 0) >= 0 ? "text-green-400" : "text-red-400"
                        }`}
                      >
                        {(portfolioData?.dayChangePercent || 0) >= 0 ? (
                          <TrendingUp className="h-4 w-4 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 mr-1" />
                        )}
                        {showBalance ? (
                          <>
                            ${Math.abs(portfolioData?.dayChange || 0).toFixed(2)} (
                            {Math.abs(portfolioData?.dayChangePercent || 0).toFixed(2)}%) 24h
                          </>
                        ) : (
                          "•••• (••••%) 24h"
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white/10 backdrop-blur-md border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Activity className="h-5 w-5 mr-2 text-purple-400" />
                        Total P&L
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div
                        className={`text-3xl font-bold ${(portfolioData?.totalProfitLoss || 0) >= 0 ? "text-green-400" : "text-red-400"}`}
                      >
                        {showBalance ? (
                          <>
                            {(portfolioData?.totalProfitLoss || 0) >= 0 ? "+" : ""}$
                            {Math.abs(portfolioData?.totalProfitLoss || 0).toLocaleString()}
                          </>
                        ) : (
                          "••••••"
                        )}
                      </div>
                      <p className="text-slate-300 text-sm mt-2">
                        {showBalance ? (
                          <>
                            {(portfolioData?.totalProfitLossPercent || 0) >= 0 ? "+" : ""}
                            {(portfolioData?.totalProfitLossPercent || 0).toFixed(2)}% total return
                          </>
                        ) : (
                          "••••% total return"
                        )}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-white/10 backdrop-blur-md border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <PieChart className="h-5 w-5 mr-2 text-blue-400" />
                        Best Performer
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {portfolioData && portfolioData.assets.length > 0 ? (
                        <>
                          <div className="text-2xl font-bold text-white">
                            {
                              portfolioData.assets.reduce((best, current) =>
                                current.change24h > best.change24h ? current : best,
                              ).symbol
                            }
                          </div>
                          <div className="text-green-400 text-sm mt-2 flex items-center">
                            <TrendingUp className="h-4 w-4 mr-1" />+
                            {portfolioData.assets
                              .reduce((best, current) => (current.change24h > best.change24h ? current : best))
                              .change24h.toFixed(2)}
                            % (24h)
                          </div>
                        </>
                      ) : (
                        <div className="text-slate-400">No assets yet</div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Show transactions if we have them but no assets yet */}
                {portfolioData && portfolioData.transactions.length > 0 && portfolioData.assets.length === 0 && (
                  <Card className="bg-white/10 backdrop-blur-md border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white">Your Transactions</CardTitle>
                      <p className="text-slate-300 text-sm">
                        Portfolio calculation in progress. Assets will appear once prices are fetched.
                      </p>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow className="border-white/20">
                              <TableHead className="text-slate-300">Date</TableHead>
                              <TableHead className="text-slate-300">Type</TableHead>
                              <TableHead className="text-slate-300">Symbol</TableHead>
                              <TableHead className="text-slate-300">Quantity</TableHead>
                              <TableHead className="text-slate-300">Price</TableHead>
                              <TableHead className="text-slate-300">Total</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {portfolioData.transactions.map((transaction) => (
                              <TableRow key={transaction.id} className="border-white/10">
                                <TableCell className="text-white">
                                  {new Date(transaction.date).toLocaleDateString()}
                                </TableCell>
                                <TableCell>
                                  <Badge
                                    className={
                                      transaction.type === "buy"
                                        ? "bg-green-500/20 text-green-400"
                                        : "bg-red-500/20 text-red-400"
                                    }
                                  >
                                    {transaction.type.toUpperCase()}
                                  </Badge>
                                </TableCell>
                                <TableCell className="text-white font-medium">{transaction.symbol}</TableCell>
                                <TableCell className="text-white">{transaction.quantity}</TableCell>
                                <TableCell className="text-white">${transaction.price.toLocaleString()}</TableCell>
                                <TableCell className="text-white font-medium">
                                  ${transaction.total.toLocaleString()}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Assets Table - only show if we have assets */}
                {portfolioData && portfolioData.assets.length > 0 && (
                  <Card className="bg-white/10 backdrop-blur-md border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white">Your Assets (Real-Time Prices)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow className="border-white/20">
                              <TableHead className="text-slate-300">Asset</TableHead>
                              <TableHead className="text-slate-300">Holdings</TableHead>
                              <TableHead className="text-slate-300">Avg Buy Price</TableHead>
                              <TableHead className="text-slate-300">Current Price</TableHead>
                              <TableHead className="text-slate-300">Value</TableHead>
                              <TableHead className="text-slate-300">P&L</TableHead>
                              <TableHead className="text-slate-300">24h Change</TableHead>
                              <TableHead className="text-slate-300">Allocation</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {portfolioData.assets.map((asset) => (
                              <TableRow key={asset.symbol} className="border-white/10">
                                <TableCell className="text-white font-medium">
                                  <div className="flex items-center space-x-2">
                                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                      {asset.symbol.slice(0, 2)}
                                    </div>
                                    <div>
                                      <div className="font-medium">{asset.symbol}</div>
                                      <div className="text-slate-400 text-sm">{asset.name}</div>
                                    </div>
                                  </div>
                                </TableCell>
                                <TableCell className="text-white">
                                  {showBalance ? asset.holdings.toFixed(6) : "••••••"}
                                </TableCell>
                                <TableCell className="text-white">
                                  $
                                  {asset.avgBuyPrice.toLocaleString(undefined, {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                  })}
                                </TableCell>
                                <TableCell className="text-white font-medium">
                                  $
                                  {asset.currentPrice.toLocaleString(undefined, {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                  })}
                                </TableCell>
                                <TableCell className="text-white font-medium">
                                  {showBalance
                                    ? `$${asset.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                                    : "••••••"}
                                </TableCell>
                                <TableCell>
                                  <div
                                    className={`flex items-center ${
                                      asset.profitLoss >= 0 ? "text-green-400" : "text-red-400"
                                    }`}
                                  >
                                    {asset.profitLoss >= 0 ? (
                                      <TrendingUp className="h-4 w-4 mr-1" />
                                    ) : (
                                      <TrendingDown className="h-4 w-4 mr-1" />
                                    )}
                                    <div>
                                      <div className="font-medium">
                                        {showBalance ? (
                                          <>
                                            {asset.profitLoss >= 0 ? "+" : ""}${Math.abs(asset.profitLoss).toFixed(2)}
                                          </>
                                        ) : (
                                          "••••"
                                        )}
                                      </div>
                                      <div className="text-xs">
                                        {showBalance ? (
                                          <>
                                            {asset.profitLossPercent >= 0 ? "+" : ""}
                                            {asset.profitLossPercent.toFixed(2)}%
                                          </>
                                        ) : (
                                          "••••%"
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div
                                    className={`flex items-center ${
                                      asset.change24h >= 0 ? "text-green-400" : "text-red-400"
                                    }`}
                                  >
                                    {asset.change24h >= 0 ? (
                                      <TrendingUp className="h-4 w-4 mr-1" />
                                    ) : (
                                      <TrendingDown className="h-4 w-4 mr-1" />
                                    )}
                                    {Math.abs(asset.change24h).toFixed(2)}%
                                  </div>
                                </TableCell>
                                <TableCell className="text-white">
                                  <div className="flex items-center space-x-2">
                                    <div className="w-16 bg-white/20 rounded-full h-2">
                                      <div
                                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                                        style={{ width: `${asset.allocation}%` }}
                                      />
                                    </div>
                                    <span className="text-sm">{asset.allocation.toFixed(1)}%</span>
                                  </div>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </>
            )}
          </TabsContent>

          {/* KYC Tab */}
          <TabsContent value="kyc" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">KYC Verification</h2>
                <p className="text-slate-300">Complete your identity verification to unlock all features</p>
              </div>
              <Badge
                className={`${
                  safeUser.kycStatus === "approved"
                    ? "bg-green-500/20 text-green-400 border-green-500/30"
                    : safeUser.kycStatus === "pending"
                      ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                      : safeUser.kycStatus === "rejected"
                        ? "bg-red-500/20 text-red-400 border-red-500/30"
                        : "bg-slate-500/20 text-slate-400 border-slate-500/30"
                }`}
              >
                {safeUser.kycStatus === "approved" && <CheckCircle className="h-4 w-4 mr-1" />}
                {safeUser.kycStatus === "pending" && <Clock className="h-4 w-4 mr-1" />}
                {safeUser.kycStatus === "rejected" && <AlertCircle className="h-4 w-4 mr-1" />}
                {safeUser.kycStatus === "not_started" && <User className="h-4 w-4 mr-1" />}
                {(safeUser.kycStatus || "not_started").replace("_", " ").toUpperCase()}
              </Badge>
            </div>

            {safeUser.kycStatus === "approved" ? (
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardContent className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">KYC Verified</h3>
                    <p className="text-slate-300">Your identity has been successfully verified</p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <KYCForm user={safeUser} />
            )}
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Support Center</h2>
              <p className="text-slate-300">Get help with your account and trading questions</p>
            </div>

            {/* Support Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <MessageSquare className="h-5 w-5 mr-2 text-blue-400" />
                    Live Chat
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 text-sm mb-4">Get instant help from our support team</p>
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                    Start Chat
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Mail className="h-5 w-5 mr-2 text-green-400" />
                    Email Support
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 text-sm mb-4">Send us a detailed message about your issue</p>
                  <Button
                    variant="outline"
                    className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                    onClick={() => router.push("/support")}
                  >
                    Create Ticket
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Phone className="h-5 w-5 mr-2 text-purple-400" />
                    Phone Support
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 text-sm mb-4">Call us for urgent account issues</p>
                  <Button
                    variant="outline"
                    className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    +1 (555) 123-4567
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* FAQ Section */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {faqData.map((faq, index) => (
                  <div key={index} className="border-b border-white/10 last:border-b-0 pb-4 last:pb-0">
                    <button
                      className="flex items-center justify-between w-full text-left"
                      onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                    >
                      <span className="text-white font-medium">{faq.question}</span>
                      {expandedFAQ === index ? (
                        <ChevronUp className="h-4 w-4 text-slate-400" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-slate-400" />
                      )}
                    </button>
                    {expandedFAQ === index && <div className="mt-3 text-slate-300 text-sm">{faq.answer}</div>}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Admin Tab */}
          {safeUser.isAdmin && (
            <TabsContent value="admin" className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Admin Panel</h2>
                <p className="text-slate-300">Manage platform operations and user accounts</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card
                  className="bg-white/10 backdrop-blur-md border-white/20 cursor-pointer hover:bg-white/15 transition-colors"
                  onClick={() => router.push("/admin")}
                >
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Users className="h-5 w-5 mr-2 text-blue-400" />
                      User Management
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300 text-sm">Manage user accounts and KYC status</p>
                  </CardContent>
                </Card>

                <Card
                  className="bg-white/10 backdrop-blur-md border-white/20 cursor-pointer hover:bg-white/15 transition-colors"
                  onClick={() => router.push("/admin")}
                >
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2 text-green-400" />
                      Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300 text-sm">View platform analytics and metrics</p>
                  </CardContent>
                </Card>

                <Card
                  className="bg-white/10 backdrop-blur-md border-white/20 cursor-pointer hover:bg-white/15 transition-colors"
                  onClick={() => router.push("/admin")}
                >
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <FileText className="h-5 w-5 mr-2 text-purple-400" />
                      Content Management
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-300 text-sm">Manage news, pages, and content</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          )}
        </Tabs>

        {/* Add Transaction Modal */}
        <AddTransactionModal
          isOpen={showAddTransaction}
          onClose={() => setShowAddTransaction(false)}
          onSubmit={handleAddTransaction}
          userId={safeUser.id}
        />
      </div>
    </div>
  )
}
