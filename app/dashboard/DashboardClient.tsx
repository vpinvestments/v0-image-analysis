"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import {
  BarChart3,
  Wallet,
  TrendingUp,
  CreditCard,
  Users,
  MessageSquare,
  Shield,
  Settings,
  DollarSign,
  ArrowUpRight,
  Copy,
  Share2,
  ExternalLink,
  Plus,
  Activity,
  Award,
  Gift,
  LineChart,
  PieChart,
  Zap,
} from "lucide-react"
import { KYCForm } from "@/components/KYCForm"

interface User {
  id: string
  email: string
  name: string
  kyc_status: string
  is_admin: boolean
}

interface ReferralStats {
  totalReferrals: number
  totalCommissions: number
  pendingCommissions: number
  referralCode: string
  tier: string
  commissionRate: number
}

interface DashboardClientProps {
  user: User
}

export default function DashboardClient({ user }: DashboardClientProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("overview")
  const [referralStats, setReferralStats] = useState<ReferralStats | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (activeTab === "referrals") {
      fetchReferralStats()
    }
  }, [activeTab])

  const fetchReferralStats = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/referrals/user/${user.id}`)
      if (response.ok) {
        const data = await response.json()
        setReferralStats(data)
      }
    } catch (error) {
      console.error("Error fetching referral stats:", error)
    } finally {
      setLoading(false)
    }
  }

  const copyReferralCode = () => {
    if (referralStats?.referralCode) {
      navigator.clipboard.writeText(referralStats.referralCode)
      toast({
        title: "Copied!",
        description: "Referral code copied to clipboard",
      })
    }
  }

  const shareReferralLink = () => {
    const referralLink = `${window.location.origin}/register?ref=${referralStats?.referralCode}`
    navigator.clipboard.writeText(referralLink)
    toast({
      title: "Link Copied!",
      description: "Referral link copied to clipboard",
    })
  }

  const handleKYCSubmitted = () => {
    toast({
      title: "KYC Submitted",
      description: "Your KYC application has been submitted for review",
    })
    // Refresh the page or update user state
    window.location.reload()
  }

  const navigateToSupport = () => {
    router.push("/dashboard/support")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Welcome back, {user.name}!</h1>
          <p className="text-slate-300">Manage your investments and track your portfolio performance</p>
        </div>

        {/* Dashboard Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-9 mb-8 bg-slate-800/50 backdrop-blur-sm">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="portfolio" className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Portfolio
            </TabsTrigger>
            <TabsTrigger value="wallets" className="flex items-center gap-2">
              <Wallet className="w-4 h-4" />
              Wallets
            </TabsTrigger>
            <TabsTrigger value="trading" className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Trading
            </TabsTrigger>
            <TabsTrigger value="referrals" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Referrals
            </TabsTrigger>
            <TabsTrigger value="market-analysis" className="flex items-center gap-2">
              <LineChart className="w-4 h-4" />
              Market
            </TabsTrigger>
            <TabsTrigger value="ai-analysis" className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              AI Analysis
            </TabsTrigger>
            <TabsTrigger value="support" className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Support
            </TabsTrigger>
            <TabsTrigger value="kyc" className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              KYC
            </TabsTrigger>
            {user.is_admin && (
              <TabsTrigger value="admin" className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Admin
              </TabsTrigger>
            )}
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-blue-600/20 to-blue-800/20 border-blue-500/20 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-200 text-sm font-medium">Total Portfolio</p>
                      <p className="text-3xl font-bold text-white">$0</p>
                    </div>
                    <DollarSign className="w-8 h-8 text-blue-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-600/20 to-green-800/20 border-green-500/20 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-200 text-sm font-medium">Monthly Growth</p>
                      <p className="text-3xl font-bold text-white flex items-center gap-1">
                        12.50%
                        <ArrowUpRight className="w-5 h-5 text-green-400" />
                      </p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 border-purple-500/20 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-200 text-sm font-medium">Active Subs</p>
                      <p className="text-3xl font-bold text-white">0</p>
                    </div>
                    <CreditCard className="w-8 h-8 text-purple-400" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-600/20 to-orange-800/20 border-orange-500/20 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-200 text-sm font-medium">Wallets</p>
                      <p className="text-3xl font-bold text-white">0</p>
                    </div>
                    <Wallet className="w-8 h-8 text-orange-400" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Access Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* VP Vault Subscription */}
              <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white">VP Vault</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 mb-4">Start your investment journey with VP Vault.</p>
                  <Button
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 w-full"
                    onClick={() => router.push("/dashboard/vp-vault-subscription")}
                  >
                    Subscribe to VP Vault
                  </Button>
                </CardContent>
              </Card>

              {/* Market Analysis */}
              <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <LineChart className="w-5 h-5" />
                    Market Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 mb-4">Real-time market data and comprehensive analysis.</p>
                  <Button
                    className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 w-full"
                    onClick={() => router.push("/market-analysis")}
                  >
                    View Market Analysis
                  </Button>
                </CardContent>
              </Card>

              {/* AI Analysis */}
              <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    AI Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 mb-4">AI-powered technical analysis and trading signals.</p>
                  <Button
                    className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 w-full"
                    onClick={() => router.push("/dashboard/technical-analysis")}
                  >
                    Open AI Analysis
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
              <CardHeader className="text-center">
                <CardTitle className="text-white text-2xl">Investment Portfolio</CardTitle>
                <Button
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 mx-auto"
                  onClick={() => router.push("/dashboard/portfolio")}
                >
                  Open Tracker
                </Button>
              </CardHeader>
              <CardContent className="text-center py-12">
                <p className="text-slate-400 text-lg">No portfolio data.</p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Wallets Tab */}
          <TabsContent value="wallets" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Wallet className="w-5 h-5" />
                  Crypto Wallets
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Wallet className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 mb-4">No wallets created yet</p>
                  <Button
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                    onClick={() => router.push("/dashboard/portfolio")}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Wallet
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Trading Tab */}
          <TabsContent value="trading" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Trading APIs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Activity className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 mb-4">Connect your exchange APIs to start trading</p>
                  <Button
                    className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                    onClick={() => router.push("/dashboard/trading-apis")}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Manage Trading APIs
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Referrals Tab */}
          <TabsContent value="referrals" className="space-y-6">
            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
                <p className="text-slate-400 mt-4">Loading referral data...</p>
              </div>
            ) : (
              <>
                {/* Referral Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="bg-gradient-to-br from-blue-600/20 to-blue-800/20 border-blue-500/20 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-blue-200 text-sm font-medium">Total Referrals</p>
                          <p className="text-3xl font-bold text-white">{referralStats?.totalReferrals || 0}</p>
                        </div>
                        <Users className="w-8 h-8 text-blue-400" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-green-600/20 to-green-800/20 border-green-500/20 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-green-200 text-sm font-medium">Total Commissions</p>
                          <p className="text-3xl font-bold text-white">${referralStats?.totalCommissions || 0}</p>
                        </div>
                        <DollarSign className="w-8 h-8 text-green-400" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-yellow-600/20 to-yellow-800/20 border-yellow-500/20 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-yellow-200 text-sm font-medium">Pending</p>
                          <p className="text-3xl font-bold text-white">${referralStats?.pendingCommissions || 0}</p>
                        </div>
                        <Award className="w-8 h-8 text-yellow-400" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-purple-600/20 to-purple-800/20 border-purple-500/20 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-purple-200 text-sm font-medium">Commission Rate</p>
                          <p className="text-3xl font-bold text-white">{referralStats?.commissionRate || 10}%</p>
                        </div>
                        <Gift className="w-8 h-8 text-purple-400" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Referral Code */}
                <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white">Your Referral Code</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-600">
                          <p className="text-2xl font-mono text-white">
                            {referralStats?.referralCode || `VP${user.id}`}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={copyReferralCode}
                          className="border-slate-600 hover:bg-slate-700 bg-transparent"
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={shareReferralLink}
                          className="border-slate-600 hover:bg-slate-700 bg-transparent"
                        >
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Commission Structure */}
                <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white">Commission Structure</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-600">
                        <Badge className="bg-blue-600 mb-2">Basic</Badge>
                        <p className="text-2xl font-bold text-white">10%</p>
                        <p className="text-slate-400 text-sm">0-10 referrals</p>
                      </div>
                      <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-600">
                        <Badge className="bg-green-600 mb-2">Premium</Badge>
                        <p className="text-2xl font-bold text-white">20%</p>
                        <p className="text-slate-400 text-sm">11-50 referrals</p>
                      </div>
                      <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-600">
                        <Badge className="bg-purple-600 mb-2">Elite</Badge>
                        <p className="text-2xl font-bold text-white">30%</p>
                        <p className="text-slate-400 text-sm">50+ referrals</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* How It Works */}
                <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-white">How It Works</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                          1
                        </div>
                        <h3 className="text-white font-semibold mb-2">Share Your Code</h3>
                        <p className="text-slate-400 text-sm">
                          Share your unique referral code with friends and family
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                          2
                        </div>
                        <h3 className="text-white font-semibold mb-2">They Sign Up</h3>
                        <p className="text-slate-400 text-sm">
                          When they register using your code, they become your referral
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                          3
                        </div>
                        <h3 className="text-white font-semibold mb-2">Earn Commissions</h3>
                        <p className="text-slate-400 text-sm">
                          Earn commissions on their subscription fees and trading activity
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </TabsContent>

          {/* Market Analysis Tab */}
          <TabsContent value="market-analysis" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Market Overview */}
              <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <LineChart className="w-5 h-5" />
                    Market Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <LineChart className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-400 mb-4">Real-time market data and comprehensive analysis</p>
                    <Button
                      className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700"
                      onClick={() => router.push("/market-overview")}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Market Overview
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Market Data */}
              <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <PieChart className="w-5 h-5" />
                    Market Data
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <PieChart className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-400 mb-4">Live cryptocurrency market data and charts</p>
                    <Button
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                      onClick={() => router.push("/market-data")}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Market Data
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Crypto ETFs */}
              <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Crypto ETFs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <TrendingUp className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-400 mb-4">Track and analyze cryptocurrency ETF performance</p>
                    <Button
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                      onClick={() => router.push("/crypto-etfs")}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Crypto ETFs
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* On-Chain Analytics */}
              <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <BarChart3 className="w-5 h-5" />
                    On-Chain Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <BarChart3 className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-400 mb-4">Deep blockchain analytics and metrics</p>
                    <Button
                      className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700"
                      onClick={() => router.push("/on-chain-analytics")}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Analytics
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* AI Analysis Tab */}
          <TabsContent value="ai-analysis" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  AI Technical Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Zap className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 mb-4">Get AI-powered market analysis and trading insights</p>
                  <Button
                    className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
                    onClick={() => router.push("/dashboard/technical-analysis")}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Open AI Analysis Center
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Customer Support
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <MessageSquare className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 mb-4">Need help? Our support team is here for you</p>
                  <Button
                    className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700"
                    onClick={navigateToSupport}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Open Support Center
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* KYC Tab */}
          <TabsContent value="kyc" className="space-y-6">
            <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Identity Verification (KYC)
                </CardTitle>
              </CardHeader>
              <CardContent>
                {user.kyc_status === "approved" ? (
                  <div className="text-center py-8">
                    <Shield className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-2">KYC Approved</h3>
                    <p className="text-slate-400">Your identity has been verified successfully</p>
                    <Badge className="bg-green-600 mt-4">Verified</Badge>
                  </div>
                ) : user.kyc_status === "pending" ? (
                  <div className="text-center py-8">
                    <Shield className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-2">KYC Under Review</h3>
                    <p className="text-slate-400">Your KYC application is being reviewed</p>
                    <Badge className="bg-yellow-600 mt-4">Pending</Badge>
                  </div>
                ) : (
                  <div>
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-white mb-2">Complete Your Identity Verification</h3>
                      <p className="text-slate-400">
                        To access all features and increase your limits, please complete the KYC process.
                      </p>
                    </div>
                    <KYCForm user={user} onKYCSubmitted={handleKYCSubmitted} />
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Admin Tab */}
          {user.is_admin && (
            <TabsContent value="admin" className="space-y-6">
              <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    Administrator Panel
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <Settings className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-400 mb-4">Access administrative functions and system management</p>
                    <Button
                      className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700"
                      onClick={() => router.push("/admin")}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Open Admin Panel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  )
}
