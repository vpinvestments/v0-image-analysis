"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Activity,
  Plus,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Shield,
  PieChart,
  LineChart,
  RefreshCw,
  AlertTriangle,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"

import type {
  DashboardStats,
  PortfolioData,
  SupportCategory,
  SupportMessage,
  SupportTicket,
  UserType,
  WalletType,
} from "@/types/dashboard"

interface DashboardClientProps {
  user: UserType
}

const categories: SupportCategory[] = [
  { id: "account", name: "Account Issues", description: "Login, registration, profile problems", icon: "User" },
  { id: "trading", name: "Trading Support", description: "Trading platform, orders, positions", icon: "Zap" },
  {
    id: "payments",
    name: "Payments & Billing",
    description: "Deposits, withdrawals, billing issues",
    icon: "CreditCard",
  },
  { id: "technical", name: "Technical Issues", description: "Website bugs, app problems", icon: "Settings" },
  { id: "security", name: "Security Concerns", description: "Account security, suspicious activity", icon: "Shield" },
  { id: "general", name: "General Inquiry", description: "Other questions and feedback", icon: "HelpCircle" },
]

export default function DashboardClient({ user }: DashboardClientProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("overview")
  const [supportActiveTab, setSupportActiveTab] = useState("tickets")
  const [showAddTransaction, setShowAddTransaction] = useState(false)
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null)
  const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null)
  const [showBalance, setShowBalance] = useState(true)

  // Wallet state
  const [wallets, setWallets] = useState<WalletType[]>([])
  const [showWalletCreation, setShowWalletCreation] = useState(false)
  const [selectedWallet, setSelectedWallet] = useState<WalletType | null>(null)
  const [showSendTransaction, setShowSendTransaction] = useState(false)
  const [showTransactionHistory, setShowTransactionHistory] = useState(false)

  // Support ticket state
  const [tickets, setTickets] = useState<SupportTicket[]>([])
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null)
  const [ticketMessages, setTicketMessages] = useState<SupportMessage[]>([])
  const [showTicketDialog, setShowTicketDialog] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [replyMessage, setReplyMessage] = useState("")

  // New ticket form state
  const [newTicket, setNewTicket] = useState({
    subject: "",
    message: "",
    category: "",
    priority: "medium",
    name: user?.name || "",
    email: user?.email || "",
  })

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

  // Wallet management functions
  const fetchWallets = async () => {
    try {
      const token = getAuthToken()
      const response = await fetch(`/api/wallet/user/${safeUser.id}`, {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
          "Content-Type": "application/json",
        },
      })

      if (response.ok) {
        const data = await response.json()
        setWallets(data.wallets || [])
      }
    } catch (error) {
      console.error("Error fetching wallets:", error)
    }
  }

  const handleWalletAction = (action: string, wallet: WalletType) => {
    setSelectedWallet(wallet)

    switch (action) {
      case "send":
        setShowSendTransaction(true)
        break
      case "viewTransactions":
        setShowTransactionHistory(true)
        break
      case "delete":
        handleDeleteWallet(wallet)
        break
      default:
        break
    }
  }

  const handleDeleteWallet = async (wallet: WalletType) => {
    if (!confirm(`Are you sure you want to delete wallet "${wallet.name}"?`)) {
      return
    }

    try {
      const token = getAuthToken()
      const response = await fetch(`/api/wallet/${wallet.id}`, {
        method: "DELETE",
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
          "Content-Type": "application/json",
        },
      })

      if (response.ok) {
        setWallets((prev) => prev.filter((w) => w.id !== wallet.id))
        toast({
          title: "Wallet Deleted",
          description: `Wallet "${wallet.name}" has been deleted successfully`,
        })
      } else {
        throw new Error("Failed to delete wallet")
      }
    } catch (error) {
      console.error("Error deleting wallet:", error)
      toast({
        title: "Error",
        description: "Failed to delete wallet. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleCreateWallet = async (walletData: any) => {
    try {
      const token = getAuthToken()
      const response = await fetch("/api/wallet/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify({
          ...walletData,
          userId: safeUser.id,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setWallets((prev) => [...prev, data.wallet])
        setShowWalletCreation(false)
        toast({
          title: "Wallet Created",
          description: `${walletData.type === "multisig" ? "Multi-signature" : "Single signature"} wallet "${walletData.name}" created successfully`,
        })
      } else {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to create wallet")
      }
    } catch (error) {
      console.error("Error creating wallet:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to create wallet. Please try again.",
        variant: "destructive",
      })
    }
  }

  useEffect(() => {
    if (safeUser.id) {
      loadDashboardData()
      fetchTickets()
      fetchWallets()
    }
  }, [safeUser.id])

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
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Portfolio Overview</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Add portfolio content here */}
                <p className="text-white">This is where the portfolio overview will go.</p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Wallets Tab */}
          <TabsContent value="wallets" className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white">Cryptocurrency Wallets</h2>
                <p className="text-slate-300">Create and manage your secure cryptocurrency wallets</p>
              </div>
              <Button
                onClick={() => setShowWalletCreation(true)}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Wallet
              </Button>
            </div>

            {/* Wallet Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Wallets</CardTitle>
                  <Shield className="h-4 w-4 text-blue-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{wallets.length}</div>
                  <p className="text-xs text-slate-300">Active wallets</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Single Sig</CardTitle>
                  <Shield className="h-4 w-4 text-green-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{wallets.filter((w) => w.type === "single").length}</div>
                  <p className="text-xs text-slate-300">Standard wallets</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Multi Sig</CardTitle>
                  <Shield className="h-4 w-4 text-purple-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{wallets.filter((w) => w.type === "multisig").length}</div>
                  <p className="text-xs text-slate-300">Secure wallets</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Value</CardTitle>
                  <DollarSign className="h-4 w-4 text-yellow-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    $
                    {wallets.reduce((sum, wallet) => sum + Number.parseFloat(wallet.balance?.usd || "0"), 0).toFixed(2)}
                  </div>
                  <p className="text-xs text-slate-300">Combined balance</p>
                </CardContent>
              </Card>
            </div>

            {/* Wallets List */}
            {wallets.length === 0 ? (
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardContent className="text-center py-12">
                  <Shield className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">No Wallets Created</h3>
                  <p className="text-slate-300 mb-6">
                    Create your first cryptocurrency wallet to start managing your digital assets securely
                  </p>
                  <Button
                    onClick={() => setShowWalletCreation(true)}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Create First Wallet
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {wallets.map((wallet) => (
                  <Card key={wallet.id} className="bg-white/10 backdrop-blur-md border-white/20">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-white flex items-center">
                          <Shield
                            className={`h-5 w-5 mr-2 ${wallet.type === "multisig" ? "text-purple-400" : "text-green-400"}`}
                          />
                          {wallet.name}
                        </CardTitle>
                        <Badge variant={wallet.type === "multisig" ? "default" : "secondary"}>
                          {wallet.type === "multisig" ? "Multi-Sig" : "Single-Sig"}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-slate-300 text-sm">Address</p>
                        <p className="text-white font-mono text-xs break-all">{wallet.address}</p>
                      </div>

                      <div>
                        <p className="text-slate-300 text-sm">Network</p>
                        <p className="text-white capitalize">{wallet.network}</p>
                      </div>

                      {wallet.balance && (
                        <div>
                          <p className="text-slate-300 text-sm">Balance</p>
                          <p className="text-white font-bold">
                            {wallet.balance.eth} ETH
                            <span className="text-slate-400 text-sm ml-2">
                              (${Number.parseFloat(wallet.balance.usd || "0").toFixed(2)})
                            </span>
                          </p>
                        </div>
                      )}

                      {wallet.type === "multisig" && wallet.threshold && (
                        <div>
                          <p className="text-slate-300 text-sm">Threshold</p>
                          <p className="text-white">
                            {wallet.threshold} of {wallet.owners?.length || 0} signatures required
                          </p>
                        </div>
                      )}

                      <div className="flex gap-2 pt-4">
                        <Button
                          size="sm"
                          onClick={() => handleWalletAction("send", wallet)}
                          className="flex-1 bg-blue-600 hover:bg-blue-700"
                        >
                          Send
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleWalletAction("viewTransactions", wallet)}
                          className="flex-1 border-white/20 text-white hover:bg-white/10"
                        >
                          History
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleWalletAction("delete", wallet)}
                          className="border-red-500/50 text-red-400 hover:bg-red-500/20"
                        >
                          Delete
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Trading Tab */}
          <TabsContent value="trading" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Trading Platform</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Add trading platform content here */}
                <p className="text-white">This is where the trading platform will go.</p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Referrals Tab */}
          <TabsContent value="referrals" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Referral Program</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Add referral program content here */}
                <p className="text-white">This is where the referral program information will go.</p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analysis Tab */}
          <TabsContent value="analysis" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Portfolio Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Add portfolio analysis content here */}
                <p className="text-white">This is where the portfolio analysis tools will go.</p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Support Center</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Add support center content here */}
                <p className="text-white">This is where the support center will go.</p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* KYC Tab */}
          <TabsContent value="kyc" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">KYC Verification</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Add KYC verification content here */}
                <p className="text-white">This is where the KYC verification process will go.</p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Admin Tab */}
          {safeUser.isAdmin && (
            <TabsContent value="admin" className="space-y-6">
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Admin Dashboard</CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Add admin dashboard content here */}
                  <p className="text-white">This is where the admin dashboard will go.</p>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  )

  async function fetchPortfolioData() {
    try {
      const token = getAuthToken()
      const response = await fetch("/api/portfolio", {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      return data.portfolio
    } catch (error) {
      console.error("Failed to fetch portfolio data:", error)
      return null
    }
  }

  async function refreshData() {
    setLoading(true)
    setError(null)

    try {
      // Fetch portfolio data with real prices
      const portfolioResult = await fetchPortfolioData()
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

      toast({
        title: "Dashboard Refreshed",
        description: "Portfolio data has been updated.",
      })
    } catch (error) {
      console.error("Error refreshing data:", error)
      setError("Failed to refresh data. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  // Support ticket functions
  const fetchTickets = async () => {
    try {
      const token = getAuthToken()
      const response = await fetch(`/api/support/tickets/user/${safeUser.id}`, {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
          "Content-Type": "application/json",
        },
      })

      if (response.ok) {
        const data = await response.json()
        setTickets(data.tickets || [])
      }
    } catch (error) {
      console.error("Error fetching tickets:", error)
    }
  }
}
