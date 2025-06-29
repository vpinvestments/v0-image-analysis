"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  DollarSign,
  Users,
  Activity,
  Plus,
  Download,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Copy,
  Share2,
  Settings,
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
  Calculator,
  Zap,
  Target,
  Crown,
  Eye,
  EyeOff,
  RefreshCw,
  Globe,
  Smartphone,
  Import,
  ExternalLink,
} from "lucide-react"
import { KYCForm } from "@/components/KYCForm"
import { AddTransactionModal } from "@/components/portfolio/AddTransactionModal"

interface UserType {
  id: string
  email: string
  name: string
  isAdmin: boolean
  kycStatus: "pending" | "approved" | "rejected" | "not_started"
}

interface DashboardClientProps {
  user: UserType
}

interface Transaction {
  id: string
  type: "buy" | "sell"
  symbol: string
  amount: number
  price: number
  total: number
  date: string
  exchange?: string
  fees?: number
}

interface PortfolioAsset {
  symbol: string
  name: string
  amount: number
  value: number
  price: number
  change24h: number
  allocation: number
}

export default function DashboardClient({ user }: DashboardClientProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("overview")
  const [showAddTransaction, setShowAddTransaction] = useState(false)
  const [portfolioData, setPortfolioData] = useState<PortfolioAsset[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null)
  const [showBalance, setShowBalance] = useState(true)

  // Mock data - in real app, this would come from APIs
  const mockPortfolioData: PortfolioAsset[] = [
    { symbol: "BTC", name: "Bitcoin", amount: 0.5, value: 21500, price: 43000, change24h: 2.5, allocation: 45 },
    { symbol: "ETH", name: "Ethereum", amount: 8.2, value: 18040, price: 2200, change24h: -1.2, allocation: 38 },
    { symbol: "ADA", name: "Cardano", amount: 5000, value: 2500, price: 0.5, change24h: 3.8, allocation: 5 },
    { symbol: "DOT", name: "Polkadot", amount: 400, value: 2800, price: 7, change24h: -0.5, allocation: 6 },
    { symbol: "LINK", name: "Chainlink", amount: 200, value: 2900, price: 14.5, change24h: 1.8, allocation: 6 },
  ]

  const mockTransactions: Transaction[] = [
    {
      id: "1",
      type: "buy",
      symbol: "BTC",
      amount: 0.1,
      price: 42000,
      total: 4200,
      date: "2024-01-15",
      exchange: "Binance",
      fees: 21,
    },
    {
      id: "2",
      type: "sell",
      symbol: "ETH",
      amount: 2,
      price: 2300,
      total: 4600,
      date: "2024-01-14",
      exchange: "Coinbase",
      fees: 23,
    },
    {
      id: "3",
      type: "buy",
      symbol: "ADA",
      amount: 1000,
      price: 0.48,
      total: 480,
      date: "2024-01-13",
      exchange: "Kraken",
      fees: 2.4,
    },
  ]

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setPortfolioData(mockPortfolioData)
      setTransactions(mockTransactions)
      setLoading(false)
    }, 1000)
  }, [])

  const totalPortfolioValue = portfolioData.reduce((sum, asset) => sum + asset.value, 0)
  const totalChange24h = portfolioData.reduce((sum, asset) => sum + (asset.value * asset.change24h) / 100, 0)
  const changePercentage = totalPortfolioValue > 0 ? (totalChange24h / totalPortfolioValue) * 100 : 0

  const handleAddTransaction = (transaction: Omit<Transaction, "id">) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    }
    setTransactions((prev) => [newTransaction, ...prev])
    setShowAddTransaction(false)
  }

  const exportPortfolio = (format: "csv" | "json") => {
    const data =
      format === "csv"
        ? portfolioData
            .map(
              (asset) =>
                `${asset.symbol},${asset.name},${asset.amount},${asset.value},${asset.price},${asset.change24h}%`,
            )
            .join("\n")
        : JSON.stringify(portfolioData, null, 2)

    const blob = new Blob([data], { type: format === "csv" ? "text/csv" : "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `portfolio.${format}`
    a.click()
    URL.revokeObjectURL(url)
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
        "Your portfolio value is calculated using real-time market prices multiplied by your holdings for each asset.",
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading dashboard...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {user.name}!</h1>
          <p className="text-slate-300">Manage your cryptocurrency portfolio and trading activities</p>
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
            {user.isAdmin && (
              <TabsTrigger value="admin" className="data-[state=active]:bg-white/20 text-white">
                Admin
              </TabsTrigger>
            )}
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Portfolio</CardTitle>
                  <DollarSign className="h-4 w-4 text-green-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {showBalance ? `$${totalPortfolioValue.toLocaleString()}` : "••••••"}
                  </div>
                  <div
                    className={`text-xs flex items-center ${changePercentage >= 0 ? "text-green-400" : "text-red-400"}`}
                  >
                    {changePercentage >= 0 ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    )}
                    {Math.abs(changePercentage).toFixed(2)}% (24h)
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Wallets</CardTitle>
                  <Wallet className="h-4 w-4 text-blue-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">3</div>
                  <p className="text-xs text-slate-300">2 Hot, 1 Cold</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Trading P&L</CardTitle>
                  <Activity className="h-4 w-4 text-purple-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-400">+$2,847</div>
                  <p className="text-xs text-slate-300">This month</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Referral Earnings</CardTitle>
                  <Users className="h-4 w-4 text-yellow-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$156</div>
                  <p className="text-xs text-slate-300">5 referrals</p>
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
                  onClick={() => setActiveTab("portfolio")}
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
                  onClick={() => setActiveTab("analysis")}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <LineChart className="h-4 w-4 mr-2" />
                  Analyze
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {transactions.slice(0, 5).map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`p-2 rounded-full ${transaction.type === "buy" ? "bg-green-500/20" : "bg-red-500/20"}`}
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
                        <p className="text-slate-300 text-sm">{transaction.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-medium">${transaction.total.toLocaleString()}</p>
                      <p className="text-slate-300 text-sm">
                        {transaction.amount} {transaction.symbol}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white">Portfolio Overview</h2>
                <p className="text-slate-300">Track and manage your cryptocurrency holdings</p>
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
                <Button
                  variant="outline"
                  size="sm"
                  className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Analytics
                </Button>
              </div>
            </div>

            {/* Portfolio Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <DollarSign className="h-5 w-5 mr-2 text-green-400" />
                    Total Value
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white">
                    {showBalance ? `$${totalPortfolioValue.toLocaleString()}` : "••••••"}
                  </div>
                  <div
                    className={`text-sm flex items-center mt-2 ${changePercentage >= 0 ? "text-green-400" : "text-red-400"}`}
                  >
                    {changePercentage >= 0 ? (
                      <TrendingUp className="h-4 w-4 mr-1" />
                    ) : (
                      <TrendingDown className="h-4 w-4 mr-1" />
                    )}
                    {Math.abs(changePercentage).toFixed(2)}% (24h)
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <PieChart className="h-5 w-5 mr-2 text-blue-400" />
                    Assets
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-white">{portfolioData.length}</div>
                  <p className="text-slate-300 text-sm mt-2">Different cryptocurrencies</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Activity className="h-5 w-5 mr-2 text-purple-400" />
                    Best Performer
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">ADA</div>
                  <div className="text-green-400 text-sm mt-2 flex items-center">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    +3.8% (24h)
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Assets Table */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Your Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="border-white/20">
                        <TableHead className="text-slate-300">Asset</TableHead>
                        <TableHead className="text-slate-300">Holdings</TableHead>
                        <TableHead className="text-slate-300">Price</TableHead>
                        <TableHead className="text-slate-300">Value</TableHead>
                        <TableHead className="text-slate-300">24h Change</TableHead>
                        <TableHead className="text-slate-300">Allocation</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {portfolioData.map((asset) => (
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
                            {showBalance ? asset.amount.toLocaleString() : "••••"}
                          </TableCell>
                          <TableCell className="text-white">${asset.price.toLocaleString()}</TableCell>
                          <TableCell className="text-white font-medium">
                            {showBalance ? `$${asset.value.toLocaleString()}` : "••••••"}
                          </TableCell>
                          <TableCell>
                            <div
                              className={`flex items-center ${asset.change24h >= 0 ? "text-green-400" : "text-red-400"}`}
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
                              <span className="text-sm">{asset.allocation}%</span>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Recent Transactions */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Recent Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.slice(0, 10).map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <div
                          className={`p-2 rounded-full ${transaction.type === "buy" ? "bg-green-500/20" : "bg-red-500/20"}`}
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
                          <p className="text-slate-300 text-sm">
                            {transaction.amount} {transaction.symbol} @ ${transaction.price.toLocaleString()}
                          </p>
                          <p className="text-slate-400 text-xs">
                            {transaction.exchange} • {transaction.date}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-medium">${transaction.total.toLocaleString()}</p>
                        {transaction.fees && <p className="text-slate-400 text-sm">Fee: ${transaction.fees}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Wallets Tab */}
          <TabsContent value="wallets" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-white">Wallet Management</h2>
                <p className="text-slate-300">Manage your cryptocurrency wallets</p>
              </div>
              <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                <Plus className="h-4 w-4 mr-2" />
                Create Wallet
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Hot Wallet */}
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white flex items-center">
                      <Smartphone className="h-5 w-5 mr-2 text-orange-400" />
                      Hot Wallet
                    </CardTitle>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-slate-300 text-sm">Total Balance</p>
                    <p className="text-2xl font-bold text-white">{showBalance ? "$28,450" : "••••••"}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-300">BTC</span>
                      <span className="text-white">{showBalance ? "0.35" : "••••"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">ETH</span>
                      <span className="text-white">{showBalance ? "5.2" : "••••"}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-white/20 text-white hover:bg-white/10 bg-transparent"
                    >
                      <ArrowUpRight className="h-4 w-4 mr-1" />
                      Send
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-white/20 text-white hover:bg-white/10 bg-transparent"
                    >
                      <ArrowDownRight className="h-4 w-4 mr-1" />
                      Receive
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                    >
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Cold Wallet */}
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white flex items-center">
                      <Shield className="h-5 w-5 mr-2 text-blue-400" />
                      Cold Storage
                    </CardTitle>
                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">Secure</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-slate-300 text-sm">Total Balance</p>
                    <p className="text-2xl font-bold text-white">{showBalance ? "$15,890" : "••••••"}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-300">BTC</span>
                      <span className="text-white">{showBalance ? "0.15" : "••••"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">ETH</span>
                      <span className="text-white">{showBalance ? "3.0" : "••••"}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-white/20 text-white hover:bg-white/10 bg-transparent"
                    >
                      <Import className="h-4 w-4 mr-1" />
                      Import
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-white/20 text-white hover:bg-white/10 bg-transparent"
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                    >
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Exchange Wallet */}
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white flex items-center">
                      <Globe className="h-5 w-5 mr-2 text-purple-400" />
                      Exchange
                    </CardTitle>
                    <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">Connected</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-slate-300 text-sm">Total Balance</p>
                    <p className="text-2xl font-bold text-white">{showBalance ? "$3,400" : "••••••"}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-300">USDT</span>
                      <span className="text-white">{showBalance ? "2,000" : "••••"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">ADA</span>
                      <span className="text-white">{showBalance ? "2,800" : "••••"}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-white/20 text-white hover:bg-white/10 bg-transparent"
                    >
                      <RefreshCw className="h-4 w-4 mr-1" />
                      Sync
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-white/20 text-white hover:bg-white/10 bg-transparent"
                    >
                      <ExternalLink className="h-4 w-4 mr-1" />
                      Trade
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                    >
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Trading Tab */}
          <TabsContent value="trading" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-white">Trading Dashboard</h2>
                <p className="text-slate-300">Monitor your trading performance and execute trades</p>
              </div>
              <Button
                onClick={() => router.push("/dashboard/trading-apis")}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                Open Trading Interface
              </Button>
            </div>

            {/* Trading Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-sm font-medium">Total P&L</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-400">+$2,847</div>
                  <p className="text-xs text-slate-300">This month</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-sm font-medium">Win Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">68.5%</div>
                  <p className="text-xs text-slate-300">Last 30 trades</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-sm font-medium">Active Positions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">7</div>
                  <p className="text-xs text-slate-300">3 Long, 4 Short</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-sm font-medium">Volume (24h)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">$45,230</div>
                  <p className="text-xs text-slate-300">Across all pairs</p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Trade Actions */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button
                  onClick={() => router.push("/dashboard/trading-apis")}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <Zap className="h-4 w-4 mr-2" />
                  Spot Trading
                </Button>
                <Button
                  onClick={() => router.push("/derivatives-futures")}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <Target className="h-4 w-4 mr-2" />
                  Futures
                </Button>
                <Button
                  onClick={() => router.push("/dashboard/trading-signals")}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <Activity className="h-4 w-4 mr-2" />
                  Signals
                </Button>
                <Button
                  onClick={() => router.push("/dashboard/technical-analysis")}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <LineChart className="h-4 w-4 mr-2" />
                  Analysis
                </Button>
              </CardContent>
            </Card>

            {/* Recent Trades */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Recent Trades</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { pair: "BTC/USDT", type: "Long", entry: 43200, exit: 44100, pnl: 900, time: "2 hours ago" },
                    { pair: "ETH/USDT", type: "Short", entry: 2250, exit: 2180, pnl: 350, time: "4 hours ago" },
                    { pair: "ADA/USDT", type: "Long", entry: 0.48, exit: 0.52, pnl: 200, time: "6 hours ago" },
                  ].map((trade, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-white/5">
                      <div className="flex items-center space-x-4">
                        <div
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            trade.type === "Long" ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          {trade.type}
                        </div>
                        <div>
                          <p className="text-white font-medium">{trade.pair}</p>
                          <p className="text-slate-300 text-sm">
                            Entry: ${trade.entry} → Exit: ${trade.exit}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-medium ${trade.pnl > 0 ? "text-green-400" : "text-red-400"}`}>
                          {trade.pnl > 0 ? "+" : ""}${trade.pnl}
                        </p>
                        <p className="text-slate-400 text-sm">{trade.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Referrals Tab */}
          <TabsContent value="referrals" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-white">Referral Program</h2>
                <p className="text-slate-300">Earn rewards by inviting friends to VP Investments</p>
              </div>
              <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                <Share2 className="h-4 w-4 mr-2" />
                Share Referral Link
              </Button>
            </div>

            {/* Referral Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-sm font-medium">Total Earnings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-400">$1,247</div>
                  <p className="text-xs text-slate-300">All time</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-sm font-medium">Active Referrals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">23</div>
                  <p className="text-xs text-slate-300">Currently active</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-sm font-medium">This Month</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-white">$156</div>
                  <p className="text-xs text-slate-300">5 new referrals</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-sm font-medium">Tier Level</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-400 flex items-center">
                    <Crown className="h-6 w-6 mr-2" />
                    Gold
                  </div>
                  <p className="text-xs text-slate-300">15% commission</p>
                </CardContent>
              </Card>
            </div>

            {/* Tier Progress */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Tier Progress</CardTitle>
                <CardDescription className="text-slate-300">
                  Refer more users to unlock higher commission rates
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {[
                    { tier: "Bronze", referrals: 5, commission: "5%", current: false, completed: true },
                    { tier: "Silver", referrals: 15, commission: "10%", current: false, completed: true },
                    { tier: "Gold", referrals: 25, commission: "15%", current: true, completed: false },
                    { tier: "Platinum", referrals: 50, commission: "20%", current: false, completed: false },
                  ].map((tier) => (
                    <div key={tier.tier} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            tier.completed ? "bg-green-500" : tier.current ? "bg-yellow-500" : "bg-slate-600"
                          }`}
                        >
                          {tier.completed ? (
                            <CheckCircle className="h-4 w-4 text-white" />
                          ) : tier.current ? (
                            <Clock className="h-4 w-4 text-white" />
                          ) : (
                            <div className="w-2 h-2 bg-white rounded-full" />
                          )}
                        </div>
                        <div>
                          <p className="text-white font-medium">{tier.tier} Tier</p>
                          <p className="text-slate-300 text-sm">
                            {tier.referrals} referrals • {tier.commission} commission
                          </p>
                        </div>
                      </div>
                      {tier.current && (
                        <div className="text-right">
                          <p className="text-white text-sm">23/25</p>
                          <div className="w-24 bg-white/20 rounded-full h-2 mt-1">
                            <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "92%" }} />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Referral Code */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Your Referral Code</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Input value="VP-INV-ABC123" readOnly className="bg-white/10 border-white/20 text-white" />
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                    onClick={() => navigator.clipboard.writeText("VP-INV-ABC123")}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-slate-300 text-sm">
                  Share this code with friends to earn 15% commission on their trading fees
                </p>
              </CardContent>
            </Card>

            {/* Recent Referrals */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Recent Referrals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "John D.", joined: "2 days ago", earnings: "$45", status: "Active" },
                    { name: "Sarah M.", joined: "1 week ago", earnings: "$78", status: "Active" },
                    { name: "Mike R.", joined: "2 weeks ago", earnings: "$33", status: "Active" },
                  ].map((referral, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-white/5">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                            {referral.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-white font-medium">{referral.name}</p>
                          <p className="text-slate-300 text-sm">Joined {referral.joined}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-green-400 font-medium">{referral.earnings}</p>
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                          {referral.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analysis Tab */}
          <TabsContent value="analysis" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Market Analysis & Tools</h2>
              <p className="text-slate-300">Access professional analysis tools and market insights</p>
            </div>

            {/* Analysis Tools Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card
                className="bg-white/10 backdrop-blur-md border-white/20 cursor-pointer hover:bg-white/15 transition-colors"
                onClick={() => router.push("/dashboard/technical-analysis")}
              >
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <LineChart className="h-5 w-5 mr-2 text-blue-400" />
                    Technical Analysis
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    Advanced charting and technical indicators
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant="outline"
                    className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    Open Charts
                  </Button>
                </CardContent>
              </Card>

              <Card
                className="bg-white/10 backdrop-blur-md border-white/20 cursor-pointer hover:bg-white/15 transition-colors"
                onClick={() => router.push("/dashboard/ai-market-analysis")}
              >
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-purple-400" />
                    AI Market Analysis
                  </CardTitle>
                  <CardDescription className="text-slate-300">
                    AI-powered market insights and predictions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant="outline"
                    className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    View Analysis
                  </Button>
                </CardContent>
              </Card>

              <Card
                className="bg-white/10 backdrop-blur-md border-white/20 cursor-pointer hover:bg-white/15 transition-colors"
                onClick={() => router.push("/on-chain-analytics")}
              >
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Activity className="h-5 w-5 mr-2 text-green-400" />
                    On-Chain Analytics
                  </CardTitle>
                  <CardDescription className="text-slate-300">Blockchain data and network metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant="outline"
                    className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    Explore Data
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Tools & Calculators */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Tools & Calculators</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button
                  onClick={() => router.push("/portfolio-calculator")}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10 h-auto py-4 flex-col"
                >
                  <Calculator className="h-6 w-6 mb-2" />
                  Portfolio Calculator
                </Button>
                <Button
                  onClick={() => router.push("/risk-assessment")}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10 h-auto py-4 flex-col"
                >
                  <Shield className="h-6 w-6 mb-2" />
                  Risk Assessment
                </Button>
                <Button
                  onClick={() => router.push("/dca-planner")}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10 h-auto py-4 flex-col"
                >
                  <Target className="h-6 w-6 mb-2" />
                  DCA Planner
                </Button>
                <Button
                  onClick={() => router.push("/retirement-planning")}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10 h-auto py-4 flex-col"
                >
                  <PieChart className="h-6 w-6 mb-2" />
                  Retirement Planning
                </Button>
              </CardContent>
            </Card>

            {/* Market Insights */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Market Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    title: "Bitcoin Dominance Rising",
                    description: "BTC dominance increased to 52.3%, indicating potential altcoin weakness",
                    trend: "up",
                    time: "2 hours ago",
                  },
                  {
                    title: "Ethereum Network Activity",
                    description: "Gas fees decreased by 15% as network congestion reduces",
                    trend: "down",
                    time: "4 hours ago",
                  },
                  {
                    title: "DeFi TVL Growth",
                    description: "Total Value Locked in DeFi protocols reached $45B milestone",
                    trend: "up",
                    time: "6 hours ago",
                  },
                ].map((insight, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 rounded-lg bg-white/5">
                    <div className={`p-2 rounded-full ${insight.trend === "up" ? "bg-green-500/20" : "bg-red-500/20"}`}>
                      {insight.trend === "up" ? (
                        <TrendingUp className="h-4 w-4 text-green-400" />
                      ) : (
                        <TrendingDown className="h-4 w-4 text-red-400" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-medium">{insight.title}</h4>
                      <p className="text-slate-300 text-sm mt-1">{insight.description}</p>
                      <p className="text-slate-400 text-xs mt-2">{insight.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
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

            {/* Support Tickets */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Your Support Tickets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { id: "#12345", subject: "Trading API Connection Issue", status: "Open", updated: "2 hours ago" },
                    { id: "#12344", subject: "Withdrawal Pending", status: "In Progress", updated: "1 day ago" },
                    { id: "#12343", subject: "KYC Document Upload", status: "Resolved", updated: "3 days ago" },
                  ].map((ticket) => (
                    <div key={ticket.id} className="flex items-center justify-between p-4 rounded-lg bg-white/5">
                      <div>
                        <p className="text-white font-medium">{ticket.subject}</p>
                        <p className="text-slate-300 text-sm">
                          Ticket {ticket.id} • Updated {ticket.updated}
                        </p>
                      </div>
                      <Badge
                        className={`${
                          ticket.status === "Open"
                            ? "bg-red-500/20 text-red-400 border-red-500/30"
                            : ticket.status === "In Progress"
                              ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                              : "bg-green-500/20 text-green-400 border-green-500/30"
                        }`}
                      >
                        {ticket.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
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
                  user.kycStatus === "approved"
                    ? "bg-green-500/20 text-green-400 border-green-500/30"
                    : user.kycStatus === "pending"
                      ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                      : user.kycStatus === "rejected"
                        ? "bg-red-500/20 text-red-400 border-red-500/30"
                        : "bg-slate-500/20 text-slate-400 border-slate-500/30"
                }`}
              >
                {user.kycStatus === "approved" && <CheckCircle className="h-4 w-4 mr-1" />}
                {user.kycStatus === "pending" && <Clock className="h-4 w-4 mr-1" />}
                {user.kycStatus === "rejected" && <AlertCircle className="h-4 w-4 mr-1" />}
                {user.kycStatus === "not_started" && <User className="h-4 w-4 mr-1" />}
                {user.kycStatus.replace("_", " ").toUpperCase()}
              </Badge>
            </div>

            {user.kycStatus === "approved" ? (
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
              <KYCForm />
            )}
          </TabsContent>

          {/* Admin Tab */}
          {user.isAdmin && (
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
        />
      </div>
    </div>
  )
}
