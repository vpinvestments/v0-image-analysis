"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Plus, Download, DollarSign, Target, Award } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import AddTransactionModal from "@/components/portfolio/AddTransactionModal"
import TransactionsTab from "@/components/portfolio/TransactionsTab"
import AssetsTable from "@/components/portfolio/AssetsTable"
import PortfolioCharts from "@/components/portfolio/PortfolioCharts"

interface Transaction {
  id: string
  symbol: string
  type: "buy" | "sell"
  quantity: number
  price: number
  date: string
  total: number
}

interface Asset {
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
  assets: Asset[]
  transactions: Transaction[]
}

export default function PortfolioClient() {
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null)
  const [loading, setLoading] = useState(true)
  const [showAddTransaction, setShowAddTransaction] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      router.push("/login")
      return
    }
  }, [user, router])

  // Load portfolio data
  useEffect(() => {
    if (!user?.id) return

    const loadPortfolioData = async () => {
      try {
        setLoading(true)
        console.log("Loading portfolio for user:", user.id)

        const response = await fetch(`/api/portfolio?userId=${user.id}`)
        const data = await response.json()

        if (response.ok) {
          console.log("Portfolio loaded successfully:", data)
          setPortfolioData(data)
        } else {
          console.error("Portfolio API error:", data)
          // Initialize empty portfolio on error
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
          toast({
            title: "Portfolio Loading Error",
            description: data.error || "Failed to load portfolio data",
            variant: "destructive",
          })
        }
      } catch (error) {
        console.error("Error loading portfolio:", error)
        // Initialize empty portfolio on error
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
        toast({
          title: "Connection Error",
          description: "Failed to connect to portfolio service",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    loadPortfolioData()
  }, [user?.id, toast])

  const handleTransactionAdded = () => {
    setShowAddTransaction(false)
    // Reload portfolio data
    if (user?.id) {
      const loadData = async () => {
        const response = await fetch(`/api/portfolio?userId=${user.id}`)
        if (response.ok) {
          const data = await response.json()
          setPortfolioData(data)
        }
      }
      loadData()
    }
    toast({
      title: "Success",
      description: "Transaction added successfully",
    })
  }

  const handleExport = () => {
    if (!portfolioData) return

    const csvContent = [
      ["Symbol", "Holdings", "Avg Buy Price", "Current Price", "Value", "Profit/Loss", "Profit/Loss %"],
      ...portfolioData.assets.map((asset) => [
        asset.symbol,
        asset.holdings.toString(),
        asset.avgBuyPrice.toFixed(2),
        asset.currentPrice.toFixed(2),
        asset.value.toFixed(2),
        asset.profitLoss.toFixed(2),
        asset.profitLossPercent.toFixed(2) + "%",
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `portfolio-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (!user) {
    return null
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your portfolio...</p>
        </div>
      </div>
    )
  }

  const bestPerformer = portfolioData?.assets.reduce(
    (best, asset) => (asset.profitLossPercent > (best?.profitLossPercent || Number.NEGATIVE_INFINITY) ? asset : best),
    null as Asset | null,
  )

  const worstPerformer = portfolioData?.assets.reduce(
    (worst, asset) =>
      asset.profitLossPercent < (worst?.profitLossPercent || Number.POSITIVE_INFINITY) ? asset : worst,
    null as Asset | null,
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Portfolio</h1>
            <div className="flex items-center space-x-4">
              <div className="text-4xl font-bold text-gray-900">
                $
                {portfolioData?.totalValue.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }) || "0.00"}
              </div>
              <div
                className={`flex items-center space-x-1 ${
                  (portfolioData?.dayChange || 0) >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {(portfolioData?.dayChange || 0) >= 0 ? (
                  <TrendingUp className="h-5 w-5" />
                ) : (
                  <TrendingDown className="h-5 w-5" />
                )}
                <span className="font-semibold">
                  $
                  {Math.abs(portfolioData?.dayChange || 0).toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
                <span className="font-semibold">
                  ({(portfolioData?.dayChangePercent || 0) >= 0 ? "+" : ""}
                  {portfolioData?.dayChangePercent.toFixed(2) || "0.00"}%)
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" onClick={handleExport}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button onClick={() => setShowAddTransaction(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Transaction
            </Button>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <DollarSign className="h-4 w-4 mr-2" />
                All Time Profit
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div
                className={`text-2xl font-bold ${
                  (portfolioData?.totalProfitLoss || 0) >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {(portfolioData?.totalProfitLoss || 0) >= 0 ? "+" : ""}$
                {portfolioData?.totalProfitLoss.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }) || "0.00"}
              </div>
              <p
                className={`text-sm ${
                  (portfolioData?.totalProfitLossPercent || 0) >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {(portfolioData?.totalProfitLossPercent || 0) >= 0 ? "+" : ""}
                {portfolioData?.totalProfitLossPercent.toFixed(2) || "0.00"}%
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Target className="h-4 w-4 mr-2" />
                Cost Basis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                $
                {portfolioData?.totalCost.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }) || "0.00"}
              </div>
              <p className="text-sm text-gray-600">Total invested</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <Award className="h-4 w-4 mr-2" />
                Best Performer
              </CardTitle>
            </CardHeader>
            <CardContent>
              {bestPerformer ? (
                <>
                  <div className="text-lg font-bold text-gray-900">{bestPerformer.symbol}</div>
                  <p className="text-sm text-green-600">
                    +${bestPerformer.profitLoss.toFixed(2)} (+{bestPerformer.profitLossPercent.toFixed(2)}%)
                  </p>
                </>
              ) : (
                <div className="text-lg text-gray-500">No assets</div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
                <TrendingDown className="h-4 w-4 mr-2" />
                Worst Performer
              </CardTitle>
            </CardHeader>
            <CardContent>
              {worstPerformer ? (
                <>
                  <div className="text-lg font-bold text-gray-900">{worstPerformer.symbol}</div>
                  <p className={`text-sm ${worstPerformer.profitLoss >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {worstPerformer.profitLoss >= 0 ? "+" : ""}${worstPerformer.profitLoss.toFixed(2)} (
                    {worstPerformer.profitLossPercent >= 0 ? "+" : ""}
                    {worstPerformer.profitLossPercent.toFixed(2)}%)
                  </p>
                </>
              ) : (
                <div className="text-lg text-gray-500">No assets</div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Charts */}
            <PortfolioCharts portfolioData={portfolioData} />

            {/* Assets Table */}
            <AssetsTable assets={portfolioData?.assets || []} />
          </TabsContent>

          <TabsContent value="transactions">
            <TransactionsTab
              transactions={portfolioData?.transactions || []}
              onTransactionAdded={handleTransactionAdded}
            />
          </TabsContent>
        </Tabs>

        {/* Add Transaction Modal */}
        <AddTransactionModal
          isOpen={showAddTransaction}
          onClose={() => setShowAddTransaction(false)}
          onTransactionAdded={handleTransactionAdded}
          userId={user.id}
        />
      </div>
    </div>
  )
}
