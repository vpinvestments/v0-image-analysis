"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { FluidContainer } from "@/components/fluid-container"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Shield,
  TrendingUp,
  Wallet,
  ArrowUpRight,
  DollarSign,
  BarChart3,
  Bell,
  CreditCard,
  LineChart,
  LogOut,
  PieChart,
  Calendar,
  Settings,
} from "lucide-react"
import WalletCreationModal from "@/components/wallet/WalletCreationModal"
import SendTransactionModal from "@/components/wallet/SendTransactionModal"
import TransactionHistoryModal from "@/components/wallet/TransactionHistoryModal"
import type { Wallet as WalletType } from "@/lib/wallet-storage"
import { useAuth } from "@/lib/auth-context"
import KYCForm from "@/components/KYCForm"

interface UserType {
  id: string
  email: string
  firstName: string
  lastName: string
  kycStatus: string
}

interface DashboardUser {
  id: string
  email: string
  name: string
  investmentExperience: "beginner" | "intermediate" | "advanced"
  riskTolerance: "low" | "medium" | "high"
  createdAt: Date
}

interface Subscription {
  id: string
  monthlyAmount: number
  securityModule: string
  paymentMethod: string
  status: string
  createdAt: string
  nextBillingDate: string
  currentValue: number
  totalInvested: number
  performance: number
}

interface DashboardClientProps {
  user: DashboardUser | UserType
}

