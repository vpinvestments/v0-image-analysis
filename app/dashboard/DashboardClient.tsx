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
  Plus,
  RefreshCw,
  CheckCircle,
  Clock,
  AlertTriangle,
  BarChart3,
  Settings,
  Crown,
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
import { useToast } from "@/hooks/use-toast"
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
            <TabsTrigger value="analysis">Analysis</TabsTrigger>
            <TabsTrigger value="referrals">Referrals</TabsTrigger>
            <TabsTrigger value="support">Support</TabsTrigger>
            <TabsTrigger value="kyc">KYC</TabsTrigger>
            {isAdmin && <TabsTrigger value="admin">Admin</TabsTrigger>}
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="space-y-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Total Portfolio</p>
                    {isLoadingSubscriptions ? (
                      <p className="animate-pulse bg-gray-200 h-4 w-20 rounded" />
                    ) : (
                      <p className="font-semibold">${portfolioStats.totalPortfolioValue.toLocaleString()}</p>
                    )}
                  </div>
                  <div>
                    <p className="text-muted-foreground">Monthly Growth</p>
                    {isLoadingSubscriptions ? (
                      <p className="animate-pulse bg-gray-200 h-4 w-16 rounded" />
                    ) : (
                      <p className={portfolioStats.monthlyGrowth >= 0 ? "text-green-600" : "text-red-600"}>
                        {portfolioStats.monthlyGrowth.toFixed(2)}%
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="text-muted-foreground">Active Subs</p>
                    <p className="font-semibold">{portfolioStats.activeSubscriptions}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Wallets</p>
                    <p className="font-semibold">{portfolioStats.totalWallets}</p>
                  </div>
                </CardContent>
              </Card>

              {subscriptions.length === 0 && (
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>No Active Subscription</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4 text-sm text-muted-foreground">Start your investment journey with VP Vault.</p>
                    <Button onClick={handleNavigateToSubscription}>Subscribe to VP Vault</Button>
                  </CardContent>
                </Card>
              )}

              {/* Wallet preview grid (simple placeholder) */}
              {wallets.length > 0 && (
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Your Wallets</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {wallets.slice(0, 2).map((w) => (
                      <div key={w.id} className="border rounded p-3 text-xs flex justify-between">
                        <span>{w.name}</span>
                        <span>${Number.parseFloat(w.balance.usd).toLocaleString()}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            <Card className="glass-card">
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Investment Portfolio</CardTitle>
                <Button onClick={handleNavigateToPortfolio}>Open Tracker</Button>
              </CardHeader>
              <CardContent>
                {isLoadingSubscriptions ? (
                  <p className="animate-pulse bg-gray-200 h-6 w-32 rounded" />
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
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Cryptocurrency Wallets</CardTitle>
                <Button size="sm" onClick={handleOpenWalletModal}>
                  <Plus className="h-4 w-4 mr-1" />
                  Create Wallet
                </Button>
              </CardHeader>
              <CardContent>
                {isLoadingWallets ? (
                  <p className="animate-pulse bg-gray-200 h-6 w-32 rounded" />
                ) : wallets.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No wallets created yet.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {wallets.map((wallet) => (
                      <WalletCard key={wallet.id} wallet={wallet} onUpdate={handleWalletAction} />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Trading Tab */}
          <TabsContent value="trading" className="space-y-6">
            <Card className="glass-card">
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Trading APIs</CardTitle>
                <Button onClick={handleNavigateToTradingAPIs}>
                  <Settings className="h-4 w-4 mr-1" />
                  Manage APIs
                </Button>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Connect Binance, KuCoin and OKX for automated trading.</p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Technical Analysis Tab */}
          <TabsContent value="analysis" className="space-y-6">
            <Card className="glass-card">
              <CardHeader className="flex items-center justify-between">
                <CardTitle>AI Technical Analysis</CardTitle>
                <Button onClick={handleNavigateToTechnicalAnalysis}>
                  <TrendingUp className="h-4 w-4 mr-1" />
                  Open Tool
                </Button>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Get BUY/SELL signals with real-time market data and sentiment analysis.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Referrals Tab */}
          <TabsContent value="referrals" className="space-y-6">
            <div className="space-y-6">
              {/* Referral Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="glass-card bg-gradient-to-r from-blue-50/20 to-blue-100/20 border-blue-200/30">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <Users className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="text-sm text-blue-600 dark:text-blue-400">Total Referrals</p>
                        <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                          {isLoadingReferrals ? "..." : referralStats?.totalReferrals || 0}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card bg-gradient-to-r from-green-50/20 to-green-100/20 border-green-200/30">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="text-sm text-green-600 dark:text-green-400">Total Earnings</p>
                        <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                          ${isLoadingReferrals ? "..." : referralStats?.totalEarnings?.toLocaleString() || 0}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card bg-gradient-to-r from-yellow-50/20 to-yellow-100/20 border-yellow-200/30">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <Award className="h-5 w-5 text-yellow-600" />
                      <div>
                        <p className="text-sm text-yellow-600 dark:text-yellow-400">Pending Earnings</p>
                        <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-300">
                          ${isLoadingReferrals ? "..." : referralStats?.pendingEarnings?.toLocaleString() || 0}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card bg-gradient-to-r from-purple-50/20 to-purple-100/20 border-purple-200/30">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="h-5 w-5 text-purple-600" />
                      <div>
                        <p className="text-sm text-purple-600 dark:text-purple-400">Conversion Rate</p>
                        <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">
                          {isLoadingReferrals ? "..." : `${referralStats?.conversionRate || 0}%`}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Referral Tools */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <UserPlus2 className="h-5 w-5 mr-2" />
                    Your Referral Tools
                  </CardTitle>
                  <CardDescription>
                    Share your referral code and earn commissions on successful referrals
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Referral Code */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Your Referral Code</label>
                    <div className="flex space-x-2">
                      <Input value={referralCode} readOnly className="font-mono text-lg" />
                      <Button variant="outline" size="sm" onClick={handleCopyReferralCode}>
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Referral Link */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Your Referral Link</label>
                    <div className="flex space-x-2">
                      <Input
                        value={`${typeof window !== "undefined" ? window.location.origin : ""}/register?ref=${referralCode}`}
                        readOnly
                        className="text-sm"
                      />
                      <Button variant="outline" size="sm" onClick={handleCopyReferralLink}>
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Share Button */}
                  <div className="flex space-x-2">
                    <Button onClick={handleShareReferral} className="flex-1">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share Referral
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Commission Tiers */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Commission Tiers</CardTitle>
                  <CardDescription>Earn more as you refer more users</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-4 border rounded-lg glass-card">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-gray-600 dark:text-gray-400 font-bold">B</span>
                        </div>
                        <h3 className="font-semibold">Bronze</h3>
                        <p className="text-sm text-muted-foreground">0+ referrals</p>
                        <p className="text-lg font-bold text-blue-600">5-15%</p>
                      </div>
                    </div>
                    <div className="p-4 border rounded-lg glass-card">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-gray-700 dark:text-gray-300 font-bold">S</span>
                        </div>
                        <h3 className="font-semibold">Silver</h3>
                        <p className="text-sm text-muted-foreground">10+ referrals</p>
                        <p className="text-lg font-bold text-gray-600">8-22%</p>
                      </div>
                    </div>
                    <div className="p-4 border rounded-lg glass-card">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-yellow-600 dark:text-yellow-400 font-bold">G</span>
                        </div>
                        <h3 className="font-semibold">Gold</h3>
                        <p className="text-sm text-muted-foreground">25+ referrals</p>
                        <p className="text-lg font-bold text-yellow-600">12-30%</p>
                      </div>
                    </div>
                    <div className="p-4 border rounded-lg glass-card">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-2">
                          <span className="text-purple-600 dark:text-purple-400 font-bold">P</span>
                        </div>
                        <h3 className="font-semibold">Platinum</h3>
                        <p className="text-sm text-muted-foreground">50+ referrals</p>
                        <p className="text-lg font-bold text-purple-600">15-35%</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Customer Support</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Need help? Our support team is here to assist you.</p>
                <Button>
                  <MessageSquare className="h-4 w-4 mr-1" />
                  Contact Support
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* KYC Tab */}
          <TabsContent value="kyc" className="space-y-6">
            <Card className="glass-card">
              <CardHeader className="flex items-center justify-between">
                <div>
                  <CardTitle>KYC Verification</CardTitle>
                  <CardDescription>Complete your identity verification to unlock all features</CardDescription>
                </div>
                <Badge className={`${currentKycConfig.color} text-white`}>
                  <currentKycConfig.icon className="h-3 w-3 mr-1" />
                  {currentKycConfig.text}
                </Badge>
              </CardHeader>
              <CardContent>
                {kycStatus === "approved" ? (
                  <div className="text-center py-8">
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">KYC Approved</h3>
                    <p className="text-muted-foreground">Your identity has been verified successfully.</p>
                  </div>
                ) : kycStatus === "pending" ? (
                  <div className="text-center py-8">
                    <Clock className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">KYC Under Review</h3>
                    <p className="text-muted-foreground">
                      Your documents are being reviewed. This usually takes 1-3 business days.
                    </p>
                  </div>
                ) : kycStatus === "rejected" ? (
                  <div className="text-center py-8">
                    <AlertTriangle className="h-16 w-16 text-red-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">KYC Rejected</h3>
                    <p className="text-muted-foreground mb-4">
                      Your KYC application was rejected. Please submit new documents.
                    </p>
                    <KYCForm userId={user.id} />
                  </div>
                ) : (
                  <div>
                    <div className="text-center py-4 mb-6">
                      <Clock className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-foreground mb-2">Complete Your KYC</h3>
                      <p className="text-muted-foreground">
                        Verify your identity to access all platform features and higher limits.
                      </p>
                    </div>
                    <KYCForm userId={user.id} />
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Admin Tab (only visible to admins) */}
          {isAdmin && (
            <TabsContent value="admin" className="space-y-6">
              <Card className="glass-card">
                <CardHeader className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center">
                      <Crown className="h-5 w-5 mr-2" />
                      Admin Dashboard
                    </CardTitle>
                    <CardDescription>Manage users, content, and platform settings</CardDescription>
                  </div>
                  <Badge variant="secondary">
                    <Crown className="h-3 w-3 mr-1" />
                    Administrator
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Button
                      variant="outline"
                      className="h-20 flex flex-col items-center justify-center space-y-2 bg-transparent"
                    >
                      <BarChart3 className="h-6 w-6" />
                      <span>Analytics</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-20 flex flex-col items-center justify-center space-y-2 bg-transparent"
                    >
                      <Users className="h-6 w-6" />
                      <span>User Management</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-20 flex flex-col items-center justify-center space-y-2 bg-transparent"
                    >
                      <Settings className="h-6 w-6" />
                      <span>System Settings</span>
                    </Button>
                  </div>
                  <div className="mt-6">
                    <Button onClick={handleNavigateToAdmin} className="w-full">
                      <Crown className="h-4 w-4 mr-2" />
                      Open Full Admin Panel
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
      <Dialog open={showTransactionsDialog} onOpenChange={setShowTransactionsDialog}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Transaction History</DialogTitle>
            <DialogDescription>Recent transactions for {selectedWallet?.name}</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-muted-foreground">No transactions found for this wallet.</p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Wallet</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{selectedWallet?.name}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={handleCloseDeleteConfirm}>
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
