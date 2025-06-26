"use client"

import React, { useEffect, useMemo, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"
import {
  BarChart3,
  Wallet,
  TrendingUp,
  Users,
  Settings,
  HelpCircle,
  Shield,
  UserPlus,
  Copy,
  Share2,
  DollarSign,
  Target,
  CheckCircle,
  Clock,
  AlertTriangle,
  AwardIcon,
  Plus,
  RefreshCw,
  CreditCard,
  MessageSquare,
  Crown,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import WalletCreationModal from "@/components/wallet/WalletCreationModal"
import WalletCard from "@/components/wallet/WalletCard"
import SendTransactionModal from "@/components/wallet/SendTransactionModal"
import KYCForm from "@/components/KYCForm"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { useRouter } from "next/navigation"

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

interface ReferralStats {
  totalReferrals: number
  totalEarnings: number
  pendingEarnings: number
  conversionRate: number
  referralCode: string
  referralLink: string
}

export default function DashboardClient() {
  const { user } = useAuth()
  const { toast } = useToast()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("overview")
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
  const [referralStats, setReferralStats] = useState<ReferralStats | null>(null)
  const [loadingReferrals, setLoadingReferrals] = useState(false)

  // Check if user is admin
  const isAdmin = user?.email === "admin@vpinvestments.com" || user?.isAdmin

  useEffect(() => {
    if (activeTab === "referrals") {
      fetchReferralStats()
    }
  }, [activeTab])

  const fetchReferralStats = async () => {
    try {
      setLoadingReferrals(true)
      const response = await fetch("/api/referrals/stats")
      if (response.ok) {
        const data = await response.json()
        setReferralStats(data)
      }
    } catch (error) {
      console.error("Error fetching referral stats:", error)
      // Mock data for demo
      setReferralStats({
        totalReferrals: 12,
        totalEarnings: 1250,
        pendingEarnings: 340,
        conversionRate: 15.5,
        referralCode: `VP${user?.id?.slice(-6) || "123456"}`,
        referralLink: `https://vp-investments.eu/register?ref=VP${user?.id?.slice(-6) || "123456"}`,
      })
    } finally {
      setLoadingReferrals(false)
    }
  }

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text)
      toast({
        title: "Copied!",
        description: `${type} copied to clipboard`,
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard",
        variant: "destructive",
      })
    }
  }

  const shareReferralLink = async () => {
    if (navigator.share && referralStats) {
      try {
        await navigator.share({
          title: "Join VP Investments",
          text: "Join me on VP Investments - the best crypto investment platform!",
          url: referralStats.referralLink,
        })
      } catch (error) {
        copyToClipboard(referralStats.referralLink, "Referral link")
      }
    } else if (referralStats) {
      copyToClipboard(referralStats.referralLink, "Referral link")
    }
  }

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
    if (referralStats) {
      navigator.clipboard.writeText(referralStats.referralCode)
      toast({
        title: "Copied!",
        description: "Referral code copied to clipboard.",
      })
    }
  }, [referralStats, toast])

  const handleCopyReferralLink = React.useCallback(() => {
    if (referralStats) {
      navigator.clipboard.writeText(referralStats.referralLink)
      toast({
        title: "Copied!",
        description: "Referral link copied to clipboard.",
      })
    }
  }, [referralStats, toast])

  const handleShareReferral = React.useCallback(() => {
    if (referralStats) {
      const referralLink = referralStats.referralLink
      const shareText = `Join VP Investments and start your crypto journey! Use my referral code ${referralStats.referralCode} to get started: ${referralLink}`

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
    }
  }, [referralStats, toast])

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-transparent">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-transparent">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground text-glow">Welcome back, {user.name || "User"}!</h1>
            <p className="text-muted-foreground mt-1">Manage your investments and track your portfolio performance</p>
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
          <Card className="glass-card bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Total Portfolio</CardTitle>
              <DollarSign className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                ${portfolioStats.totalPortfolioValue.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground flex items-center mt-1">
                <ArrowUpRight className="h-3 w-3 mr-1 text-green-500" />+{portfolioStats.monthlyGrowth}% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Active Subscriptions</CardTitle>
              <CreditCard className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{portfolioStats.activeSubscriptions}</div>
              <p className="text-xs text-muted-foreground">
                ${portfolioStats.totalSubscriptionValue.toLocaleString()} total value
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Crypto Wallets</CardTitle>
              <Wallet className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{portfolioStats.totalWallets}</div>
              <p className="text-xs text-muted-foreground">
                ${portfolioStats.totalWalletValue.toLocaleString()} total balance
              </p>
            </CardContent>
          </Card>

          <Card className="glass-card bg-gradient-to-br from-orange-500/10 to-orange-600/10 border-orange-500/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Performance</CardTitle>
              <TrendingUp className="h-4 w-4 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">+{portfolioStats.monthlyGrowth}%</div>
              <p className="text-xs text-muted-foreground">Monthly growth rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className={`grid w-full ${isAdmin ? "grid-cols-9" : "grid-cols-8"} glass-card`}>
            <TabsTrigger value="overview" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="portfolio" className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4" />
              <span className="hidden sm:inline">Portfolio</span>
            </TabsTrigger>
            <TabsTrigger value="wallets" className="flex items-center space-x-2">
              <Wallet className="h-4 w-4" />
              <span className="hidden sm:inline">Wallets</span>
            </TabsTrigger>
            <TabsTrigger value="trading" className="flex items-center space-x-2">
              <Activity className="h-4 w-4" />
              <span className="hidden sm:inline">Trading</span>
            </TabsTrigger>
            <TabsTrigger value="referrals" className="flex items-center space-x-2">
              <UserPlus className="h-4 w-4" />
              <span className="hidden sm:inline">Referrals</span>
            </TabsTrigger>
            <TabsTrigger value="analysis" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Analysis</span>
            </TabsTrigger>
            <TabsTrigger value="support" className="flex items-center space-x-2">
              <HelpCircle className="h-4 w-4" />
              <span className="hidden sm:inline">Support</span>
            </TabsTrigger>
            <TabsTrigger value="kyc" className="flex items-center space-x-2">
              <Shield className="h-4 w-4" />
              <span className="hidden sm:inline">KYC</span>
            </TabsTrigger>
            {isAdmin && (
              <TabsTrigger value="admin" className="flex items-center space-x-2">
                <Settings className="h-4 w-4" />
                <span className="hidden sm:inline">Admin</span>
              </TabsTrigger>
            )}
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="space-y-6">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Quick Stats
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="space-y-2">
                    <p className="text-muted-foreground">Total Portfolio</p>
                    {isLoadingSubscriptions ? (
                      <div className="animate-pulse bg-muted h-4 w-20 rounded" />
                    ) : (
                      <p className="font-semibold text-lg">${portfolioStats.totalPortfolioValue.toLocaleString()}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <p className="text-muted-foreground">Monthly Growth</p>
                    {isLoadingSubscriptions ? (
                      <div className="animate-pulse bg-muted h-4 w-16 rounded" />
                    ) : (
                      <p
                        className={`font-semibold text-lg flex items-center ${portfolioStats.monthlyGrowth >= 0 ? "text-green-600" : "text-red-600"}`}
                      >
                        {portfolioStats.monthlyGrowth >= 0 ? (
                          <ArrowUpRight className="h-4 w-4 mr-1" />
                        ) : (
                          <ArrowDownRight className="h-4 w-4 mr-1" />
                        )}
                        {portfolioStats.monthlyGrowth.toFixed(2)}%
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <p className="text-muted-foreground">Active Subs</p>
                    <p className="font-semibold text-lg">{portfolioStats.activeSubscriptions}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-muted-foreground">Wallets</p>
                    <p className="font-semibold text-lg">{portfolioStats.totalWallets}</p>
                  </div>
                </CardContent>
              </Card>

              {subscriptions.length === 0 && (
                <Card className="glass-card bg-gradient-to-br from-blue-500/5 to-purple-500/5 border-blue-500/20">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <CreditCard className="h-5 w-5 mr-2" />
                      No Active Subscription
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4 text-sm text-muted-foreground">Start your investment journey with VP Vault.</p>
                    <Button
                      onClick={handleNavigateToSubscription}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    >
                      Subscribe to VP Vault
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Wallet preview grid */}
              {wallets.length > 0 && (
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Wallet className="h-5 w-5 mr-2" />
                      Your Wallets
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {wallets.slice(0, 2).map((w) => (
                      <div
                        key={w.id}
                        className="glass-card p-4 rounded-lg border border-border/50 hover:border-border transition-colors"
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium text-foreground">{w.name}</p>
                            <p className="text-xs text-muted-foreground">{w.network}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-foreground">
                              ${Number.parseFloat(w.balance.usd).toLocaleString()}
                            </p>
                            <p className="text-xs text-muted-foreground">{w.balance.eth} ETH</p>
                          </div>
                        </div>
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
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Investment Portfolio
                </CardTitle>
                <Button
                  onClick={handleNavigateToPortfolio}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  Open Tracker
                </Button>
              </CardHeader>
              <CardContent>
                {isLoadingSubscriptions ? (
                  <div className="animate-pulse bg-muted h-6 w-32 rounded" />
                ) : subscriptions.length > 0 ? (
                  <div className="space-y-4">
                    {subscriptions.map((subscription) => (
                      <div key={subscription.id} className="glass-card p-4 rounded-lg border border-border/50">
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
                    <TrendingUp className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">No portfolio data.</h3>
                    <p className="text-muted-foreground mb-4">Start your investment journey with VP Vault</p>
                    <Button
                      onClick={handleNavigateToSubscription}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    >
                      Start Investing
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Wallets Tab */}
          <TabsContent value="wallets" className="space-y-6">
            <Card className="glass-card">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center">
                  <Wallet className="h-5 w-5 mr-2" />
                  Cryptocurrency Wallets
                </CardTitle>
                <Button
                  size="sm"
                  onClick={handleOpenWalletModal}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Create Wallet
                </Button>
              </CardHeader>
              <CardContent>
                {isLoadingWallets ? (
                  <div className="animate-pulse bg-muted h-6 w-32 rounded" />
                ) : wallets.length === 0 ? (
                  <div className="text-center py-8">
                    <Wallet className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">No wallets created yet</h3>
                    <p className="text-muted-foreground mb-4">Create your first crypto wallet to get started</p>
                    <Button
                      onClick={handleOpenWalletModal}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Create Your First Wallet
                    </Button>
                  </div>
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
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center">
                  <Activity className="h-5 w-5 mr-2" />
                  Trading APIs
                </CardTitle>
                <Button
                  onClick={handleNavigateToTradingAPIs}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <Settings className="h-4 w-4 mr-1" />
                  Manage APIs
                </Button>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Activity className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">Trading API Management</h3>
                  <p className="text-muted-foreground mb-4">Connect Binance, KuCoin and OKX for automated trading.</p>
                  <Button
                    onClick={handleNavigateToTradingAPIs}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    <Settings className="h-4 w-4 mr-1" />
                    Configure Trading APIs
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Referrals Tab */}
          <TabsContent value="referrals">
            <div className="space-y-6">
              {/* Referral Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="glass-card bg-gradient-to-br from-blue-500/10 to-blue-600/10 border-blue-500/20">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <Users className="h-5 w-5 text-blue-500" />
                      <div>
                        <p className="text-sm text-blue-600 dark:text-blue-400">Total Referrals</p>
                        <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                          {loadingReferrals ? "..." : referralStats?.totalReferrals || 0}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/20">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-5 w-5 text-green-500" />
                      <div>
                        <p className="text-sm text-green-600 dark:text-green-400">Total Earnings</p>
                        <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                          ${loadingReferrals ? "..." : referralStats?.totalEarnings?.toLocaleString() || 0}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 border-yellow-500/20">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <AwardIcon className="h-5 w-5 text-yellow-500" />
                      <div>
                        <p className="text-sm text-yellow-600 dark:text-yellow-400">Pending Earnings</p>
                        <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-300">
                          ${loadingReferrals ? "..." : referralStats?.pendingEarnings?.toLocaleString() || 0}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card bg-gradient-to-br from-purple-500/10 to-purple-600/10 border-purple-500/20">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <Target className="h-5 w-5 text-purple-500" />
                      <div>
                        <p className="text-sm text-purple-600 dark:text-purple-400">Conversion Rate</p>
                        <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">
                          {loadingReferrals ? "..." : referralStats?.conversionRate || 0}%
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Referral Tools */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <UserPlus className="h-5 w-5" />
                      <span>Your Referral Tools</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">Referral Code</label>
                      <div className="flex space-x-2">
                        <Input
                          value={referralStats?.referralCode || "Loading..."}
                          readOnly
                          className="font-mono glass-input"
                        />
                        <Button
                          variant="outline"
                          onClick={handleCopyReferralCode}
                          className="glass-button bg-transparent"
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">Referral Link</label>
                      <div className="flex space-x-2">
                        <Input
                          value={referralStats?.referralLink || "Loading..."}
                          readOnly
                          className="text-sm glass-input"
                        />
                        <Button
                          variant="outline"
                          onClick={handleCopyReferralLink}
                          className="glass-button bg-transparent"
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" onClick={shareReferralLink} className="glass-button bg-transparent">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Commission Structure</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 glass-card rounded-lg border border-blue-500/20">
                        <span className="font-medium">Basic Services</span>
                        <Badge variant="secondary" className="bg-blue-500/20 text-blue-600">
                          10% Commission
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center p-3 glass-card rounded-lg border border-green-500/20">
                        <span className="font-medium">Premium Services</span>
                        <Badge variant="secondary" className="bg-green-500/20 text-green-600">
                          20% Commission
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center p-3 glass-card rounded-lg border border-purple-500/20">
                        <span className="font-medium">Elite Services</span>
                        <Badge variant="secondary" className="bg-purple-500/20 text-purple-600">
                          30% Commission
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* How It Works */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>How It Works</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-xl font-bold text-blue-600">1</span>
                      </div>
                      <h3 className="font-semibold mb-2">Share Your Link</h3>
                      <p className="text-sm text-muted-foreground">
                        Share your unique referral link with friends and family
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-xl font-bold text-green-600">2</span>
                      </div>
                      <h3 className="font-semibold mb-2">They Sign Up</h3>
                      <p className="text-sm text-muted-foreground">
                        When someone registers using your link, they become your referral
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-xl font-bold text-purple-600">3</span>
                      </div>
                      <h3 className="font-semibold mb-2">Earn Commissions</h3>
                      <p className="text-sm text-muted-foreground">Earn commissions on all services they purchase</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analysis Tab */}
          <TabsContent value="analysis" className="space-y-6">
            <Card className="glass-card">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  AI Technical Analysis
                </CardTitle>
                <Button
                  onClick={handleNavigateToTechnicalAnalysis}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <TrendingUp className="h-4 w-4 mr-1" />
                  Open Tool
                </Button>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">AI-Powered Market Analysis</h3>
                  <p className="text-muted-foreground mb-4">
                    Get BUY/SELL signals with real-time market data and sentiment analysis.
                  </p>
                  <Button
                    onClick={handleNavigateToTechnicalAnalysis}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    <TrendingUp className="h-4 w-4 mr-1" />
                    Start Analysis
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <HelpCircle className="h-5 w-5" />
                  <span>Support Center</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">Need Help?</h3>
                  <p className="text-muted-foreground mb-4">
                    Our support team is here to assist you with any questions.
                  </p>
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    <MessageSquare className="h-4 w-4 mr-1" />
                    Contact Support
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* KYC Tab */}
          <TabsContent value="kyc" className="space-y-6">
            <Card className="glass-card">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="flex items-center">
                    <Shield className="h-5 w-5 mr-2" />
                    KYC Verification
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    Complete your identity verification to unlock all features
                  </p>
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
                      <Shield className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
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
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center">
                      <Crown className="h-5 w-5 mr-2" />
                      Admin Dashboard
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">Manage users, content, and platform settings</p>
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
                      className="h-20 flex flex-col items-center justify-center space-y-2 glass-button bg-transparent"
                    >
                      <BarChart3 className="h-6 w-6" />
                      <span>Analytics</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-20 flex flex-col items-center justify-center space-y-2 glass-button bg-transparent"
                    >
                      <Users className="h-6 w-6" />
                      <span>User Management</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-20 flex flex-col items-center justify-center space-y-2 glass-button bg-transparent"
                    >
                      <Settings className="h-6 w-6" />
                      <span>System Settings</span>
                    </Button>
                  </div>
                  <div className="mt-6">
                    <Button
                      onClick={handleNavigateToAdmin}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    >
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
        <DialogContent className="max-w-4xl glass-card">
          <DialogHeader>
            <DialogTitle className="text-foreground">Transaction History</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Recent transactions for {selectedWallet?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <p className="text-sm text-muted-foreground text-center">No transactions found for this wallet.</p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <DialogContent className="glass-card">
          <DialogHeader>
            <DialogTitle className="text-foreground">Delete Wallet</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Are you sure you want to delete "{selectedWallet?.name}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end space-x-2 pt-4">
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
