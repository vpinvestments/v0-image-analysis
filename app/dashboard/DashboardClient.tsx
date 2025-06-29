"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  Eye,
  EyeOff,
} from "lucide-react"
import { KYCForm } from "@/components/KYCForm"
import { AddTransactionModal } from "@/components/portfolio/AddTransactionModal"

interface UserType {
  id: string
  email: string
  name: string
  isAdmin?: boolean
  kycStatus?: "pending" | "approved" | "rejected" | "not_started"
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

  // Ensure user has default values
  const safeUser = {
    id: user?.id || "",
    email: user?.email || "",
    name: user?.name || "",
    isAdmin: user?.isAdmin || false,
    kycStatus: user?.kycStatus || "not_started",
  }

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
          <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {safeUser.name}!</h1>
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
            {safeUser.isAdmin && (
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
                  safeUser.kycStatus === "approved"
                    ? "bg-green-500/20 text-green-400 border-green-500/30"
                    : safeUser.kycStatus === "pending"
                      ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                      : safeUser.kycStatus === "rejected"
                        ? "bg-red-500/20 text-red-400 border-red-500/30"
                        : "bg-slate-500/20 text-slate-400 border-slate-500/30"
                }`}
              >
                {safeUser.kycStatus === "approved" && <CheckCircle className="h-4 w-4 mr-1" />}
                {safeUser.kycStatus === "pending" && <Clock className="h-4 w-4 mr-1" />}
                {safeUser.kycStatus === "rejected" && <AlertCircle className="h-4 w-4 mr-1" />}
                {safeUser.kycStatus === "not_started" && <User className="h-4 w-4 mr-1" />}
                {(safeUser.kycStatus || "not_started").replace("_", " ").toUpperCase()}
              </Badge>
            </div>

            {safeUser.kycStatus === "approved" ? (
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
              <KYCForm user={safeUser} />
            )}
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
          </TabsContent>

          {/* Admin Tab */}
          {safeUser.isAdmin && (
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
