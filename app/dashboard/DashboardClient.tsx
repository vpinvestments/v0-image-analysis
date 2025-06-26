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
} from "lucide-react"
import WalletCreationModal from "@/components/wallet/WalletCreationModal"
import SendTransactionModal from "@/components/wallet/SendTransactionModal"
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
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome back, {user.name}!</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Manage your investments and track your portfolio performance
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 mb-8">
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
              <TrendingUp className="h-4 w-4" />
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
            {user.isAdmin && (
              <TabsTrigger value="admin" className="flex items-center space-x-2">
                <Settings className="h-4 w-4" />
                <span className="hidden sm:inline">Admin</span>
              </TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="overview">
            <div className="space-y-6">
              <Card>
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
                <Card>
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
                <Card>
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

          <TabsContent value="portfolio">
            <Card>
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Investment Portfolio</CardTitle>
                <Button onClick={handleNavigateToPortfolio}>Open Tracker</Button>
              </CardHeader>
              <CardContent>
                {isLoadingSubscriptions ? (
                  <p className="animate-pulse bg-gray-200 h-6 w-32 rounded" />
                ) : subscriptions.length > 0 ? (
                  <div className="space-y-2 text-sm">
                    <p>
                      Current Value:{" "}
                      <span className="font-semibold">${portfolioStats.totalPortfolioValue.toLocaleString()}</span>
                    </p>
                    <p className={portfolioStats.monthlyGrowth >= 0 ? "text-green-600" : "text-red-600"}>
                      P/L: {portfolioStats.monthlyGrowth.toFixed(2)}%
                    </p>
                  </div>
                ) : (
                  <p>No portfolio data.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="wallets">
            <Card>
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Cryptocurrency Wallets</CardTitle>
                <Button size="sm" onClick={handleOpenWalletModal}>
                  <UserPlus className="h-4 w-4 mr-1" />
                  Create Wallet
                </Button>
              </CardHeader>
              <CardContent>
                {isLoadingWallets ? (
                  <p className="animate-pulse bg-gray-200 h-6 w-32 rounded" />
                ) : wallets.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No wallets created yet.</p>
                ) : (
                  <ul className="space-y-2 text-sm">
                    {wallets.map((w) => (
                      <li
                        key={w.id}
                        className="border rounded p-3 flex justify-between hover:bg-muted cursor-pointer"
                        onClick={() => handleWalletAction("viewTransactions", w)}
                      >
                        <span>{w.name}</span>
                        <span>${Number.parseFloat(w.balance.usd).toLocaleString()}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trading">
            <Card>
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

          <TabsContent value="referrals">
            <div className="space-y-6">
              {/* Referral Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <Users className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="text-sm text-blue-600 dark:text-blue-400">Total Referrals</p>
                        <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                          {loadingReferrals ? "..." : referralStats?.totalReferrals || 0}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="text-sm text-green-600 dark:text-green-400">Total Earnings</p>
                        <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                          ${loadingReferrals ? "..." : referralStats?.totalEarnings?.toLocaleString() || 0}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 border-yellow-200 dark:border-yellow-800">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <AwardIcon className="h-5 w-5 text-yellow-600" />
                      <div>
                        <p className="text-sm text-yellow-600 dark:text-yellow-400">Pending Earnings</p>
                        <p className="text-2xl font-bold text-yellow-700 dark:text-yellow-300">
                          ${loadingReferrals ? "..." : referralStats?.pendingEarnings?.toLocaleString() || 0}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-2">
                      <Target className="h-5 w-5 text-purple-600" />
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
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <UserPlus className="h-5 w-5" />
                      <span>Your Referral Tools</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                        Referral Code
                      </label>
                      <div className="flex space-x-2">
                        <Input value={referralStats?.referralCode || "Loading..."} readOnly className="font-mono" />
                        <Button variant="outline" onClick={handleCopyReferralCode}>
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                        Referral Link
                      </label>
                      <div className="flex space-x-2">
                        <Input value={referralStats?.referralLink || "Loading..."} readOnly className="text-sm" />
                        <Button variant="outline" onClick={handleCopyReferralLink}>
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" onClick={shareReferralLink}>
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Commission Structure</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <span className="font-medium">Basic Services</span>
                        <Badge variant="secondary">10% Commission</Badge>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <span className="font-medium">Premium Services</span>
                        <Badge variant="secondary">20% Commission</Badge>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <span className="font-medium">Elite Services</span>
                        <Badge variant="secondary">30% Commission</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* How It Works */}
              <Card>
                <CardHeader>
                  <CardTitle>How It Works</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-xl font-bold text-blue-600">1</span>
                      </div>
                      <h3 className="font-semibold mb-2">Share Your Link</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Share your unique referral link with friends and family
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-xl font-bold text-green-600">2</span>
                      </div>
                      <h3 className="font-semibold mb-2">They Sign Up</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        When someone registers using your link, they become your referral
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-xl font-bold text-purple-600">3</span>
                      </div>
                      <h3 className="font-semibold mb-2">Earn Commissions</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Earn commissions on all services they purchase
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analysis">
            <Card>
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

          <TabsContent value="support">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <HelpCircle className="h-4 w-4" />
                  <span>Support Center</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Manage your support tickets and get help from our team.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="kyc">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">KYC Status</h2>
              <Badge className={`inline-flex items-center space-x-1 ${currentKycConfig.color}`}>
                <currentKycConfig.icon className="h-3 w-3" />
                <span>{currentKycConfig.text}</span>
              </Badge>
            </div>
          </TabsContent>

          {user.isAdmin && (
            <TabsContent value="admin">
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Administrator Panel</h2>
                <Button onClick={handleNavigateToAdmin}>
                  <Settings className="h-4 w-4 mr-1" />
                  Open Admin Dashboard
                </Button>
              </div>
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
