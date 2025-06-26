"use client"

import React, { useEffect, useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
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
  UserPlus2,
  Share2,
  Copy,
  Users,
  Award,
} from "lucide-react"
import KYCForm from "@/components/KYCForm"
import WalletCreationModal from "@/components/wallet/WalletCreationModal"
import WalletCard from "@/components/wallet/WalletCard"
import SendTransactionModal from "@/components/wallet/SendTransactionModal"
import { useToast } from "@/components/ui/use-toast"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"

interface User {
  id: string
  email: string
  name: string
  firstName?: string
  lastName?: string
  investmentExperience?: string
  riskTolerance?: string
  kycStatus?: string
  createdAt?: Date
  isAdmin?: boolean
}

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

interface DashboardClientProps {
  user: User
}

function DashboardClient({ user }: DashboardClientProps) {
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

  // Referral program state
  const [referralCode, setReferralCode] = useState("")
  const [referralStats, setReferralStats] = useState({
    totalReferrals: 0,
    totalEarnings: 0,
    pendingEarnings: 0,
    conversionRate: 0,
  })
  const [isLoadingReferrals, setIsLoadingReferrals] = useState(true)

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

      // Fetch referral data
      try {
        setIsLoadingReferrals(true)
        const response = await fetch(`/api/referrals/user/${user.id}?_=${Date.now()}`)
        if (response.ok) {
          const data = await response.json()
          setReferralCode(data.referralCode || `VP${user.id.slice(-6).toUpperCase()}`)
          setReferralStats(
            data.stats || {
              totalReferrals: 0,
              totalEarnings: 0,
              pendingEarnings: 0,
              conversionRate: 0,
            },
          )
        } else {
          // Generate a default referral code if none exists
          setReferralCode(`VP${user.id.slice(-6).toUpperCase()}`)
        }
      } catch (error) {
        console.error("Error fetching referral data:", error)
        setReferralCode(`VP${user.id.slice(-6).toUpperCase()}`)
      } finally {
        setIsLoadingReferrals(false)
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
  const kycStatus = user?.kycStatus || "not_started"
  const kycStatusConfig = {
    not_started: { color: "bg-gray-500", text: "Not Started", icon: Clock },
    pending: { color: "bg-yellow-500", text: "Pending Review", icon: Clock },
    approved: { color: "bg-green-500", text: "Approved", icon: CheckCircle },
    rejected: { color: "bg-red-500", text: "Rejected", icon: AlertTriangle },
  }

  const currentKycConfig = kycStatusConfig[kycStatus as keyof typeof kycStatusConfig] || kycStatusConfig.not_started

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

  // Referral handlers
  const handleCopyReferralCode = React.useCallback(() => {
    navigator.clipboard.writeText(referralCode)
    toast({
      title: "Copied!",
      description: "Referral code copied to clipboard.",
    })
  }, [referralCode, toast])

  const handleCopyReferralLink = React.useCallback(() => {
    const referralLink = `${window.location.origin}/register?ref=${referralCode}`
    navigator.clipboard.writeText(referralLink)
    toast({
      title: "Copied!",
      description: "Referral link copied to clipboard.",
    })
  }, [referralCode, toast])

  const handleShareReferral = React.useCallback(() => {
    const referralLink = `${window.location.origin}/register?ref=${referralCode}`
    const shareText = `Join VP Investments and start your crypto journey! Use my referral code ${referralCode} to get started: ${referralLink}`

    if (navigator.share) {
      navigator.share({
        title: "Join VP Investments",
        text: shareText,
        url: referralLink,
      })
    } else {
      navigator.clipboard.writeText(shareText)
      toast({
        title: "Copied!",
        description: "Referral message copied to clipboard.",
      })
    }
  }, [referralCode, toast])

  return (
    <div className="min-h-screen bg-transparent">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground text-glow">Welcome back, {user.name || "User"}</h1>
            <p className="text-muted-foreground mt-1">Manage your investments and portfolio</p>
            {isAdmin && (
              <Badge variant="secondary" className="mt-2">
                <Crown className="h-3 w-3 mr-1" />
                Administrator
              </Badge>
            )}
          </div>
          <Button onClick={handleRefresh} variant="outline" size="sm" className="glass-button bg-transparent">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        {/* Portfolio Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Total Portfolio</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                ${portfolioStats.totalPortfolioValue.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">+{portfolioStats.monthlyGrowth}% from last month</p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Active Subscriptions</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{portfolioStats.activeSubscriptions}</div>
              <p className="text-xs text-muted-foreground">
                ${portfolioStats.totalSubscriptionValue.toLocaleString()} total value
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Crypto Wallets</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{portfolioStats.totalWallets}</div>
              <p className="text-xs text-muted-foreground">
                ${portfolioStats.totalWalletValue.toLocaleString()} total balance
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Performance</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">+{portfolioStats.monthlyGrowth}%</div>
              <p className="text-xs text-muted-foreground">Monthly growth rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className={`grid w-full ${isAdmin ? "grid-cols-9" : "grid-cols-8"} glass-card`}>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            <TabsTrigger value="wallets">Wallets</TabsTrigger>
            <TabsTrigger value="trading">Trading</TabsTrigger>
            <TabsTrigger value="analysis">Technical Analysis</TabsTrigger>
            <TabsTrigger value="referrals">Referrals</TabsTrigger>
            <TabsTrigger value="support">Support</TabsTrigger>
            <TabsTrigger value="kyc">KYC</TabsTrigger>
            {isAdmin && <TabsTrigger value="admin">Admin</TabsTrigger>}
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Quick Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <Card className="glass-card bg-gradient-to-r from-blue-50/20 to-blue-100/20 border-blue-200/30">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-500 rounded-lg glow-effect">
                      <DollarSign className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Total Portfolio</p>
                      <p className="text-xl font-bold text-blue-900 dark:text-blue-100">
                        ${portfolioStats.totalPortfolioValue.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card bg-gradient-to-r from-green-50/20 to-green-100/20 border-green-200/30">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-green-500 rounded-lg glow-effect">
                      <TrendingUp className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-green-600 dark:text-green-400 font-medium">Monthly Growth</p>
                      <p className="text-xl font-bold text-green-900 dark:text-green-100">
                        +{portfolioStats.monthlyGrowth}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card bg-gradient-to-r from-purple-50/20 to-purple-100/20 border-purple-200/30">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-purple-500 rounded-lg glow-effect">
                      <Wallet className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-purple-600 dark:text-purple-400 font-medium">Active Wallets</p>
                      <p className="text-xl font-bold text-purple-900 dark:text-purple-100">
                        {portfolioStats.totalWallets}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card bg-gradient-to-r from-orange-50/20 to-orange-100/20 border-orange-200/30">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-orange-500 rounded-lg glow-effect">
                      <CreditCard className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-orange-600 dark:text-orange-400 font-medium">Subscriptions</p>
                      <p className="text-xl font-bold text-orange-900 dark:text-orange-100">
                        {portfolioStats.activeSubscriptions}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Portfolio Management */}
              <Card
                className="glass-card hover:shadow-lg transition-shadow cursor-pointer h-80 flex flex-col glow-effect"
                onClick={handleNavigateToPortfolio}
              >
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="flex items-center space-x-2 text-foreground">
                    <div className="p-2 bg-blue-500 rounded-lg glow-effect">
                      <BarChart3 className="h-5 w-5 text-white" />
                    </div>
                    <span>Portfolio Tracker</span>
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    Track your cryptocurrency investments with real-time data and professional analytics
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total Value:</span>
                      <span className="font-semibold text-foreground">
                        ${portfolioStats.totalPortfolioValue.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">24h Change:</span>
                      <span className="font-semibold text-green-600">+{portfolioStats.monthlyGrowth}%</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4 glass-button">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Open Portfolio
                  </Button>
                </CardContent>
              </Card>

              {/* Trading Signals */}
              <Card
                className="glass-card hover:shadow-lg transition-shadow cursor-pointer h-80 flex flex-col glow-effect"
                onClick={() => router.push("/dashboard/trading-signals")}
              >
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="flex items-center space-x-2 text-foreground">
                    <div className="p-2 bg-green-500 rounded-lg glow-effect">
                      <LineChart className="h-5 w-5 text-white" />
                    </div>
                    <span>VP-PRO Trading Signals</span>
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    AI-powered BUY/SELL signals with 85% accuracy rate and real-time market analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Success Rate:</span>
                      <span className="font-semibold text-green-600">85%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Active Signals:</span>
                      <span className="font-semibold text-foreground">12</span>
                    </div>
                    <Badge variant="secondary" className="w-full justify-center">
                      Premium Feature - $299
                    </Badge>
                  </div>
                  <Button className="w-full mt-4 glass-button">
                    <LineChart className="h-4 w-4 mr-2" />
                    View Signals
                  </Button>
                </CardContent>
              </Card>

              {/* Technical Analysis */}
              <Card
                className="glass-card hover:shadow-lg transition-shadow cursor-pointer h-80 flex flex-col glow-effect"
                onClick={handleNavigateToTechnicalAnalysis}
              >
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="flex items-center space-x-2 text-foreground">
                    <div className="p-2 bg-purple-500 rounded-lg glow-effect">
                      <TrendingUp className="h-5 w-5 text-white" />
                    </div>
                    <span>AI Technical Analysis</span>
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    Advanced technical indicators combined with social sentiment analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Indicators:</span>
                      <span className="font-semibold text-foreground">RSI, MACD, BB</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Sentiment:</span>
                      <span className="font-semibold text-blue-600">Bullish</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4 glass-button">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Open Analysis
                  </Button>
                </CardContent>
              </Card>

              {/* Crypto Tax Calculator */}
              <Card
                className="glass-card hover:shadow-lg transition-shadow cursor-pointer h-80 flex flex-col glow-effect"
                onClick={() => router.push("/dashboard/crypto-tax")}
              >
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="flex items-center space-x-2 text-foreground">
                    <div className="p-2 bg-emerald-500 rounded-lg glow-effect">
                      <Calculator className="h-5 w-5 text-white" />
                    </div>
                    <span>Crypto Tax Calculator</span>
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    Generate professional tax reports for cryptocurrency transactions in under 20 minutes
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Supported Countries:</span>
                      <span className="font-semibold text-foreground">20+</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Report Types:</span>
                      <span className="font-semibold text-foreground">Form 8949, Schedule D</span>
                    </div>
                    <Badge variant="secondary" className="w-full justify-center">
                      Professional Tax Reports
                    </Badge>
                  </div>
                  <Button className="w-full mt-4 glass-button">
                    <Calculator className="h-4 w-4 mr-2" />
                    Calculate Taxes
                  </Button>
                </CardContent>
              </Card>

              {/* Crypto Wallets */}
              <Card
                className="glass-card hover:shadow-lg transition-shadow cursor-pointer h-80 flex flex-col glow-effect"
                onClick={handleOpenWalletModal}
              >
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="flex items-center space-x-2 text-foreground">
                    <div className="p-2 bg-indigo-500 rounded-lg glow-effect">
                      <Wallet className="h-5 w-5 text-white" />
                    </div>
                    <span>Crypto Wallets</span>
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    Secure multi-signature wallets with Safe integration for DeFi and trading
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Active Wallets:</span>
                      <span className="font-semibold text-foreground">{portfolioStats.totalWallets}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total Balance:</span>
                      <span className="font-semibold text-foreground">
                        ${portfolioStats.totalWalletValue.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <Button className="w-full mt-4 glass-button">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Wallet
                  </Button>
                </CardContent>
              </Card>

              {/* Trading APIs */}
              <Card
                className="glass-card hover:shadow-lg transition-shadow cursor-pointer h-80 flex flex-col glow-effect"
                onClick={handleNavigateToTradingAPIs}
              >
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="flex items-center space-x-2 text-foreground">
                    <div className="p-2 bg-red-500 rounded-lg glow-effect">
                      <Settings className="h-5 w-5 text-white" />
                    </div>
                    <span>Trading APIs</span>
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    Connect Binance, KuCoin, and OKX for automated Bitcoin and Ethereum futures trading
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Connected APIs:</span>
                      <span className="font-semibold text-foreground">0</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Supported:</span>
                      <span className="font-semibold text-foreground">BTC, ETH Futures</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4 glass-button">
                    <Settings className="h-4 w-4 mr-2" />
                    Connect APIs
                  </Button>
                </CardContent>
              </Card>

              {/* VP Vault Subscription */}
              <Card
                className="glass-card hover:shadow-lg transition-shadow cursor-pointer h-80 flex flex-col glow-effect"
                onClick={handleNavigateToSubscription}
              >
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="flex items-center space-x-2 text-foreground">
                    <div className="p-2 bg-yellow-500 rounded-lg glow-effect">
                      <Crown className="h-5 w-5 text-white" />
                    </div>
                    <span>VP Vault Premium</span>
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    Premium investment strategies and exclusive market insights from VP Investments
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Status:</span>
                      <span className="font-semibold text-foreground">
                        {portfolioStats.activeSubscriptions > 0 ? "Active" : "Inactive"}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Value:</span>
                      <span className="font-semibold text-foreground">
                        ${portfolioStats.totalSubscriptionValue.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <Button className="w-full mt-4 glass-button">
                    <Crown className="h-4 w-4 mr-2" />
                    {portfolioStats.activeSubscriptions > 0 ? "Manage" : "Subscribe"}
                  </Button>
                </CardContent>
              </Card>

              {/* AI Market Analysis */}
              <Card
                className="glass-card hover:shadow-lg transition-shadow cursor-pointer h-80 flex flex-col glow-effect"
                onClick={() => router.push("/dashboard/ai-market-analysis")}
              >
                <CardHeader className="flex-shrink-0">
                  <CardTitle className="flex items-center space-x-2 text-foreground">
                    <div className="p-2 bg-cyan-500 rounded-lg glow-effect">
                      <PieChart className="h-5 w-5 text-white" />
                    </div>
                    <span>AI Market Analysis</span>
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground">
                    AI-powered 3-month market outlook based on CoinGecko reports and real-time data analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Market Outlook:</span>
                      <span className="font-semibold text-green-600">Bullish</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Confidence:</span>
                      <span className="font-semibold text-foreground">78%</span>
                    </div>
                    <Badge variant="secondary" className="w-full justify-center">
                      AI-Powered Reports
                    </Badge>
                  </div>
                  <Button className="w-full mt-4 glass-button">
                    <PieChart className="h-4 w-4 mr-2" />
                    View Analysis
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Market Overview Card */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-foreground">
                  <div className="p-2 bg-gray-500 rounded-lg glow-effect">
                    <PieChart className="h-5 w-5 text-white" />
                  </div>
                  <span>Market Overview</span>
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Quick access to market analysis and cryptocurrency data
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button
                    variant="outline"
                    onClick={() => router.push("/market-analysis")}
                    className="h-16 flex-col glass-button"
                  >
                    <LineChart className="h-5 w-5 mb-1" />
                    <span className="text-xs">Market Analysis</span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => router.push("/crypto-rankings")}
                    className="h-16 flex-col glass-button"
                  >
                    <BarChart3 className="h-5 w-5 mb-1" />
                    <span className="text-xs">Crypto Rankings</span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => router.push("/crypto-news")}
                    className="h-16 flex-col glass-button"
                  >
                    <TrendingUp className="h-5 w-5 mb-1" />
                    <span className="text-xs">Crypto News</span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => router.push("/market-overview")}
                    className="h-16 flex-col glass-button"
                  >
                    <PieChart className="h-5 w-5 mb-1" />
                    <span className="text-xs">Market Data</span>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => router.push("/dashboard/crypto-tax")}
                    className="h-16 flex-col glass-button"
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
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-foreground">
                  <span>Investment Portfolio</span>
                  <Button onClick={handleNavigateToPortfolio} className="glass-button">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Open Portfolio Tracker
                  </Button>
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Your active subscriptions and investments
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isLoadingSubscriptions ? (
                  <div className="text-center py-8">
                    <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-gray-400" />
                    <p className="text-muted-foreground">Loading subscriptions...</p>
                  </div>
                ) : subscriptions.length > 0 ? (
                  <div className="space-y-4">
                    {subscriptions.map((subscription) => (
                      <div key={subscription.id} className="border border-border/50 rounded-lg p-4 glass-card">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-foreground">{subscription.planName}</h3>
                            <p className="text-sm text-muted-foreground">
                              Started: {new Date(subscription.startDate).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-foreground">${subscription.amount.toLocaleString()}</p>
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
                    <h3 className="text-lg font-semibold text-foreground mb-2">No Active Subscriptions</h3>
                    <p className="text-muted-foreground mb-4">Start your investment journey with VP Vault</p>
                    <Button onClick={handleNavigateToSubscription} className="glass-button">
                      Start VP Vault Subscription
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Wallets Tab */}
          <TabsContent value="wallets" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-foreground">
                  <span>Cryptocurrency Wallets</span>
                  <Button onClick={handleOpenWalletModal} size="sm" className="glass-button">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Wallet
                  </Button>
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Manage your crypto wallets and transactions
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isLoadingWallets ? (
                  <div className="text-center py-8">
                    <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-gray-400" />
                    <p className="text-muted-foreground">Loading wallets...</p>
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
                    <h3 className="text-lg font-semibold text-foreground mb-2">No Wallets Created</h3>
                    <p className="text-muted-foreground mb-4">Create your first cryptocurrency wallet to get started</p>
                    <Button onClick={handleOpenWalletModal} className="glass-button">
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
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-foreground">
                  <span>Trading APIs & Portfolio</span>
                  <Button onClick={handleNavigateToTradingAPIs} className="glass-button">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Manage Trading APIs
                  </Button>
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Connect exchanges and track your trading portfolio
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="glass-card">
                    <CardHeader>
                      <CardTitle className="text-lg text-foreground">Portfolio Tracker</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">
                        Track your cryptocurrency investments with real-time data and professional analytics.
                      </p>
                      <Button onClick={handleNavigateToPortfolio} className="w-full glass-button">
                        <BarChart3 className="h-4 w-4 mr-2" />
                        Open Portfolio Tracker
                      </Button>
                    </CardContent>
                  </Card>
                  <Card className="glass-card">
                    <CardHeader>
                      <CardTitle className="text-lg text-foreground">Trading APIs</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">
                        Connect Binance, KuCoin, and OKX to trade Bitcoin and Ethereum futures.
                      </p>
                      <Button onClick={handleNavigateToTradingAPIs} className="w-full glass-button">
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
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-foreground">
                  <span className="flex items-center space-x-2">
                    <LineChart className="h-5 w-5" />
                    <span>AI-Powered Technical Analysis</span>
                  </span>
                  <Button onClick={handleNavigateToTechnicalAnalysis} className="glass-button">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Open Analysis Tool
                  </Button>
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Get BUY/SELL signals with real-time technical and social sentiment analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg text-foreground">Technical Indicators</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-muted-foreground">RSI (Relative Strength Index)</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-muted-foreground">MACD (Moving Average Convergence)</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span className="text-sm text-muted-foreground">Bollinger Bands</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span className="text-sm text-muted-foreground">Moving Averages (SMA/EMA)</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg text-foreground">Social Sentiment</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-sm text-muted-foreground">Reddit Community Analysis</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-muted-foreground">News Sentiment (Last 5 min)</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-muted-foreground">Social Media Buzz</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span className="text-sm text-muted-foreground">Market Sentiment Score</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-gradient-to-r from-blue-50/20 to-green-50/20 rounded-lg glass-card">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      <TrendingUp className="h-8 w-8 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">AI-Powered Analysis</h4>
                      <p className="text-sm text-muted-foreground">
                        Our advanced algorithm combines technical indicators (70%) with real-time social sentiment (30%)
                        to provide accurate BUY/SELL signals with confidence levels and risk assessment.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Referrals Tab */}
          <TabsContent value="referrals" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-foreground">
                  <div className="p-2 bg-gradient-to-r from-blue-600 to-green-500 rounded-lg glow-effect">
                    <UserPlus2 className="h-5 w-5 text-white" />
                  </div>
                  <span>Referral Program</span>
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Earn up to 30% commission by inviting friends to join VP Investments
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Referral Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                  <Card className="glass-card bg-gradient-to-r from-green-50/20 to-green-100/20 border-green-200/30">
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">
                        {isLoadingReferrals ? "..." : referralStats.totalReferrals}
                      </div>
                      <div className="text-sm text-muted-foreground">Total Referrals</div>
                    </CardContent>
                  </Card>
                  <Card className="glass-card bg-gradient-to-r from-blue-50/20 to-blue-100/20 border-blue-200/30">
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-blue-600 mb-1">
                        {isLoadingReferrals ? "..." : `$${referralStats.totalEarnings.toLocaleString()}`}
                      </div>
                      <div className="text-sm text-muted-foreground">Total Earnings</div>
                    </CardContent>
                  </Card>
                  <Card className="glass-card bg-gradient-to-r from-orange-50/20 to-orange-100/20 border-orange-200/30">
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-orange-600 mb-1">
                        {isLoadingReferrals ? "..." : `$${referralStats.pendingEarnings.toLocaleString()}`}
                      </div>
                      <div className="text-sm text-muted-foreground">Pending Earnings</div>
                    </CardContent>
                  </Card>
                  <Card className="glass-card bg-gradient-to-r from-purple-50/20 to-purple-100/20 border-purple-200/30">
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-purple-600 mb-1">
                        {isLoadingReferrals ? "..." : `${referralStats.conversionRate}%`}
                      </div>
                      <div className="text-sm text-muted-foreground">Conversion Rate</div>
                    </CardContent>
                  </Card>
                </div>

                {/* Referral Code Section */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4">Your Referral Code</h3>
                    <div className="flex items-center space-x-2">
                      <Input value={referralCode} readOnly className="glass-card font-mono text-lg" />
                      <Button
                        onClick={handleCopyReferralCode}
                        variant="outline"
                        className="glass-button bg-transparent"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4">Share Your Referral Link</h3>
                    <div className="flex items-center space-x-2">
                      <Input
                        value={`${typeof window !== "undefined" ? window.location.origin : ""}/register?ref=${referralCode}`}
                        readOnly
                        className="glass-card text-sm"
                      />
                      <Button
                        onClick={handleCopyReferralLink}
                        variant="outline"
                        className="glass-button bg-transparent"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button onClick={handleShareReferral} className="glass-button">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Commission Structure */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4">Commission Structure</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Card className="glass-card">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="p-2 bg-green-500 rounded-lg">
                              <Users className="h-4 w-4 text-white" />
                            </div>
                            <div>
                              <div className="font-semibold text-foreground">Basic Services</div>
                              <div className="text-sm text-muted-foreground">10% Commission</div>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Earn 10% commission on basic subscriptions and services
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="glass-card">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="p-2 bg-blue-500 rounded-lg">
                              <Award className="h-4 w-4 text-white" />
                            </div>
                            <div>
                              <div className="font-semibold text-foreground">Premium Services</div>
                              <div className="text-sm text-muted-foreground">20% Commission</div>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Earn 20% commission on premium subscriptions and trading signals
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="glass-card">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3 mb-3">
                            <div className="p-2 bg-purple-500 rounded-lg">
                              <Crown className="h-4 w-4 text-white" />
                            </div>
                            <div>
                              <div className="font-semibold text-foreground">Elite Services</div>
                              <div className="text-sm text-muted-foreground">30% Commission</div>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Earn 30% commission on elite subscriptions and VIP services
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  {/* How It Works */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4">How It Works</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="flex justify-center mb-3">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center glow-effect">
                            <span className="text-white font-bold">1</span>
                          </div>
                        </div>
                        <h4 className="font-semibold text-foreground mb-2">Share Your Link</h4>
                        <p className="text-sm text-muted-foreground">
                          Share your unique referral link with friends, family, or on social media
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="flex justify-center mb-3">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center glow-effect">
                            <span className="text-white font-bold">2</span>
                          </div>
                        </div>
                        <h4 className="font-semibold text-foreground mb-2">They Sign Up</h4>
                        <p className="text-sm text-muted-foreground">
                          When someone registers using your link, they become your referral
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="flex justify-center mb-3">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center glow-effect">
                            <span className="text-white font-bold">3</span>
                          </div>
                        </div>
                        <h4 className="font-semibold text-foreground mb-2">Earn Commission</h4>
                        <p className="text-sm text-muted-foreground">
                          Earn commission on every subscription and service they purchase
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-foreground">
                  <span className="flex items-center space-x-2">
                    <MessageSquare className="h-5 w-5" />
                    <span>Support Center</span>
                  </span>
                  <Button onClick={() => router.push("/dashboard/support")} className="glass-button">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Open Support Center
                  </Button>
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Get help and manage your support tickets
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">Need Help?</h3>
                  <p className="text-muted-foreground mb-4">Access our comprehensive support center for assistance</p>
                  <Button onClick={() => router.push("/dashboard/support")} className="glass-button">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Go to Support Center
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* KYC Tab */}
          <TabsContent value="kyc" className="space-y-6">
            <KYCForm user={user} onKYCSubmitted={handleRefresh} />
          </TabsContent>

          {/* Admin Tab */}
          {isAdmin && (
            <TabsContent value="admin" className="space-y-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-foreground">
                    <span className="flex items-center space-x-2">
                      <Crown className="h-5 w-5" />
                      <span>Administrator Panel</span>
                    </span>
                    <Button onClick={handleNavigateToAdmin} className="glass-button">
                      <Crown className="h-4 w-4 mr-2" />
                      Open Admin Panel
                    </Button>
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Access administrative functions and system management
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Crown className="h-12 w-12 mx-auto mb-4 text-yellow-500" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">Administrator Access</h3>
                    <p className="text-muted-foreground mb-4">
                      Manage users, content, and system settings from the admin panel
                    </p>
                    <Button onClick={handleNavigateToAdmin} className="glass-button">
                      <Crown className="h-4 w-4 mr-2" />
                      Open Admin Panel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>

      {/* Modals */}
      <WalletCreationModal
        isOpen={showWalletModal}
        onClose={handleCloseWalletModal}
        onWalletCreated={handleWalletCreated}
        userId={user.id}
      />

      {selectedWallet && (
        <SendTransactionModal
          isOpen={showSendModal}
          onClose={handleCloseSendModal}
          wallet={selectedWallet}
          onTransactionSent={handleTransactionSent}
        />
      )}

      {/* Transaction History Dialog */}
      <Dialog open={showTransactionsDialog} onOpenChange={handleCloseTransactionsDialog}>
        <DialogContent className="glass-card max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-foreground">Transaction History</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {selectedWallet?.name} - {selectedWallet?.address}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-center text-muted-foreground">No transactions found for this wallet.</p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteConfirm} onOpenChange={handleCloseDeleteConfirm}>
        <DialogContent className="glass-card">
          <DialogHeader>
            <DialogTitle className="text-foreground">Delete Wallet</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Are you sure you want to delete "{selectedWallet?.name}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end space-x-2 mt-4">
            <Button variant="outline" onClick={handleCloseDeleteConfirm} className="glass-button bg-transparent">
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteWallet}>
              Delete Wallet
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default DashboardClient
