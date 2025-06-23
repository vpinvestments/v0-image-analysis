"use client"

import React, { useEffect, useMemo, useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Shield,
  CreditCard,
  Wallet,
  TrendingUp,
  DollarSign,
  PieChart,
  Plus,
  RefreshCw,
  CheckCircle,
  Clock,
  AlertTriangle,
  BarChart3,
  Settings,
  Crown,
  LineChart,
  Calculator,
  MessageSquare,
} from "lucide-react"
import KYCForm from "@/components/KYCForm"
import WalletCreationModal from "@/components/wallet/WalletCreationModal"
import WalletCard from "@/components/wallet/WalletCard"
import SendTransactionModal from "@/components/wallet/SendTransactionModal"
import { useToast } from "@/components/ui/use-toast"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { useRouter } from "next/navigation"

interface Subscription {
  id: string
  planName: string
  amount: number
  status: string
  startDate: string
  nextBilling?: string
}

interface WalletInterface {
  id: string
  name: string
  type: "single" | "multisig"
  address: string
  balance: {
    eth: string
    usd: string
  }
  network: string
  owners?: string[]
  threshold?: number
  deploymentStatus?: string
  safeVersion?: string
  createdAt: string
}

function DashboardClient() {
  const { user } = useAuth()
  const { toast } = useToast()
  const router = useRouter()
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([])
  const [wallets, setWallets] = useState<WalletInterface[]>([])
  const [isLoadingSubscriptions, setIsLoadingSubscriptions] = useState(true)
  const [isLoadingWallets, setIsLoadingWallets] = useState(true)
  const [showWalletModal, setShowWalletModal] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)
  const [selectedWallet, setSelectedWallet] = useState<WalletInterface | null>(null)
  const [showSendModal, setShowSendModal] = useState(false)
  const [showTransactionsDialog, setShowTransactionsDialog] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  // Check if user is admin
  const isAdmin = user?.email === "admin@vpinvestments.com" || user?.isAdmin

  // Create a stable wallet action handler
  const createWalletActionHandler = (
    setSelectedWallet: React.Dispatch<React.SetStateAction<WalletInterface | null>>,
    setShowSendModal: React.Dispatch<React.SetStateAction<boolean>>,
    setShowTransactionsDialog: React.Dispatch<React.SetStateAction<boolean>>,
    setShowDeleteConfirm: React.Dispatch<React.SetStateAction<boolean>>,
  ) => {
    return (action: string, wallet: WalletInterface) => {
      setSelectedWallet(wallet)

      switch (action) {
        case "send":
          setShowSendModal(true)
          break
        case "viewTransactions":
          setShowTransactionsDialog(true)
          break
        case "delete":
          setShowDeleteConfirm(true)
          break
        default:
          console.error("Unknown wallet action:", action)
      }
    }
  }

  const handleWalletAction = useMemo(() => {
    return createWalletActionHandler(
      setSelectedWallet,
      setShowSendModal,
      setShowTransactionsDialog,
      setShowDeleteConfirm,
    )
  }, [setSelectedWallet, setShowSendModal, setShowTransactionsDialog, setShowDeleteConfirm])

  // Load data on mount and when user.id or refreshKey changes
  useEffect(() => {
    async function loadData() {
      if (!user?.id) return

      // Fetch subscriptions
      try {
        setIsLoadingSubscriptions(true)
        const response = await fetch(`/api/vp-vault/subscriptions?userId=${user.id}&_=${Date.now()}`)
        if (response.ok) {
          const data = await response.json()
          setSubscriptions(data.subscriptions || [])
        }
      } catch (error) {
        console.error("Error fetching subscriptions:", error)
      } finally {
        setIsLoadingSubscriptions(false)
      }

      // Fetch wallets
      try {
        setIsLoadingWallets(true)
        const response = await fetch(`/api/wallet/user/${user.id}?_=${Date.now()}`)
        if (response.ok) {
          const data = await response.json()
          setWallets(data.wallets || [])
        }
      } catch (error) {
        console.error("Error fetching wallets:", error)
      } finally {
        setIsLoadingWallets(false)
      }
    }

    loadData()
  }, [user?.id, refreshKey])

  // Calculate portfolio statistics
  const portfolioStats = useMemo(() => {
    const totalSubscriptionValue = subscriptions.reduce((sum, sub) => {
      if (sub.status === "active") {
        return sum + (sub.amount || 0)
      }
      return sum
    }, 0)

    const totalWalletValue = wallets.reduce((sum, wallet) => {
      return sum + Number.parseFloat(wallet.balance?.usd || "0")
    }, 0)

    const totalPortfolioValue = totalSubscriptionValue + totalWalletValue

    const activeSubscriptions = subscriptions.filter((sub) => sub.status === "active").length
    const totalWallets = wallets.length

    return {
      totalPortfolioValue,
      totalSubscriptionValue,
      totalWalletValue,
      activeSubscriptions,
      totalWallets,
      monthlyGrowth: 12.5, // Mock data
    }
  }, [subscriptions, wallets])

  // Get KYC status
  const kycStatus = user?.kycStatus || "pending"
  const kycStatusConfig = {
    pending: { color: "bg-yellow-500", text: "Pending Review", icon: Clock },
    approved: { color: "bg-green-500", text: "Approved", icon: CheckCircle },
    rejected: { color: "bg-red-500", text: "Rejected", icon: AlertTriangle },
  }

  const currentKycConfig = kycStatusConfig[kycStatus as keyof typeof kycStatusConfig] || kycStatusConfig.pending

  // Stable event handlers
  const handleRefresh = React.useCallback(() => {
    setRefreshKey((prev) => prev + 1)
  }, [])

  const handleWalletCreated = React.useCallback(() => {
    setShowWalletModal(false)
    setRefreshKey((prev) => prev + 1)
    toast({
      title: "Wallet Created",
      description: "Your new wallet has been created successfully.",
    })
  }, [toast])

  const handleTransactionSent = React.useCallback(() => {
    setShowSendModal(false)
    setSelectedWallet(null)
    setRefreshKey((prev) => prev + 1)
  }, [])

  const handleDeleteWallet = React.useCallback(async () => {
    if (!selectedWallet) return

    try {
      const response = await fetch(`/api/wallet/${selectedWallet.id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        toast({
          title: "Wallet Deleted",
          description: "The wallet has been deleted successfully.",
        })
        setRefreshKey((prev) => prev + 1)
      } else {
        toast({
          title: "Error",
          description: "Failed to delete the wallet. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error deleting wallet:", error)
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      })
    } finally {
      setShowDeleteConfirm(false)
      setSelectedWallet(null)
    }
  }, [selectedWallet, toast])

  const handleCloseWalletModal = React.useCallback(() => {
    setShowWalletModal(false)
  }, [])

  const handleCloseSendModal = React.useCallback(() => {
    setShowSendModal(false)
    setSelectedWallet(null)
  }, [])

  const handleCloseTransactionsDialog = React.useCallback(() => {
    setShowTransactionsDialog(false)
    setSelectedWallet(null)
  }, [])

  const handleCloseDeleteConfirm = React.useCallback(() => {
    setShowDeleteConfirm(false)
    setSelectedWallet(null)
  }, [])

  const handleOpenWalletModal = React.useCallback(() => {
    setShowWalletModal(true)
  }, [])

  const handleNavigateToSubscription = React.useCallback(() => {
    router.push("/dashboard/vp-vault-subscription")
  }, [router])

  const handleNavigateToPortfolio = React.useCallback(() => {
    router.push("/dashboard/portfolio")
  }, [router])

  const handleNavigateToTradingAPIs = React.useCallback(() => {
    router.push("/dashboard/trading-apis")
  }, [router])

  const handleNavigateToAdmin = React.useCallback(() => {
    router.push("/admin")
  }, [router])

  const handleNavigateToTechnicalAnalysis = React.useCallback(() => {
    router.push("/dashboard/technical-analysis")
  }, [router])

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Loading Dashboard...</h2>
          <p className="text-gray-600">Please wait while we load your information.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name || "User"}</h1>
            <p className="text-gray-600 mt-1">Manage your investments and portfolio</p>
            {isAdmin && (
              <Badge variant="secondary" className="mt-2">
                <Crown className="h-3 w-3 mr-1" />
                Administrator
              </Badge>
            )}
          </div>
          <Button onClick={handleRefresh} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Portfolio Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Portfolio</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${portfolioStats.totalPortfolioValue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+{portfolioStats.monthlyGrowth}% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Subscriptions</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{portfolioStats.activeSubscriptions}</div>
              <p className="text-xs text-muted-foreground">
                ${portfolioStats.totalSubscriptionValue.toLocaleString()} total value
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Crypto Wallets</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{portfolioStats.totalWallets}</div>
              <p className="text-xs text-muted-foreground">
                ${portfolioStats.totalWalletValue.toLocaleString()} total balance
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Performance</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+{portfolioStats.monthlyGrowth}%</div>
              <p className="text-xs text-muted-foreground">Monthly growth rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className={`grid w-full ${isAdmin ? "grid-cols-8" : "grid-cols-7"}`}>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            <TabsTrigger value="wallets">Wallets</TabsTrigger>
            <TabsTrigger value="trading">Trading</TabsTrigger>
            <TabsTrigger value="analysis">Technical Analysis</TabsTrigger>
            <TabsTrigger value="support">Support</TabsTrigger>
            <TabsTrigger value="kyc">KYC</TabsTrigger>
            {isAdmin && <TabsTrigger value="admin">Admin</TabsTrigger>}
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Quick Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-500 rounded-lg">
                      <DollarSign className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-blue-600 font-medium">Total Portfolio</p>
                      <p className="text-xl font-bold text-blue-900">
                        ${portfolioStats.totalPortfolioValue.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-green-500 rounded-lg">
                      <TrendingUp className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-green-600 font-medium">Monthly Growth</p>
                      <p className="text-xl font-bold text-green-900">+{portfolioStats.monthlyGrowth}%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-purple-500 rounded-lg">
                      <Wallet className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-purple-600 font-medium">Active Wallets</p>
                      <p className="text-xl font-bold text-purple-900">{portfolioStats.totalWallets}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-orange-500 rounded-lg">
                      <CreditCard className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-orange-600 font-medium">Subscriptions</p>
                      <p className="text-xl font-bold text-orange-900">{portfolioStats.activeSubscriptions}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Portfolio Management */}
              <Card
                className="hover:shadow-lg transition-shadow cursor-pointer h-80 flex flex-col"
                onClick={handleNavigateToPortfolio}
              >
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="p-2 bg-blue-500 rounded-lg">
                      <BarChart3 className="h-5 w-5 text-white" />
                    </div>
                    <span>Portfolio Tracker</span>
                  </CardTitle>
                  <CardDescription className="text-sm">
                    Track your cryptocurrency investments with real-time data and professional analytics
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Total Value:</span>
                      <span className="font-semibold">${portfolioStats.totalPortfolioValue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>24h Change:</span>
                      <span className="font-semibold text-green-600">+{portfolioStats.monthlyGrowth}%</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Open Portfolio
                  </Button>
                </CardContent>
              </Card>

              {/* Trading Signals */}
              <Card
                className="hover:shadow-lg transition-shadow cursor-pointer h-80 flex flex-col"
                onClick={() => router.push("/dashboard/trading-signals")}
              >
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="p-2 bg-green-500 rounded-lg">
                      <LineChart className="h-5 w-5 text-white" />
                    </div>
                    <span>VP-PRO Trading Signals</span>
                  </CardTitle>
                  <CardDescription className="text-sm">
                    AI-powered BUY/SELL signals with 85% accuracy rate and real-time market analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Success Rate:</span>
                      <span className="font-semibold text-green-600">85%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Active Signals:</span>
                      <span className="font-semibold">12</span>
                    </div>
                    <Badge variant="secondary" className="w-full justify-center">
                      Premium Feature - $299
                    </Badge>
                  </div>
                  <Button className="w-full mt-4">
                    <LineChart className="h-4 w-4 mr-2" />
                    View Signals
                  </Button>
                </CardContent>
              </Card>

              {/* Technical Analysis */}
              <Card
                className="hover:shadow-lg transition-shadow cursor-pointer h-80 flex flex-col"
                onClick={handleNavigateToTechnicalAnalysis}
              >
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="p-2 bg-purple-500 rounded-lg">
                      <TrendingUp className="h-5 w-5 text-white" />
                    </div>
                    <span>AI Technical Analysis</span>
                  </CardTitle>
                  <CardDescription className="text-sm">
                    Advanced technical indicators combined with social sentiment analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Indicators:</span>
                      <span className="font-semibold">RSI, MACD, BB</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Sentiment:</span>
                      <span className="font-semibold text-blue-600">Bullish</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Open Analysis
                  </Button>
                </CardContent>
              </Card>

              {/* Crypto Tax Calculator */}
              <Card
                className="hover:shadow-lg transition-shadow cursor-pointer h-80 flex flex-col"
                onClick={() => router.push("/dashboard/crypto-tax")}
              >
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="p-2 bg-emerald-500 rounded-lg">
                      <Calculator className="h-5 w-5 text-white" />
                    </div>
                    <span>Crypto Tax Calculator</span>
                  </CardTitle>
                  <CardDescription className="text-sm">
                    Generate professional tax reports for cryptocurrency transactions in under 20 minutes
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Supported Countries:</span>
                      <span className="font-semibold">20+</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Report Types:</span>
                      <span className="font-semibold">Form 8949, Schedule D</span>
                    </div>
                    <Badge variant="secondary" className="w-full justify-center">
                      Professional Tax Reports
                    </Badge>
                  </div>
                  <Button className="w-full mt-4">
                    <Calculator className="h-4 w-4 mr-2" />
                    Calculate Taxes
                  </Button>
                </CardContent>
              </Card>

              {/* Crypto Wallets */}
              <Card
                className="hover:shadow-lg transition-shadow cursor-pointer h-80 flex flex-col"
                onClick={handleOpenWalletModal}
              >
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="p-2 bg-indigo-500 rounded-lg">
                      <Wallet className="h-5 w-5 text-white" />
                    </div>
                    <span>Crypto Wallets</span>
                  </CardTitle>
                  <CardDescription className="text-sm">
                    Secure multi-signature wallets with Safe integration for DeFi and trading
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Active Wallets:</span>
                      <span className="font-semibold">{portfolioStats.totalWallets}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Total Balance:</span>
                      <span className="font-semibold">${portfolioStats.totalWalletValue.toLocaleString()}</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Wallet
                  </Button>
                </CardContent>
              </Card>

              {/* Trading APIs */}
              <Card
                className="hover:shadow-lg transition-shadow cursor-pointer h-80 flex flex-col"
                onClick={handleNavigateToTradingAPIs}
              >
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="p-2 bg-red-500 rounded-lg">
                      <Settings className="h-5 w-5 text-white" />
                    </div>
                    <span>Trading APIs</span>
                  </CardTitle>
                  <CardDescription className="text-sm">
                    Connect Binance, KuCoin, and OKX for automated Bitcoin and Ethereum futures trading
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Connected APIs:</span>
                      <span className="font-semibold">0</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Supported:</span>
                      <span className="font-semibold">BTC, ETH Futures</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4">
                    <Settings className="h-4 w-4 mr-2" />
                    Connect APIs
                  </Button>
                </CardContent>
              </Card>

              {/* VP Vault Subscription */}
              <Card
                className="hover:shadow-lg transition-shadow cursor-pointer h-80 flex flex-col"
                onClick={handleNavigateToSubscription}
              >
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="p-2 bg-yellow-500 rounded-lg">
                      <Crown className="h-5 w-5 text-white" />
                    </div>
                    <span>VP Vault Premium</span>
                  </CardTitle>
                  <CardDescription className="text-sm">
                    Premium investment strategies and exclusive market insights from VP Investments
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Status:</span>
                      <span className="font-semibold">
                        {portfolioStats.activeSubscriptions > 0 ? "Active" : "Inactive"}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Value:</span>
                      <span className="font-semibold">${portfolioStats.totalSubscriptionValue.toLocaleString()}</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4">
                    <Crown className="h-4 w-4 mr-2" />
                    {portfolioStats.activeSubscriptions > 0 ? "Manage" : "Subscribe"}
                  </Button>
                </CardContent>
              </Card>

              {/* AI Market Analysis */}
              <Card
                className="hover:shadow-lg transition-shadow cursor-pointer h-80 flex flex-col"
                onClick={() => router.push("/dashboard/ai-market-analysis")}
              >
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="p-2 bg-cyan-500 rounded-lg">
                      <PieChart className="h-5 w-5 text-white" />
                    </div>
                    <span>AI Market Analysis</span>
                  </CardTitle>
                  <CardDescription className="text-sm">
                    AI-powered 3-month market outlook based on CoinGecko reports and real-time data analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Market Outlook:</span>
                      <span className="font-semibold text-green-600">Bullish</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Confidence:</span>
                      <span className="font-semibold">78%</span>
                    </div>
                    <Badge variant="secondary" className="w-full justify-center">
                      AI-Powered Reports
                    </Badge>
                  </div>
                  <Button className="w-full mt-4">
                    <PieChart className="h-4 w-4 mr-2" />
                    View Analysis
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Market Overview Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <div className="p-2 bg-gray-500 rounded-lg">
                    <PieChart className="h-5 w-5 text-white" />
                  </div>
                  <span>Market Overview</span>
                </CardTitle>
                <CardDescription>Quick access to market analysis and cryptocurrency data</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" onClick={() => router.push("/market-analysis")} className="h-16 flex-col">
                    <LineChart className="h-5 w-5 mb-1" />
                    <span className="text-xs">Market Analysis</span>
                  </Button>
                  <Button variant="outline" onClick={() => router.push("/crypto-rankings")} className="h-16 flex-col">
                    <BarChart3 className="h-5 w-5 mb-1" />
                    <span className="text-xs">Crypto Rankings</span>
                  </Button>
                  <Button variant="outline" onClick={() => router.push("/crypto-news")} className="h-16 flex-col">
                    <TrendingUp className="h-5 w-5 mb-1" />
                    <span className="text-xs">Crypto News</span>
                  </Button>
                  <Button variant="outline" onClick={() => router.push("/market-overview")} className="h-16 flex-col">
                    <PieChart className="h-5 w-5 mb-1" />
                    <span className="text-xs">Market Data</span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => router.push("/dashboard/crypto-tax")}
                    className="h-16 flex-col"
                  >
                    <Calculator className="h-5 w-5 mb-1" />
                    <span className="text-xs">Tax Calculator</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Investment Portfolio</span>
                  <Button onClick={handleNavigateToPortfolio}>
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Open Portfolio Tracker
                  </Button>
                </CardTitle>
                <CardDescription>Your active subscriptions and investments</CardDescription>
              </CardHeader>
              <CardContent>
                {isLoadingSubscriptions ? (
                  <div className="text-center py-8">
                    <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-600">Loading subscriptions...</p>
                  </div>
                ) : subscriptions.length > 0 ? (
                  <div className="space-y-4">
                    {subscriptions.map((subscription) => (
                      <div key={subscription.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold">{subscription.planName}</h3>
                            <p className="text-sm text-gray-600">
                              Started: {new Date(subscription.startDate).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">${subscription.amount.toLocaleString()}</p>
                            <Badge variant={subscription.status === "active" ? "default" : "secondary"}>
                              {subscription.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <CreditCard className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No Active Subscriptions</h3>
                    <p className="text-gray-600 mb-4">Start your investment journey with VP Vault</p>
                    <Button onClick={handleNavigateToSubscription}>Start VP Vault Subscription</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Wallets Tab */}
          <TabsContent value="wallets" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Cryptocurrency Wallets</span>
                  <Button onClick={handleOpenWalletModal} size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Wallet
                  </Button>
                </CardTitle>
                <CardDescription>Manage your crypto wallets and transactions</CardDescription>
              </CardHeader>
              <CardContent>
                {isLoadingWallets ? (
                  <div className="text-center py-8">
                    <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-600">Loading wallets...</p>
                  </div>
                ) : wallets.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {wallets.map((wallet) => (
                      <WalletCard key={wallet.id} wallet={wallet} onUpdate={handleWalletAction} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Wallet className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No Wallets Created</h3>
                    <p className="text-gray-600 mb-4">Create your first cryptocurrency wallet to get started</p>
                    <Button onClick={handleOpenWalletModal}>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Your First Wallet
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Trading Tab */}
          <TabsContent value="trading" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Trading APIs & Portfolio</span>
                  <Button onClick={handleNavigateToTradingAPIs}>
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Manage Trading APIs
                  </Button>
                </CardTitle>
                <CardDescription>Connect exchanges and track your trading portfolio</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Portfolio Tracker</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-4">
                        Track your cryptocurrency investments with real-time data and professional analytics.
                      </p>
                      <Button onClick={handleNavigateToPortfolio} className="w-full">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Open Portfolio Tracker
                      </Button>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Trading APIs</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-4">
                        Connect Binance, KuCoin, and OKX to trade Bitcoin and Ethereum futures.
                      </p>
                      <Button onClick={handleNavigateToTradingAPIs} className="w-full">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        Connect APIs
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Technical Analysis Tab */}
          <TabsContent value="analysis" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center space-x-2">
                    <LineChart className="h-5 w-5" />
                    <span>AI-Powered Technical Analysis</span>
                  </span>
                  <Button onClick={handleNavigateToTechnicalAnalysis}>
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Open Analysis Tool
                  </Button>
                </CardTitle>
                <CardDescription>
                  Get BUY/SELL signals with real-time technical and social sentiment analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Technical Indicators</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm">RSI (Relative Strength Index)</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm">MACD (Moving Average Convergence)</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span className="text-sm">Bollinger Bands</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span className="text-sm">Moving Averages (SMA/EMA)</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Social Sentiment</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-sm">Reddit Community Analysis</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm">News Sentiment (Last 5 min)</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm">Social Media Buzz</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span className="text-sm">Market Sentiment Score</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      <TrendingUp className="h-8 w-8 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">AI-Powered Analysis</h4>
                      <p className="text-sm text-gray-600">
                        Our advanced algorithm combines technical indicators (70%) with real-time social sentiment (30%)
                        to provide accurate BUY/SELL signals with confidence levels and risk assessment.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center space-x-2">
                    <MessageSquare className="h-5 w-5" />
                    <span>Support Center</span>
                  </span>
                  <Button onClick={() => router.push("/dashboard/support")}>
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Open Support Center
                  </Button>
                </CardTitle>
                <CardDescription>Get help and manage your support tickets</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Need Help?</h3>
                  <p className="text-gray-600 mb-4">Access our comprehensive support center for assistance</p>
                  <Button onClick={() => router.push("/dashboard/support")}>
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Go to Support Center
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* KYC Tab */}
          <TabsContent value="kyc" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5" />
                  <span>Know Your Customer (KYC)</span>
                </CardTitle>
                <CardDescription>Complete your identity verification</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className={`w-3 h-3 rounded-full ${currentKycConfig.color}`} />
                    <span className="font-medium">Status: {currentKycConfig.text}</span>
                    <currentKycConfig.icon className="h-4 w-4" />
                  </div>

                  {kycStatus === "pending" && (
                    <Alert>
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        Your KYC application is under review. This process typically takes 1-3 business days.
                      </AlertDescription>
                    </Alert>
                  )}

                  {kycStatus === "approved" && (
                    <Alert>
                      <CheckCircle className="h-4 w-4" />
                      <AlertDescription>
                        Your identity has been verified. You now have access to all platform features.
                      </AlertDescription>
                    </Alert>
                  )}

                  {kycStatus === "rejected" && (
                    <Alert variant="destructive">
                      <AlertTriangle className="h-4 w-4" />
                      <AlertDescription>
                        Your KYC application was rejected. Please contact support or resubmit with correct information.
                      </AlertDescription>
                    </Alert>
                  )}
                </div>

                {(!user.kycStatus || user.kycStatus === "rejected") && (
                  <KYCForm user={user} onKYCSubmitted={handleRefresh} />
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Admin Tab - Only visible to admins */}
          {isAdmin && (
            <TabsContent value="admin" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center space-x-2">
                      <Crown className="h-5 w-5" />
                      <span>Administrator Panel</span>
                    </span>
                    <Button onClick={handleNavigateToAdmin}>
                      <Settings className="h-4 w-4 mr-2" />
                      Open Admin Dashboard
                    </Button>
                  </CardTitle>
                  <CardDescription>Manage users, content, and system settings</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">User Management</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-600 mb-4">
                          Manage user accounts, KYC approvals, and permissions.
                        </p>
                        <Button onClick={handleNavigateToAdmin} variant="outline" className="w-full">
                          Manage Users
                        </Button>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Content Management</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-600 mb-4">Manage news articles, pages, and website content.</p>
                        <Button onClick={handleNavigateToAdmin} variant="outline" className="w-full">
                          Manage Content
                        </Button>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">System Settings</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-600 mb-4">Configure system settings and platform features.</p>
                        <Button onClick={handleNavigateToAdmin} variant="outline" className="w-full">
                          System Settings
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>

      {/* Wallet Creation Modal */}
      <WalletCreationModal
        isOpen={showWalletModal}
        onClose={handleCloseWalletModal}
        onSuccess={handleWalletCreated}
        userId={user.id}
      />

      {/* Send Transaction Modal */}
      <SendTransactionModal
        isOpen={showSendModal}
        onClose={handleCloseSendModal}
        wallet={selectedWallet}
        onTransactionSent={handleTransactionSent}
      />

      {/* Transaction History Dialog */}
      <Dialog open={showTransactionsDialog} onOpenChange={handleCloseTransactionsDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Transaction History</DialogTitle>
            <DialogDescription>View all transactions for this wallet.</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-center text-gray-600">No transactions found for this wallet yet.</p>
          </div>
          <div className="flex justify-end">
            <Button onClick={handleCloseTransactionsDialog}>Close</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteConfirm} onOpenChange={handleCloseDeleteConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Wallet</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this wallet? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="font-medium">Wallet: {selectedWallet?.name}</p>
            <p className="text-sm text-gray-600">
              Address:{" "}
              {selectedWallet?.address
                ? `${selectedWallet.address.substring(0, 6)}...${selectedWallet.address.substring(selectedWallet.address.length - 4)}`
                : ""}
            </p>
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={handleCloseDeleteConfirm}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteWallet}>
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Wrap the component in React.memo to prevent unnecessary re-renders
export default React.memo(DashboardClient)