export default function DashboardClient({ user }: DashboardClientProps) {
  const router = useRouter()
  const { logout } = useAuth()
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([])
  const [wallets, setWallets] = useState<WalletType[]>([])
  const [isLoadingSubscriptions, setIsLoadingSubscriptions] = useState(true)
  const [isLoadingWallets, setIsLoadingWallets] = useState(true)
  const [showWalletCreation, setShowWalletCreation] = useState(false)
  const [showSendTransaction, setShowSendTransaction] = useState(false)
  const [showTransactionHistory, setShowTransactionHistory] = useState(false)
  const [selectedWallet, setSelectedWallet] = useState<WalletType | null>(null)
  const [loading, setLoading] = useState(true)
  const [refreshKey, setRefreshKey] = useState(0)

  // Fetch subscriptions
  useEffect(() => {
    const fetchSubscriptions = async () => {
      try {
        console.log("Fetching subscriptions from dashboard...")
        const response = await fetch("/api/vp-vault/subscriptions", {
          cache: "no-store",
          headers: {
            "Cache-Control": "no-cache",
          },
        })
        const data = await response.json()
        console.log("Subscription response:", data)

        if (data.success) {
          setSubscriptions(data.subscriptions)
          console.log("Set subscriptions:", data.subscriptions)
        } else {
          console.error("Failed to fetch subscriptions:", data.error)
        }
      } catch (error) {
        console.error("Error fetching subscriptions:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchSubscriptions()
  }, [refreshKey])

  useEffect(() => {
    fetchWallets()
  }, [user.id])

  const fetchWallets = useCallback(async () => {
    try {
      setIsLoadingWallets(true)
      const response = await fetch(`/api/wallet/user/${user.id}`, {
        cache: "no-store",
      })
      if (response.ok) {
        const data = await response.json()
        setWallets(data.wallets || [])
      }
    } catch (error) {
      console.error("Failed to fetch wallets:", error)
    } finally {
      setIsLoadingWallets(false)
    }
  }, [user.id])

  const handleWalletCreated = () => {
    fetchWallets()
  }

  const handleSendTransaction = (wallet: WalletType) => {
    setSelectedWallet(wallet)
    setShowSendTransaction(true)
  }

  const handleViewTransactions = (wallet: WalletType) => {
    setSelectedWallet(wallet)
    setShowTransactionHistory(true)
  }

  const handleDeleteWallet = async (walletId: string) => {
    if (confirm("Are you sure you want to delete this wallet?")) {
      try {
        const response = await fetch(`/api/wallet/${walletId}`, {
          method: "DELETE",
        })
        if (response.ok) {
          fetchWallets()
        }
      } catch (error) {
        console.error("Failed to delete wallet:", error)
      }
    }
  }

  const handleTransactionSent = () => {
    fetchWallets()
  }

  const portfolioStats = useMemo(() => {
    const subscriptionValue = subscriptions.reduce((total, sub) => {
      return total + (sub.currentValue || 0)
    }, 0)

    const walletValue = wallets.reduce((total, wallet) => {
      return total + Number.parseFloat(wallet.balance.usd || "0")
    }, 0)

    const totalPortfolioValue = subscriptionValue + walletValue

    const totalInvested = subscriptions.reduce((total, sub) => {
      const monthsActive = Math.floor((Date.now() - new Date(sub.startDate).getTime()) / (1000 * 60 * 60 * 24 * 30))
      return total + sub.monthlyAmount * Math.max(1, monthsActive)
    }, 0)

    const portfolioPerformance = totalInvested > 0 ? ((totalPortfolioValue - totalInvested) / totalInvested) * 100 : 0

    return { totalPortfolioValue, totalInvested, portfolioPerformance }
  }, [subscriptions, wallets])

  const getKYCStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  const handleKYCSubmitted = () => {
    setRefreshKey((prev) => prev + 1)
  }

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "bg-green-100 text-green-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "high":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getSecurityModuleIcon = (module: string) => {
    switch (module) {
      case "custody":
        return <Shield className="h-4 w-4" />
      case "multisig":
        return <Settings className="h-4 w-4" />
      case "mpc":
        return <PieChart className="h-4 w-4" />
      default:
        return <Shield className="h-4 w-4" />
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  // Calculate total portfolio value
  const totalPortfolioValue = subscriptions.reduce((sum, sub) => sum + sub.currentValue, 0)
  const totalInvested = subscriptions.reduce((sum, sub) => sum + sub.totalInvested, 0)
  const totalPerformance = totalInvested > 0 ? ((totalPortfolioValue - totalInvested) / totalInvested) * 100 : 0

  // Add a refresh button for testing
  const handleRefresh = () => {
    setLoading(true)
    setRefreshKey((prev) => prev + 1)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <FluidContainer>
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-2xl font-bold text-blue-600">
                VP Investments
              </Link>
              <Badge variant="outline" className="text-blue-600 border-blue-200">
                Dashboard
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
              </Button>
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </FluidContainer>
      </div>

      <FluidContainer className="py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name}!</h1>
          <p className="text-gray-600 mt-2">Manage your investments and explore new opportunities</p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="bg-white border">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            <TabsTrigger value="wallets">Wallets</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border-0 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Portfolio Value</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(totalPortfolioValue)}</div>
                  <p className="text-xs text-muted-foreground">
                    {subscriptions.length > 0
                      ? `${subscriptions.length} active investment(s)`
                      : "Start investing to see your portfolio grow"}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Performance</CardTitle>
                  <LineChart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className={`text-2xl font-bold ${totalPerformance >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {totalPerformance >= 0 ? "+" : ""}
                    {totalPerformance.toFixed(2)}%
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {subscriptions.length > 0
                      ? `Total invested: ${formatCurrency(totalInvested)}`
                      : "No active investments yet"}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Risk Profile</CardTitle>
                  <Shield className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold capitalize">{user.riskTolerance}</div>
                  <p className="text-xs text-muted-foreground">Based on your profile</p>
                </CardContent>
              </Card>
            </div>

            {/* VP Vault Featured Product - Only show if no subscriptions */}
            {subscriptions.length === 0 && (
              <Card className="border-0 shadow-sm bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center text-blue-900">
                        <Shield className="h-6 w-6 mr-2" />
                        VP Vault - Premium Investment Solution
                      </CardTitle>
                      <CardDescription className="text-blue-700">
                        Institutional-grade cryptocurrency security with professional management
                      </CardDescription>
                    </div>
                    <Badge className="bg-blue-600 text-white">Featured</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-900">Up to 20x</div>
                      <p className="text-sm text-blue-700">Potential Returns in 3 Years</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-900">Multi-Sig</div>
                      <p className="text-sm text-blue-700">Enterprise Security</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-900">24/7</div>
                      <p className="text-sm text-blue-700">Professional Management</p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      onClick={() => router.push("/dashboard/vp-vault-subscription")}
                      className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 flex-1"
                    >
                      Start VP Vault Subscription
                      <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Button>
                    <Link href="/vp-vault">
                      <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-50">
                        Learn More
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Actions */}
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Get started with these popular features</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Link href="/dashboard/vp-vault-subscription">
                    <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center">
                      <Wallet className="h-6 w-6 mb-2" />
                      <span>VP Vault</span>
                    </Button>
                  </Link>
                  <Link href="/portfolio-calculator">
                    <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center">
                      <BarChart3 className="h-6 w-6 mb-2" />
                      <span>Portfolio Calculator</span>
                    </Button>
                  </Link>
                  <Link href="/crypto-cards">
                    <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center">
                      <CreditCard className="h-6 w-6 mb-2" />
                      <span>Crypto Cards</span>
                    </Button>
                  </Link>
                  <Link href="/risk-assessment">
                    <Button variant="outline" className="w-full h-24 flex flex-col items-center justify-center">
                      <PieChart className="h-6 w-6 mb-2" />
                      <span>Risk Assessment</span>
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="portfolio" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">Investment Portfolio</h2>
                <p className="text-gray-600">Track your VP Vault investments and performance</p>
              </div>
              <Button onClick={handleRefresh} variant="outline" size="sm">
                <TrendingUp className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>

            {loading ? (
              <Card className="border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="text-center">Loading your investments...</div>
                </CardContent>
              </Card>
            ) : subscriptions.length > 0 ? (
              <>
                {/* Portfolio Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="border-0 shadow-sm">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Total Value</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{formatCurrency(totalPortfolioValue)}</div>
                    </CardContent>
                  </Card>
                  <Card className="border-0 shadow-sm">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{formatCurrency(totalInvested)}</div>
                    </CardContent>
                  </Card>
                  <Card className="border-0 shadow-sm">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">Performance</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div
                        className={`text-2xl font-bold ${totalPerformance >= 0 ? "text-green-600" : "text-red-600"}`}
                      >
                        {totalPerformance >= 0 ? "+" : ""}
                        {totalPerformance.toFixed(2)}%
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Active Subscriptions */}
                <Card className="border-0 shadow-sm">
                  <CardHeader>
                    <CardTitle>Your VP Vault Investments</CardTitle>
                    <CardDescription>Active cryptocurrency investment subscriptions</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {subscriptions.map((subscription) => (
                      <div
                        key={subscription.id}
                        className="border rounded-lg p-4 bg-gradient-to-r from-blue-50 to-green-50"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                              {getSecurityModuleIcon(subscription.securityModule)}
                            </div>
                            <div>
                              <h3 className="font-semibold text-blue-900">VP Vault Investment</h3>
                              <p className="text-sm text-blue-700 capitalize">
                                {subscription.securityModule.replace("_", " ")} Security
                              </p>
                            </div>
                          </div>
                          <Badge className="bg-green-100 text-green-800">Active</Badge>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          <div>
                            <p className="text-sm text-gray-600">Monthly Investment</p>
                            <p className="font-semibold">{formatCurrency(subscription.monthlyAmount)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Current Value</p>
                            <p className="font-semibold">{formatCurrency(subscription.currentValue)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Performance</p>
                            <p
                              className={`font-semibold ${subscription.performance >= 0 ? "text-green-600" : "text-red-600"}`}
                            >
                              {subscription.performance >= 0 ? "+" : ""}
                              {subscription.performance.toFixed(2)}%
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Next Billing</p>
                            <p className="font-semibold">{formatDate(subscription.nextBillingDate)}</p>
                          </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-blue-200">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-blue-700">
                              <span className="flex items-center">
                                <Calendar className="h-4 w-4 mr-1" />
                                Started {formatDate(subscription.createdAt)}
                              </span>
                              <span className="flex items-center">
                                <CreditCard className="h-4 w-4 mr-1" />
                                {subscription.paymentMethod.replace("_", " ")}
                              </span>
                            </div>
                            <Button variant="outline" size="sm" className="border-blue-300 text-blue-700">
                              Manage
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Add More Investments */}
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Expand Your Portfolio</h3>
                    <p className="text-gray-600 mb-6">
                      Add more VP Vault investments to diversify your cryptocurrency portfolio
                    </p>
                    <Button
                      onClick={() => router.push("/dashboard/vp-vault-subscription")}
                      className="bg-gradient-to-r from-blue-600 to-green-600"
                    >
                      Add New Investment
                    </Button>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle>Your Portfolio</CardTitle>
                  <CardDescription>Track your investments and performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <Wallet className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No investments yet</h3>
                    <p className="text-gray-600 mb-6 max-w-md mx-auto">
                      Start building your crypto portfolio with our secure platform
                    </p>
                    <Button
                      onClick={() => router.push("/dashboard/vp-vault-subscription")}
                      className="bg-gradient-to-r from-blue-600 to-blue-700"
                    >
                      Start Investing with VP Vault
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="wallets" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">Cryptocurrency Wallets</h2>
                <p className="text-gray-600">Manage your single-sig and multisig wallets</p>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Wallet className="h-4 w-4 mr-2" />
                Create Wallet
              </Button>
            </div>

            <Card className="border-0 shadow-sm">
              <CardContent className="text-center py-12">
                <Wallet className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Wallet Feature Coming Soon</h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  Advanced cryptocurrency wallet management with multisig support will be available soon
                </p>
                <Button variant="outline" disabled>
                  <Wallet className="h-4 w-4 mr-2" />
                  Create Wallet (Coming Soon)
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <div className="space-y-6">
              <KYCForm user={user} onKYCSubmitted={handleKYCSubmitted} />

              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Your account details and preferences</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-2">Personal Information</h3>
                      <div className="space-y-2">
                        <p>
                          <span className="font-medium">Name:</span> {user.name}
                        </p>
                        <p>
                          <span className="font-medium">Email:</span> {user.email}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium text-gray-500 mb-2">Investment Profile</h3>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">Experience:</span>
                          <Badge className="bg-blue-100 text-blue-800">{user.investmentExperience}</Badge>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">Risk Tolerance:</span>
                          <Badge className={getRiskBadgeColor(user.riskTolerance)}>{user.riskTolerance}</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </FluidContainer>

      {/* Modals */}
      <WalletCreationModal
        isOpen={showWalletCreation}
        onClose={() => setShowWalletCreation(false)}
        onWalletCreated={handleWalletCreated}
        userId={user.id}
      />

      <SendTransactionModal
        isOpen={showSendTransaction}
        onClose={() => setShowSendTransaction(false)}
        wallet={selectedWallet}
        onTransactionSent={handleTransactionSent}
      />

      <TransactionHistoryModal
        isOpen={showTransactionHistory}
        onClose={() => setShowTransactionHistory(false)}
        wallet={selectedWallet}
      />
    </div>
  )
}
