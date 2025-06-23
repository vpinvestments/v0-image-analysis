"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Loader2,
  Shield,
  Users,
  Newspaper,
  TrendingUp,
  Wallet,
  Settings,
  BarChart3,
  DollarSign,
  Activity,
  AlertTriangle,
  CheckCircle,
  UserCheck,
  MessageSquare,
  Bell,
  Database,
  LineChart,
  Target,
  Crown,
} from "lucide-react"
import { UserKYCManager } from "@/components/admin/UserKYCManager"
import { NewsManager } from "@/components/admin/NewsManager"
import { PageManager } from "@/components/admin/PageManager"

interface DashboardStats {
  totalUsers: number
  activeUsers: number
  pendingKYC: number
  approvedKYC: number
  totalRevenue: number
  monthlyRevenue: number
  vpVaultSubscriptions: number
  tradingSignalsPurchases: number
  totalWallets: number
  activeWallets: number
  totalPortfolios: number
  newsArticles: number
  publishedPages: number
  supportTickets: number
  systemHealth: number
}

export default function AdminPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [authError, setAuthError] = useState<string | null>(null)
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    activeUsers: 0,
    pendingKYC: 0,
    approvedKYC: 0,
    totalRevenue: 0,
    monthlyRevenue: 0,
    vpVaultSubscriptions: 0,
    tradingSignalsPurchases: 0,
    totalWallets: 0,
    activeWallets: 0,
    totalPortfolios: 0,
    newsArticles: 0,
    publishedPages: 0,
    supportTickets: 0,
    systemHealth: 98,
  })
  const { user, token } = useAuth()
  const router = useRouter()

  useEffect(() => {
    const checkAuth = () => {
      if (!user || !token) {
        router.push("/login")
        return
      }

      if (user.email !== "admin@vpinvestments.com") {
        setAuthError("Access denied. Admin privileges required.")
        setIsLoading(false)
        return
      }

      // Load dashboard stats
      loadDashboardStats()
      setIsLoading(false)
    }

    const timer = setTimeout(checkAuth, 100)
    return () => clearTimeout(timer)
  }, [user, token, router])

  const loadDashboardStats = async () => {
    // Simulate loading dashboard statistics
    // In a real app, this would fetch from multiple APIs
    setStats({
      totalUsers: 1247,
      activeUsers: 892,
      pendingKYC: 23,
      approvedKYC: 156,
      totalRevenue: 89750,
      monthlyRevenue: 12340,
      vpVaultSubscriptions: 89,
      tradingSignalsPurchases: 34,
      totalWallets: 234,
      activeWallets: 178,
      totalPortfolios: 445,
      newsArticles: 67,
      publishedPages: 12,
      supportTickets: 8,
      systemHealth: 98,
    })
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-600 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Loading Admin Dashboard</h2>
          <p className="text-gray-600">Verifying admin access...</p>
        </div>
      </div>
    )
  }

  if (authError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full">
          <Alert variant="destructive" className="mb-4">
            <Shield className="h-4 w-4" />
            <AlertDescription>{authError}</AlertDescription>
          </Alert>
          <div className="text-center">
            <Button onClick={() => router.push("/")} variant="outline">
              Return to Homepage
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">VP Investments Admin</h1>
              <p className="text-gray-600 mt-1">Comprehensive Platform Management</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="flex items-center space-x-1">
                <Activity className="h-4 w-4 text-green-500" />
                <span>System Health: {stats.systemHealth}%</span>
              </Badge>
              <div className="flex items-center space-x-2">
                <Shield className="h-6 w-6 text-green-600" />
                <span className="text-sm font-medium text-green-600">Admin Access</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-8 lg:w-auto">
            <TabsTrigger value="overview" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Users</span>
            </TabsTrigger>
            <TabsTrigger value="trading" className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4" />
              <span className="hidden sm:inline">Trading</span>
            </TabsTrigger>
            <TabsTrigger value="financial" className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4" />
              <span className="hidden sm:inline">Financial</span>
            </TabsTrigger>
            <TabsTrigger value="content" className="flex items-center space-x-2">
              <Newspaper className="h-4 w-4" />
              <span className="hidden sm:inline">Content</span>
            </TabsTrigger>
            <TabsTrigger value="support" className="flex items-center space-x-2">
              <MessageSquare className="h-4 w-4" />
              <span className="hidden sm:inline">Support</span>
            </TabsTrigger>
            <TabsTrigger value="system" className="flex items-center space-x-2">
              <Settings className="h-4 w-4" />
              <span className="hidden sm:inline">System</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center space-x-2">
              <LineChart className="h-4 w-4" />
              <span className="hidden sm:inline">Analytics</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {/* Key Metrics */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">{stats.activeUsers} active users</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">${stats.monthlyRevenue.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">Total: ${stats.totalRevenue.toLocaleString()}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">VP Vault Subs</CardTitle>
                  <Crown className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.vpVaultSubscriptions}</div>
                  <p className="text-xs text-muted-foreground">Premium subscribers</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Trading Signals</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.tradingSignalsPurchases}</div>
                  <p className="text-xs text-muted-foreground">VP-PRO-SCRIPT sales</p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <UserCheck className="h-5 w-5" />
                    <span>KYC Management</span>
                  </CardTitle>
                  <CardDescription>Review pending KYC applications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm">Pending Reviews</span>
                    <Badge variant="secondary">{stats.pendingKYC}</Badge>
                  </div>
                  <Button className="w-full" onClick={() => document.querySelector('[value="users"]')?.click()}>
                    Review KYC Applications
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Wallet className="h-5 w-5" />
                    <span>Wallet Overview</span>
                  </CardTitle>
                  <CardDescription>Monitor user wallets and transactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm">Active Wallets</span>
                    <Badge variant="secondary">
                      {stats.activeWallets}/{stats.totalWallets}
                    </Badge>
                  </div>
                  <Button className="w-full" variant="outline">
                    View Wallet Activity
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MessageSquare className="h-5 w-5" />
                    <span>Support Tickets</span>
                  </CardTitle>
                  <CardDescription>Handle customer support requests</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm">Open Tickets</span>
                    <Badge variant={stats.supportTickets > 10 ? "destructive" : "secondary"}>
                      {stats.supportTickets}
                    </Badge>
                  </div>
                  <Button className="w-full" variant="outline">
                    Manage Support
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* System Health */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5" />
                  <span>System Health</span>
                </CardTitle>
                <CardDescription>Overall platform performance and status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Overall Health</span>
                    <span className="text-sm text-muted-foreground">{stats.systemHealth}%</span>
                  </div>
                  <Progress value={stats.systemHealth} className="w-full" />
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>API Services</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Database</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Trading Signals</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-500" />
                      <span>Email Service</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <UserKYCManager />
          </TabsContent>

          {/* Trading Tab */}
          <TabsContent value="trading" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>VP-PRO-SCRIPT Sales</CardTitle>
                  <CardDescription>Trading signals script performance</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Total Sales</span>
                      <span className="font-bold">{stats.tradingSignalsPurchases}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Revenue</span>
                      <span className="font-bold">${(stats.tradingSignalsPurchases * 299).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Success Rate</span>
                      <Badge variant="secondary">87.3%</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Trading API Connections</CardTitle>
                  <CardDescription>User exchange integrations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Binance</span>
                      <Badge variant="secondary">45 users</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Coinbase</span>
                      <Badge variant="secondary">32 users</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Kraken</span>
                      <Badge variant="secondary">18 users</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Financial Tab */}
          <TabsContent value="financial" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>Revenue Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">VP Vault Subscriptions</span>
                      <span className="font-medium">${(stats.vpVaultSubscriptions * 99).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Trading Signals</span>
                      <span className="font-medium">${(stats.tradingSignalsPurchases * 299).toLocaleString()}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Premium Features</span>
                      <span className="font-medium">$2,450</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Monthly Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">+23.5%</div>
                  <p className="text-sm text-muted-foreground">vs last month</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Conversion Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12.8%</div>
                  <p className="text-sm text-muted-foreground">Free to paid users</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Content Tab */}
          <TabsContent value="content" className="space-y-6">
            <Tabs defaultValue="news" className="space-y-4">
              <TabsList>
                <TabsTrigger value="news">News Articles</TabsTrigger>
                <TabsTrigger value="pages">Pages</TabsTrigger>
              </TabsList>
              <TabsContent value="news">
                <NewsManager />
              </TabsContent>
              <TabsContent value="pages">
                <PageManager />
              </TabsContent>
            </Tabs>
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Customer Support Overview</CardTitle>
                <CardDescription>Manage customer inquiries and support tickets</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Support System</h3>
                  <p className="text-muted-foreground mb-4">Comprehensive support management coming soon</p>
                  <Button variant="outline">Configure Support Settings</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* System Tab */}
          <TabsContent value="system" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>System Configuration</CardTitle>
                  <CardDescription>Platform settings and configuration</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Button variant="outline" className="w-full justify-start">
                      <Settings className="mr-2 h-4 w-4" />
                      General Settings
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Database className="mr-2 h-4 w-4" />
                      Database Management
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Bell className="mr-2 h-4 w-4" />
                      Notification Settings
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>API Management</CardTitle>
                  <CardDescription>External API configurations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">CoinGecko API</span>
                      <Badge variant="secondary">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">TradingView API</span>
                      <Badge variant="secondary">Active</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Email Service</span>
                      <Badge variant="destructive">Limited</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>User Engagement</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">78.5%</div>
                  <p className="text-sm text-muted-foreground">Daily active users</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Feature Usage</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Portfolio Tracker</span>
                      <span>89%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Market Analysis</span>
                      <span>76%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Trading Signals</span>
                      <span>45%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Platform Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">+156</div>
                  <p className="text-sm text-muted-foreground">New users this week</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
