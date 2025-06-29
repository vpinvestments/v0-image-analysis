"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Activity,
  Plus,
  Download,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  MessageSquare,
  Phone,
  Mail,
  Shield,
  CheckCircle,
  Clock,
  AlertCircle,
  User,
  PieChart,
  LineChart,
  Eye,
  EyeOff,
  RefreshCw,
  AlertTriangle,
  Send,
  HelpCircle,
  Zap,
  CreditCard,
  Settings,
} from "lucide-react"
import { KYCForm } from "@/components/KYCForm"
import { AddTransactionModal } from "@/components/portfolio/AddTransactionModal"
import { useToast } from "@/hooks/use-toast"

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
  quantity: number
  price: number
  total: number
  date: string
  exchange?: string
  fees?: number
}

interface PortfolioAsset {
  symbol: string
  name: string
  holdings: number
  avgBuyPrice: number
  currentPrice: number
  value: number
  profitLoss: number
  profitLossPercent: number
  change24h: number
  change7d: number
  allocation: number
}

interface PortfolioData {
  totalValue: number
  totalCost: number
  totalProfitLoss: number
  totalProfitLossPercent: number
  dayChange: number
  dayChangePercent: number
  assets: PortfolioAsset[]
  transactions: Transaction[]
}

interface DashboardStats {
  totalPortfolioValue: number
  totalChange24h: number
  changePercentage: number
  activeWallets: number
  tradingPnL: number
  referralEarnings: number
  referralCount: number
}

interface SupportTicket {
  id: string
  ticket_number: string
  subject: string
  message: string
  category: string
  priority: string
  status: string
  created_at: string
  updated_at: string
}

interface SupportMessage {
  id: string
  message: string
  is_internal: boolean
  user_name?: string
  admin_name?: string
  created_at: string
}

interface SupportCategory {
  id: string
  name: string
  description: string
  icon: string
}

export default function DashboardClient({ user }: DashboardClientProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("overview")
  const [supportActiveTab, setSupportActiveTab] = useState("tickets")
  const [showAddTransaction, setShowAddTransaction] = useState(false)
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null)
  const [dashboardStats, setDashboardStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null)
  const [showBalance, setShowBalance] = useState(true)

  // Support ticket state
  const [tickets, setTickets] = useState<SupportTicket[]>([])
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null)
  const [ticketMessages, setTicketMessages] = useState<SupportMessage[]>([])
  const [showTicketDialog, setShowTicketDialog] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [replyMessage, setReplyMessage] = useState("")

  // New ticket form state
  const [newTicket, setNewTicket] = useState({
    subject: "",
    message: "",
    category: "",
    priority: "medium",
    name: user?.name || "",
    email: user?.email || "",
  })

  const categories: SupportCategory[] = [
    { id: "account", name: "Account Issues", description: "Login, registration, profile problems", icon: "User" },
    { id: "trading", name: "Trading Support", description: "Trading platform, orders, positions", icon: "Zap" },
    {
      id: "payments",
      name: "Payments & Billing",
      description: "Deposits, withdrawals, billing issues",
      icon: "CreditCard",
    },
    { id: "technical", name: "Technical Issues", description: "Website bugs, app problems", icon: "Settings" },
    { id: "security", name: "Security Concerns", description: "Account security, suspicious activity", icon: "Shield" },
    { id: "general", name: "General Inquiry", description: "Other questions and feedback", icon: "HelpCircle" },
  ]

  // Ensure user has default values
  const safeUser = {
    id: user?.id || "",
    email: user?.email || "",
    name: user?.name || "",
    isAdmin: user?.isAdmin || false,
    kycStatus: user?.kycStatus || "not_started",
  }

  // Get auth token from localStorage or context
  const getAuthToken = () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("token") || localStorage.getItem("authToken")
    }
    return null
  }

  // Fetch complete portfolio data with real prices
  const fetchPortfolioData = async () => {
    try {
      const token = getAuthToken()
      const response = await fetch(`/api/portfolio?userId=${safeUser.id}`, {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `HTTP ${response.status}: Failed to fetch portfolio data`)
      }

      const data = await response.json()
      console.log("Portfolio data received:", data)
      return data
    } catch (error) {
      console.error("Error fetching portfolio:", error)
      throw error
    }
  }

  // Fetch dashboard stats
  const fetchDashboardStats = async () => {
    try {
      const token = getAuthToken()
      const response = await fetch(`/api/dashboard/stats?userId=${safeUser.id}`, {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
          "Content-Type": "application/json",
        },
      })

      if (!response.ok) {
        console.warn("Dashboard stats API not available, using defaults")
        return {
          totalPortfolioValue: 0,
          totalChange24h: 0,
          changePercentage: 0,
          activeWallets: 0,
          tradingPnL: 0,
          referralEarnings: 0,
          referralCount: 0,
        }
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error("Error fetching dashboard stats:", error)
      // Return default stats if API fails
      return {
        totalPortfolioValue: 0,
        totalChange24h: 0,
        changePercentage: 0,
        activeWallets: 0,
        tradingPnL: 0,
        referralEarnings: 0,
        referralCount: 0,
      }
    }
  }

  // Support ticket functions
  const fetchTickets = async () => {
    if (!safeUser.id) return

    try {
      console.log("🎫 Dashboard: Fetching support tickets...")
      const response = await fetch("/api/support/tickets")
      if (response.ok) {
        const data = await response.json()
        setTickets(data.tickets || [])
        console.log("🎫 Dashboard: Fetched", data.tickets?.length || 0, "tickets")
      } else {
        console.error("🎫 Dashboard: Failed to fetch tickets:", response.status)
      }
    } catch (error) {
      console.error("🎫 Dashboard: Error fetching tickets:", error)
      toast({
        title: "Error",
        description: "Failed to fetch support tickets",
        variant: "destructive",
      })
    }
  }

  const fetchTicketDetails = async (ticketId: string) => {
    try {
      console.log("🎫 Dashboard: Fetching ticket details for:", ticketId)
      const response = await fetch(`/api/support/tickets/${ticketId}`)
      if (response.ok) {
        const data = await response.json()
        setSelectedTicket(data.ticket)
        setTicketMessages(data.messages || [])
        setShowTicketDialog(true)
        console.log("🎫 Dashboard: Fetched ticket details:", data.ticket.ticket_number)
      } else {
        console.error("🎫 Dashboard: Failed to fetch ticket details:", response.status)
      }
    } catch (error) {
      console.error("🎫 Dashboard: Error fetching ticket details:", error)
      toast({
        title: "Error",
        description: "Failed to fetch ticket details",
        variant: "destructive",
      })
    }
  }

  const submitTicket = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTicket.subject.trim() || !newTicket.message.trim() || !newTicket.category) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    try {
      setSubmitting(true)
      console.log("🎫 Dashboard: Submitting support ticket:", newTicket)

      const response = await fetch("/api/support/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTicket),
      })

      if (response.ok) {
        const data = await response.json()
        const createdTicket = data.ticket
        console.log("🎫 Dashboard: ✅ Support ticket created:", createdTicket.ticket_number)

        // Show success toast with ticket number
        toast({
          title: "✅ Support Ticket Created!",
          description: (
            <div className="space-y-2">
              <p>Ticket #{createdTicket.ticket_number} has been created successfully.</p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setSupportActiveTab("tickets")
                  // Small delay to ensure tab switch happens
                  setTimeout(() => {
                    const element = document.getElementById("support-tickets-section")
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" })
                    }
                  }, 100)
                }}
                className="mt-2"
              >
                View My Tickets
              </Button>
            </div>
          ),
          duration: 8000, // Show for 8 seconds
        })

        // Update local state immediately for better UX
        setTickets((prevTickets) => [createdTicket, ...prevTickets])

        // Reset form
        setNewTicket({
          subject: "",
          message: "",
          category: "",
          priority: "medium",
          name: safeUser.name,
          email: safeUser.email,
        })

        // Switch to tickets tab after a short delay
        setTimeout(() => {
          setSupportActiveTab("tickets")
        }, 2000)
      } else {
        const errorData = await response.json()
        console.error("🎫 Dashboard: Failed to submit ticket:", errorData)
        throw new Error(errorData.error || "Failed to submit ticket")
      }
    } catch (error) {
      console.error("🎫 Dashboard: Error submitting ticket:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to submit support ticket",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const submitReply = async () => {
    if (!selectedTicket || !replyMessage.trim()) return

    try {
      console.log("🎫 Dashboard: Submitting reply to ticket:", selectedTicket.id)

      const response = await fetch(`/api/support/tickets/${selectedTicket.id}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: replyMessage }),
      })

      if (response.ok) {
        console.log("🎫 Dashboard: ✅ Reply submitted")
        setReplyMessage("")
        fetchTicketDetails(selectedTicket.id)
        fetchTickets()
        toast({
          title: "Success",
          description: "Reply sent successfully",
        })
      } else {
        const errorData = await response.json()
        console.error("🎫 Dashboard: Failed to submit reply:", errorData)
        throw new Error(errorData.error || "Failed to send reply")
      }
    } catch (error) {
      console.error("🎫 Dashboard: Error sending reply:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send reply",
        variant: "destructive",
      })
    }
  }

  // Load all dashboard data
  const loadDashboardData = async () => {
    setLoading(true)
    setError(null)

    try {
      console.log("Loading dashboard data for user:", safeUser.id)

      // Fetch portfolio data with real prices
      const portfolioResult = await fetchPortfolioData()
      console.log("Portfolio result:", portfolioResult)

      setPortfolioData(portfolioResult)

      // Update dashboard stats from portfolio data
      if (portfolioResult) {
        setDashboardStats({
          totalPortfolioValue: portfolioResult.totalValue || 0,
          totalChange24h: portfolioResult.dayChange || 0,
          changePercentage: portfolioResult.dayChangePercent || 0,
          activeWallets: 0, // This would come from wallet API
          tradingPnL: 0, // This would come from trading API
          referralEarnings: 0, // This would come from referral API
          referralCount: 0, // This would come from referral API
        })
      }

      console.log("Dashboard data loaded successfully")
    } catch (error) {
      console.error("Error loading dashboard data:", error)
      setError("Failed to load dashboard data. Please try again.")

      // Set empty portfolio data on error
      setPortfolioData({
        totalValue: 0,
        totalCost: 0,
        totalProfitLoss: 0,
        totalProfitLossPercent: 0,
        dayChange: 0,
        dayChangePercent: 0,
        assets: [],
        transactions: [],
      })

      setDashboardStats({
        totalPortfolioValue: 0,
        totalChange24h: 0,
        changePercentage: 0,
        activeWallets: 0,
        tradingPnL: 0,
        referralEarnings: 0,
        referralCount: 0,
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (safeUser.id) {
      loadDashboardData()
      fetchTickets()
    }
  }, [safeUser.id])

  const handleAddTransaction = async (transaction: Omit<Transaction, "id">) => {
    try {
      const token = getAuthToken()

      const requestBody = {
        userId: safeUser.id,
        symbol: transaction.symbol,
        type: transaction.type,
        quantity: transaction.quantity,
        price: transaction.price,
        date: transaction.date,
        exchange: transaction.exchange,
        fees: transaction.fees,
      }

      console.log("Sending transaction request:", requestBody)

      const response = await fetch("/api/portfolio/transactions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify(requestBody),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        console.error("Transaction API error:", errorData)
        throw new Error(errorData.error || errorData.details || `HTTP ${response.status}: Failed to add transaction`)
      }

      const result = await response.json()
      console.log("Transaction added successfully:", result)

      // Show success message
      toast({
        title: "Transaction Added",
        description: `Successfully added ${transaction.type} transaction for ${transaction.symbol}`,
      })

      // Close modal
      setShowAddTransaction(false)

      // Refresh all portfolio data to get updated calculations with real prices
      console.log("Refreshing portfolio data after transaction...")
      await loadDashboardData()
    } catch (error) {
      console.error("Error adding transaction:", error)
      const errorMessage = error instanceof Error ? error.message : "Failed to add transaction. Please try again."
      setError(errorMessage)

      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      })
    }
  }

  const exportPortfolio = (format: "csv" | "json") => {
    if (!portfolioData || portfolioData.assets.length === 0) {
      toast({
        title: "No Data",
        description: "No portfolio data to export",
        variant: "destructive",
      })
      return
    }

    const data =
      format === "csv"
        ? portfolioData.assets
            .map(
              (asset) =>
                `${asset.symbol},${asset.name},${asset.holdings},${asset.value},${asset.currentPrice},${asset.change24h}%`,
            )
            .join("\n")
        : JSON.stringify(portfolioData.assets, null, 2)

    const blob = new Blob([data], { type: format === "csv" ? "text/csv" : "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `portfolio-${new Date().toISOString().split("T")[0]}.${format}`
    a.click()
    URL.revokeObjectURL(url)

    toast({
      title: "Export Complete",
      description: `Portfolio exported as ${format.toUpperCase()}`,
    })
  }

  const refreshData = async () => {
    await loadDashboardData()
    await fetchTickets()
    toast({
      title: "Data Refreshed",
      description: "Dashboard data has been updated with real-time prices",
    })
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
        "Your portfolio value is calculated using real-time market prices from TradingView multiplied by your holdings for each asset.",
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

  // Check if we have any data to show (either assets or transactions)
  const hasPortfolioData = portfolioData && (portfolioData.assets.length > 0 || portfolioData.transactions.length > 0)

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "destructive" | "outline" | "secondary"> = {
      open: "destructive",
      in_progress: "default",
      waiting_customer: "secondary",
      resolved: "outline",
      closed: "secondary",
    }
    return <Badge variant={variants[status] || "default"}>{status.replace("_", " ")}</Badge>
  }

  const getPriorityBadge = (priority: string) => {
    const variants: Record<string, "default" | "destructive" | "outline" | "secondary"> = {
      low: "secondary",
      medium: "default",
      high: "destructive",
      urgent: "destructive",
    }
    return <Badge variant={variants[priority] || "default"}>{priority}</Badge>
  }

  const getCategoryIcon = (category: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      account: <User className="h-4 w-4" />,
      trading: <Zap className="h-4 w-4" />,
      payments: <CreditCard className="h-4 w-4" />,
      technical: <Settings className="h-4 w-4" />,
      security: <Shield className="h-4 w-4" />,
      general: <HelpCircle className="h-4 w-4" />,
    }
    return iconMap[category] || <HelpCircle className="h-4 w-4" />
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <div className="text-white text-xl">Loading dashboard...</div>
          <div className="text-slate-300 text-sm mt-2">Fetching real-time portfolio data...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {safeUser.name}!</h1>
              <p className="text-slate-300">Manage your cryptocurrency portfolio with real-time TradingView data</p>
            </div>
            <Button
              onClick={refreshData}
              variant="outline"
              size="sm"
              className="border-white/20 text-white hover:bg-white/10 bg-transparent"
              disabled={loading}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center">
              <AlertTriangle className="h-5 w-5 text-red-400 mr-2" />
              <span className="text-red-400">{error}</span>
              <Button
                onClick={() => setError(null)}
                variant="ghost"
                size="sm"
                className="ml-auto text-red-400 hover:bg-red-500/20"
              >
                ×
              </Button>
            </div>
          )}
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
            {/* Real-Time Portfolio Value Banner */}
            <Card className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-md border-white/30">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-medium text-white mb-1">Real-Time Portfolio Value</h2>
                    <p className="text-slate-300 text-sm">Powered by TradingView data</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-white mb-1">
                      {showBalance
                        ? `$${(portfolioData?.totalValue || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                        : "••••••"}
                    </div>
                    <div
                      className={`text-sm flex items-center justify-end ${
                        (portfolioData?.dayChangePercent || 0) >= 0 ? "text-green-400" : "text-red-400"
                      }`}
                    >
                      {(portfolioData?.dayChangePercent || 0) >= 0 ? (
                        <TrendingUp className="h-4 w-4 mr-1" />
                      ) : (
                        <TrendingDown className="h-4 w-4 mr-1" />
                      )}
                      {showBalance ? (
                        <>
                          ${Math.abs(portfolioData?.dayChange || 0).toFixed(2)} (
                          {Math.abs(portfolioData?.dayChangePercent || 0).toFixed(2)}%)
                        </>
                      ) : (
                        "••••"
                      )}
                      <span className="ml-1 text-slate-400">24h</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Cost Basis</CardTitle>
                  <DollarSign className="h-4 w-4 text-blue-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {showBalance ? `$${(portfolioData?.totalCost || 0).toLocaleString()}` : "••••••"}
                  </div>
                  <p className="text-xs text-slate-300">Amount invested</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total P&L</CardTitle>
                  <Activity className="h-4 w-4 text-purple-400" />
                </CardHeader>
                <CardContent>
                  <div
                    className={`text-2xl font-bold ${(portfolioData?.totalProfitLoss || 0) >= 0 ? "text-green-400" : "text-red-400"}`}
                  >
                    {showBalance ? (
                      <>
                        {(portfolioData?.totalProfitLoss || 0) >= 0 ? "+" : ""}$
                        {Math.abs(portfolioData?.totalProfitLoss || 0).toLocaleString()}
                      </>
                    ) : (
                      "••••••"
                    )}
                  </div>
                  <p className="text-xs text-slate-300">
                    {showBalance ? (
                      <>
                        {(portfolioData?.totalProfitLossPercent || 0) >= 0 ? "+" : ""}
                        {(portfolioData?.totalProfitLossPercent || 0).toFixed(2)}% total
                      </>
                    ) : (
                      "••••"
                    )}
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Assets</CardTitle>
                  <PieChart className="h-4 w-4 text-green-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{portfolioData?.assets.length || 0}</div>
                  <p className="text-xs text-slate-300">Different cryptocurrencies</p>
                </CardContent>
              </Card>

              <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Transactions</CardTitle>
                  <Activity className="h-4 w-4 text-yellow-400" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{portfolioData?.transactions.length || 0}</div>
                  <p className="text-xs text-slate-300">Total transactions</p>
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
                  onClick={() => setShowAddTransaction(true)}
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
                  onClick={() => setActiveTab("portfolio")}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <LineChart className="h-4 w-4 mr-2" />
                  View Portfolio
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                {!portfolioData || portfolioData.transactions.length === 0 ? (
                  <div className="text-center py-8">
                    <Activity className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-white mb-2">No Recent Activity</h3>
                    <p className="text-slate-300 mb-4">Start by adding your first transaction</p>
                    <Button
                      onClick={() => setShowAddTransaction(true)}
                      className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Transaction
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {portfolioData.transactions.slice(0, 5).map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`p-2 rounded-full ${
                              transaction.type === "buy" ? "bg-green-500/20" : "bg-red-500/20"
                            }`}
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
                            <p className="text-slate-300 text-sm">{new Date(transaction.date).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-medium">${transaction.total.toLocaleString()}</p>
                          <p className="text-slate-300 text-sm">
                            {transaction.quantity} {transaction.symbol}
                          </p>
                        </div>
                      </div>
                    ))}
                    {portfolioData.transactions.length > 5 && (
                      <div className="text-center pt-4">
                        <Button
                          onClick={() => setActiveTab("portfolio")}
                          variant="outline"
                          size="sm"
                          className="border-white/20 text-white hover:bg-white/10"
                        >
                          View All Transactions
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white">Portfolio Overview</h2>
                <p className="text-slate-300">
                  Track and manage your cryptocurrency holdings with real-time TradingView prices
                </p>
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
                {portfolioData && portfolioData.assets.length > 0 && (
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
                )}
              </div>
            </div>

            {!hasPortfolioData ? (
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardContent className="text-center py-12">
                  <PieChart className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">No Portfolio Data</h3>
                  <p className="text-slate-300 mb-6">Start building your portfolio by adding your first transaction</p>
                  <Button
                    onClick={() => setShowAddTransaction(true)}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add First Transaction
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <>
                {/* Portfolio Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="bg-white/10 backdrop-blur-md border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <DollarSign className="h-5 w-5 mr-2 text-green-400" />
                        Current Value
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-white">
                        {showBalance
                          ? `$${(portfolioData?.totalValue || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                          : "••••••"}
                      </div>
                      <div
                        className={`text-sm flex items-center mt-2 ${
                          (portfolioData?.dayChangePercent || 0) >= 0 ? "text-green-400" : "text-red-400"
                        }`}
                      >
                        {(portfolioData?.dayChangePercent || 0) >= 0 ? (
                          <TrendingUp className="h-4 w-4 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 mr-1" />
                        )}
                        {showBalance ? (
                          <>
                            ${Math.abs(portfolioData?.dayChange || 0).toFixed(2)} (
                            {Math.abs(portfolioData?.dayChangePercent || 0).toFixed(2)}%) 24h
                          </>
                        ) : (
                          "•••• (••••%) 24h"
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white/10 backdrop-blur-md border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Activity className="h-5 w-5 mr-2 text-purple-400" />
                        Total P&L
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div
                        className={`text-3xl font-bold ${(portfolioData?.totalProfitLoss || 0) >= 0 ? "text-green-400" : "text-red-400"}`}
                      >
                        {showBalance ? (
                          <>
                            {(portfolioData?.totalProfitLoss || 0) >= 0 ? "+" : ""}$
                            {Math.abs(portfolioData?.totalProfitLoss || 0).toLocaleString()}
                          </>
                        ) : (
                          "••••••"
                        )}
                      </div>
                      <p className="text-slate-300 text-sm mt-2">
                        {showBalance ? (
                          <>
                            {(portfolioData?.totalProfitLossPercent || 0) >= 0 ? "+" : ""}
                            {(portfolioData?.totalProfitLossPercent || 0).toFixed(2)}% total return
                          </>
                        ) : (
                          "••••% total return"
                        )}
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-white/10 backdrop-blur-md border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <PieChart className="h-5 w-5 mr-2 text-blue-400" />
                        Best Performer
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {portfolioData && portfolioData.assets.length > 0 ? (
                        <>
                          <div className="text-2xl font-bold text-white">
                            {
                              portfolioData.assets.reduce((best, current) =>
                                current.change24h > best.change24h ? current : best,
                              ).symbol
                            }
                          </div>
                          <div className="text-green-400 text-sm mt-2 flex items-center">
                            <TrendingUp className="h-4 w-4 mr-1" />+
                            {portfolioData.assets
                              .reduce((best, current) => (current.change24h > best.change24h ? current : best))
                              .change24h.toFixed(2)}
                            % (24h)
                          </div>
                        </>
                      ) : (
                        <div className="text-slate-400">No assets yet</div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Show transactions if we have them but no assets yet */}
                {portfolioData && portfolioData.transactions.length > 0 && portfolioData.assets.length === 0 && (
                  <Card className="bg-white/10 backdrop-blur-md border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white">Your Transactions</CardTitle>
                      <p className="text-slate-300 text-sm">
                        Portfolio calculation in progress. Assets will appear once prices are fetched.
                      </p>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow className="border-white/20">
                              <TableHead className="text-slate-300">Date</TableHead>
                              <TableHead className="text-slate-300">Type</TableHead>
                              <TableHead className="text-slate-300">Symbol</TableHead>
                              <TableHead className="text-slate-300">Quantity</TableHead>
                              <TableHead className="text-slate-300">Price</TableHead>
                              <TableHead className="text-slate-300">Total</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {portfolioData.transactions.map((transaction) => (
                              <TableRow key={transaction.id} className="border-white/10">
                                <TableCell className="text-white">
                                  {new Date(transaction.date).toLocaleDateString()}
                                </TableCell>
                                <TableCell>
                                  <Badge
                                    className={
                                      transaction.type === "buy"
                                        ? "bg-green-500/20 text-green-400"
                                        : "bg-red-500/20 text-red-400"
                                    }
                                  >
                                    {transaction.type.toUpperCase()}
                                  </Badge>
                                </TableCell>
                                <TableCell className="text-white font-medium">{transaction.symbol}</TableCell>
                                <TableCell className="text-white">{transaction.quantity}</TableCell>
                                <TableCell className="text-white">${transaction.price.toLocaleString()}</TableCell>
                                <TableCell className="text-white font-medium">
                                  ${transaction.total.toLocaleString()}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Assets Table - only show if we have assets */}
                {portfolioData && portfolioData.assets.length > 0 && (
                  <Card className="bg-white/10 backdrop-blur-md border-white/20">
                    <CardHeader>
                      <CardTitle className="text-white">Your Assets (Real-Time Prices)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow className="border-white/20">
                              <TableHead className="text-slate-300">Asset</TableHead>
                              <TableHead className="text-slate-300">Holdings</TableHead>
                              <TableHead className="text-slate-300">Avg Buy Price</TableHead>
                              <TableHead className="text-slate-300">Current Price</TableHead>
                              <TableHead className="text-slate-300">Value</TableHead>
                              <TableHead className="text-slate-300">P&L</TableHead>
                              <TableHead className="text-slate-300">24h Change</TableHead>
                              <TableHead className="text-slate-300">Allocation</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {portfolioData.assets.map((asset) => (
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
                                  {showBalance ? asset.holdings.toFixed(6) : "••••••"}
                                </TableCell>
                                <TableCell className="text-white">
                                  $
                                  {asset.avgBuyPrice.toLocaleString(undefined, {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                  })}
                                </TableCell>
                                <TableCell className="text-white font-medium">
                                  $
                                  {asset.currentPrice.toLocaleString(undefined, {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                  })}
                                </TableCell>
                                <TableCell className="text-white font-medium">
                                  {showBalance
                                    ? `$${asset.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                                    : "••••••"}
                                </TableCell>
                                <TableCell>
                                  <div
                                    className={`flex items-center ${
                                      asset.profitLoss >= 0 ? "text-green-400" : "text-red-400"
                                    }`}
                                  >
                                    {asset.profitLoss >= 0 ? (
                                      <TrendingUp className="h-4 w-4 mr-1" />
                                    ) : (
                                      <TrendingDown className="h-4 w-4 mr-1" />
                                    )}
                                    <div>
                                      <div className="font-medium">
                                        {showBalance ? (
                                          <>
                                            {asset.profitLoss >= 0 ? "+" : ""}${Math.abs(asset.profitLoss).toFixed(2)}
                                          </>
                                        ) : (
                                          "••••"
                                        )}
                                      </div>
                                      <div className="text-xs">
                                        {showBalance ? (
                                          <>
                                            {asset.profitLossPercent >= 0 ? "+" : ""}
                                            {asset.profitLossPercent.toFixed(2)}%
                                          </>
                                        ) : (
                                          "••••%"
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div
                                    className={`flex items-center ${
                                      asset.change24h >= 0 ? "text-green-400" : "text-red-400"
                                    }`}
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
                                    <span className="text-sm">{asset.allocation.toFixed(1)}%</span>
                                  </div>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </>
            )}
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support" className="space-y-6">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-white">Support Center</h2>
              <p className="text-slate-300 max-w-2xl mx-auto">
                Get help with your account, trading, and technical issues. Our support team is here to assist you.
              </p>
            </div>

            <Tabs value={supportActiveTab} onValueChange={setSupportActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 bg-white/10 backdrop-blur-md border border-white/20">
                <TabsTrigger value="tickets" className="data-[state=active]:bg-white/20 text-white">
                  My Tickets
                </TabsTrigger>
                <TabsTrigger value="new" className="data-[state=active]:bg-white/20 text-white">
                  Submit Ticket
                </TabsTrigger>
                <TabsTrigger value="help" className="data-[state=active]:bg-white/20 text-white">
                  Help Center
                </TabsTrigger>
              </TabsList>

              {/* My Tickets Tab */}
              <TabsContent value="tickets" className="space-y-6" id="support-tickets-section">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-semibold text-white">My Support Tickets</h3>
                  <Button
                    onClick={fetchTickets}
                    variant="outline"
                    size="sm"
                    className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Refresh
                  </Button>
                </div>

                <Card className="bg-white/10 backdrop-blur-md border-white/20">
                  <CardContent className="p-6">
                    {tickets.length === 0 ? (
                      <div className="text-center py-8 text-slate-300">
                        <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>No support tickets found</p>
                        <p className="text-sm">Submit a new ticket to get help from our support team</p>
                      </div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow className="border-white/20">
                            <TableHead className="text-slate-300">Ticket #</TableHead>
                            <TableHead className="text-slate-300">Subject</TableHead>
                            <TableHead className="text-slate-300">Category</TableHead>
                            <TableHead className="text-slate-300">Priority</TableHead>
                            <TableHead className="text-slate-300">Status</TableHead>
                            <TableHead className="text-slate-300">Created</TableHead>
                            <TableHead className="text-slate-300">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {tickets.map((ticket) => (
                            <TableRow key={ticket.id} className="border-white/10">
                              <TableCell className="font-mono text-sm text-white">{ticket.ticket_number}</TableCell>
                              <TableCell className="max-w-xs truncate text-white">{ticket.subject}</TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  {getCategoryIcon(ticket.category)}
                                  <Badge variant="outline" className="text-white border-white/20">
                                    {ticket.category}
                                  </Badge>
                                </div>
                              </TableCell>
                              <TableCell>{getPriorityBadge(ticket.priority)}</TableCell>
                              <TableCell>{getStatusBadge(ticket.status)}</TableCell>
                              <TableCell className="text-white">
                                {new Date(ticket.created_at).toLocaleDateString()}
                              </TableCell>
                              <TableCell>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => fetchTicketDetails(ticket.id)}
                                  className="border-white/20 text-white hover:bg-white/10"
                                >
                                  View
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Submit Ticket Tab */}
              <TabsContent value="new" className="space-y-6">
                <h3 className="text-xl font-semibold text-white">Submit New Ticket</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                  {categories.map((category) => (
                    <Card
                      key={category.id}
                      className={`cursor-pointer transition-colors hover:bg-white/10 bg-white/5 border-white/20 ${
                        newTicket.category === category.id ? "ring-2 ring-blue-500" : ""
                      }`}
                      onClick={() => setNewTicket({ ...newTicket, category: category.id })}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3 mb-2">
                          {getCategoryIcon(category.id)}
                          <h4 className="font-semibold text-white">{category.name}</h4>
                        </div>
                        <p className="text-sm text-slate-300">{category.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card className="bg-white/10 backdrop-blur-md border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white">Ticket Details</CardTitle>
                    <CardDescription className="text-slate-300">
                      Provide details about your issue to help us assist you better
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={submitTicket} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name" className="text-white">
                            Name
                          </Label>
                          <Input
                            id="name"
                            value={newTicket.name}
                            onChange={(e) => setNewTicket({ ...newTicket, name: e.target.value })}
                            required
                            className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email" className="text-white">
                            Email
                          </Label>
                          <Input
                            id="email"
                            type="email"
                            value={newTicket.email}
                            onChange={(e) => setNewTicket({ ...newTicket, email: e.target.value })}
                            required
                            className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="subject" className="text-white">
                          Subject *
                        </Label>
                        <Input
                          id="subject"
                          value={newTicket.subject}
                          onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                          placeholder="Brief description of your issue"
                          required
                          className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                        />
                      </div>

                      <div>
                        <Label htmlFor="priority" className="text-white">
                          Priority
                        </Label>
                        <Select
                          value={newTicket.priority}
                          onValueChange={(value) => setNewTicket({ ...newTicket, priority: value })}
                        >
                          <SelectTrigger className="bg-white/10 border-white/20 text-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Low</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="urgent">Urgent</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="message" className="text-white">
                          Message *
                        </Label>
                        <Textarea
                          id="message"
                          value={newTicket.message}
                          onChange={(e) => setNewTicket({ ...newTicket, message: e.target.value })}
                          placeholder="Describe your issue in detail..."
                          rows={6}
                          required
                          className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={submitting || !newTicket.category}
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                      >
                        {submitting ? (
                          <>
                            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4 mr-2" />
                            Submit Ticket
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Help Center Tab */}
              <TabsContent value="help" className="space-y-6">
                <h3 className="text-xl font-semibold text-white">Frequently Asked Questions</h3>

                <div className="space-y-4">
                  {faqData.map((faq, index) => (
                    <Card key={index} className="bg-white/10 backdrop-blur-md border-white/20">
                      <CardContent className="p-0">
                        <button
                          className="w-full p-4 text-left flex justify-between items-center hover:bg-white/5"
                          onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                        >
                          <span className="font-medium text-white">{faq.question}</span>
                          <span className="text-slate-400">{expandedFAQ === index ? "−" : "+"}</span>
                        </button>
                        {expandedFAQ === index && (
                          <div className="px-4 pb-4 text-slate-300 border-t border-white/10 pt-4">{faq.answer}</div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card className="bg-white/10 backdrop-blur-md border-white/20">
                  <CardHeader>
                    <CardTitle className="text-white">Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3 text-white">
                      <Mail className="h-5 w-5 text-blue-400" />
                      <span>support@vpinvestments.com</span>
                    </div>
                    <div className="flex items-center gap-3 text-white">
                      <Phone className="h-5 w-5 text-green-400" />
                      <span>+1 (555) 123-4567</span>
                    </div>
                    <div className="flex items-center gap-3 text-white">
                      <Clock className="h-5 w-5 text-purple-400" />
                      <span>Monday - Friday, 9:00 AM - 6:00 PM EST</span>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </TabsContent>

          {/* KYC Tab */}
          <TabsContent value="kyc" className="space-y-6">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-white">KYC Verification</h2>
              <p className="text-slate-300 max-w-2xl mx-auto">
                Complete your Know Your Customer (KYC) verification to unlock all platform features and increase your
                trading limits.
              </p>
            </div>

            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Shield className="h-5 w-5 mr-2 text-blue-400" />
                  Verification Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">Current Status</p>
                    <p className="text-slate-300 text-sm">Your KYC verification status</p>
                  </div>
                  <div className="text-right">
                    {safeUser.kycStatus === "approved" && (
                      <Badge className="bg-green-500/20 text-green-400">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approved
                      </Badge>
                    )}
                    {safeUser.kycStatus === "pending" && (
                      <Badge className="bg-yellow-500/20 text-yellow-400">
                        <Clock className="h-4 w-4 mr-1" />
                        Pending Review
                      </Badge>
                    )}
                    {safeUser.kycStatus === "rejected" && (
                      <Badge className="bg-red-500/20 text-red-400">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        Rejected
                      </Badge>
                    )}
                    {safeUser.kycStatus === "not_started" && (
                      <Badge variant="outline" className="text-white border-white/20">
                        Not Started
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {safeUser.kycStatus !== "approved" && <KYCForm user={safeUser} />}

            {safeUser.kycStatus === "approved" && (
              <Card className="bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-md border-green-500/30">
                <CardContent className="text-center py-8">
                  <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">KYC Verification Complete!</h3>
                  <p className="text-slate-300">
                    Your account has been successfully verified. You now have access to all platform features.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Other tabs remain the same... */}
          <TabsContent value="wallets" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="text-center py-12">
                <Shield className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Wallet Management</h3>
                <p className="text-slate-300 mb-6">Create and manage your cryptocurrency wallets</p>
                <Button
                  onClick={() => router.push("/dashboard/portfolio")}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  Go to Portfolio
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trading" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="text-center py-12">
                <BarChart3 className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Trading Platform</h3>
                <p className="text-slate-300 mb-6">Access advanced trading tools and connect your exchange APIs</p>
                <Button
                  onClick={() => router.push("/dashboard/trading-apis")}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  Go to Trading
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="referrals" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="text-center py-12">
                <Users className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Referral Program</h3>
                <p className="text-slate-300 mb-6">Earn rewards by referring friends to VP Investments</p>
                <Button
                  onClick={() => router.push("/community/referrals")}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  View Referrals
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="text-center py-12">
                <LineChart className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Market Analysis</h3>
                <p className="text-slate-300 mb-6">Access AI-powered market analysis and technical indicators</p>
                <div className="flex gap-4 justify-center">
                  <Button
                    onClick={() => router.push("/dashboard/ai-market-analysis")}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  >
                    AI Analysis
                  </Button>
                  <Button
                    onClick={() => router.push("/dashboard/technical-analysis")}
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    Technical Analysis
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {safeUser.isAdmin && (
            <TabsContent value="admin" className="space-y-6">
              <Card className="bg-white/10 backdrop-blur-md border-white/20">
                <CardContent className="text-center py-12">
                  <Settings className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Admin Dashboard</h3>
                  <p className="text-slate-300 mb-6">Access administrative tools and platform management</p>
                  <Button
                    onClick={() => router.push("/admin")}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  >
                    Go to Admin
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>

        {/* Add Transaction Modal */}
        {showAddTransaction && (
          <AddTransactionModal
            isOpen={showAddTransaction}
            onClose={() => setShowAddTransaction(false)}
            onSubmit={handleAddTransaction}
          />
        )}

        {/* Ticket Details Dialog */}
        <Dialog open={showTicketDialog} onOpenChange={setShowTicketDialog}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-slate-900 border-white/20">
            <DialogHeader>
              <DialogTitle className="text-white">
                Ticket #{selectedTicket?.ticket_number} - {selectedTicket?.subject}
              </DialogTitle>
              <DialogDescription className="text-slate-300">
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-2">
                    {selectedTicket && getCategoryIcon(selectedTicket.category)}
                    <span>{selectedTicket?.category}</span>
                  </div>
                  {selectedTicket && getPriorityBadge(selectedTicket.priority)}
                  {selectedTicket && getStatusBadge(selectedTicket.status)}
                  <span>Created: {selectedTicket && new Date(selectedTicket.created_at).toLocaleDateString()}</span>
                </div>
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              {/* Original Message */}
              <Card className="bg-white/5 border-white/10">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {safeUser.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium text-white">{safeUser.name}</span>
                        <span className="text-xs text-slate-400">
                          {selectedTicket && new Date(selectedTicket.created_at).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-slate-300 whitespace-pre-wrap">{selectedTicket?.message}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Messages */}
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {ticketMessages.map((message) => (
                  <Card key={message.id} className="bg-white/5 border-white/10">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                            message.is_internal ? "bg-purple-500" : "bg-blue-500"
                          }`}
                        >
                          {message.is_internal
                            ? (message.admin_name || "A").charAt(0)
                            : (message.user_name || safeUser.name).charAt(0)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium text-white">
                              {message.is_internal
                                ? message.admin_name || "Support"
                                : message.user_name || safeUser.name}
                            </span>
                            {message.is_internal && (
                              <Badge variant="outline" className="text-purple-400 border-purple-400/50">
                                Support
                              </Badge>
                            )}
                            <span className="text-xs text-slate-400">
                              {new Date(message.created_at).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-slate-300 whitespace-pre-wrap">{message.message}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Reply Form */}
              {selectedTicket?.status !== "closed" && (
                <Card className="bg-white/5 border-white/10">
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <Label htmlFor="reply" className="text-white">
                        Add Reply
                      </Label>
                      <Textarea
                        id="reply"
                        value={replyMessage}
                        onChange={(e) => setReplyMessage(e.target.value)}
                        placeholder="Type your reply..."
                        rows={3}
                        className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                      />
                      <Button
                        onClick={submitReply}
                        disabled={!replyMessage.trim()}
                        className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Send Reply
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
