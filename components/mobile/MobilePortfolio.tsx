"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Plus, PieChart, ArrowUpRight, ArrowDownRight, Activity } from "lucide-react"

export function MobilePortfolio() {
  const { user } = useAuth()
  const [portfolioData, setPortfolioData] = useState({
    totalValue: 0,
    totalChange: 0,
    totalChangePercent: 0,
    assets: [],
    transactions: [],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPortfolioData = async () => {
      if (!user) return

      try {
        const response = await fetch("/api/portfolio")
        if (response.ok) {
          const data = await response.json()
          setPortfolioData(data)
        }
      } catch (error) {
        console.error("Error fetching portfolio:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchPortfolioData()
  }, [user])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount)
  }

  const formatPercentage = (value: number) => {
    const isPositive = value >= 0
    return (
      <span className={`flex items-center ${isPositive ? "text-green-600" : "text-red-600"}`}>
        {isPositive ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
        {Math.abs(value).toFixed(2)}%
      </span>
    )
  }

  if (!user) {
    return (
      <div className="lg:hidden min-h-screen bg-gray-50 pb-20 px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Portfolio Access Required</h1>
          <p className="text-gray-600 mb-6">Sign in to view your portfolio</p>
          <Button asChild className="w-full">
            <a href="/login">Sign In</a>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="lg:hidden min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white border-b px-4 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">My Portfolio</h1>
            <p className="text-sm text-gray-500">Real-time tracking</p>
          </div>
          <Button size="sm" className="bg-gradient-to-r from-blue-600 to-green-500">
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </div>
      </div>

      {/* Portfolio Summary */}
      <div className="px-4 py-6 bg-gradient-to-r from-blue-600 to-green-500 text-white">
        {loading ? (
          <div className="animate-pulse">
            <div className="h-8 bg-white/20 rounded mb-2"></div>
            <div className="h-4 bg-white/20 rounded w-1/2 mb-4"></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-4 bg-white/20 rounded"></div>
              <div className="h-4 bg-white/20 rounded"></div>
            </div>
          </div>
        ) : (
          <>
            <div className="text-center mb-6">
              <p className="text-blue-100 text-sm mb-1">Total Portfolio Value</p>
              <p className="text-3xl font-bold mb-2">{formatCurrency(portfolioData.totalValue)}</p>
              <div className="flex items-center justify-center">
                {formatPercentage(portfolioData.totalChangePercent)}
                <span className="text-blue-100 text-sm ml-2">
                  {portfolioData.totalChange >= 0 ? "+" : ""}
                  {formatCurrency(portfolioData.totalChange)}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-blue-100 text-xs">Assets</p>
                <p className="text-lg font-bold">{portfolioData.assets.length}</p>
              </div>
              <div>
                <p className="text-blue-100 text-xs">24h Change</p>
                <p className="text-lg font-bold">+2.5%</p>
              </div>
              <div>
                <p className="text-blue-100 text-xs">Profit/Loss</p>
                <p className="text-lg font-bold text-green-300">+$1,250</p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Tabs */}
      <div className="px-4 py-6">
        <Tabs defaultValue="assets" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="assets">Assets</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="transactions">History</TabsTrigger>
          </TabsList>

          <TabsContent value="assets" className="space-y-4 mt-6">
            {loading ? (
              <div className="space-y-3">
                {[...Array(5)].map((_, i) => (
                  <Card key={i} className="p-4 animate-pulse">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                      </div>
                      <div className="text-right">
                        <div className="h-4 bg-gray-200 rounded mb-2 w-16"></div>
                        <div className="h-3 bg-gray-200 rounded w-12"></div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : portfolioData.assets.length === 0 ? (
              <Card className="p-8 text-center">
                <PieChart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Assets Yet</h3>
                <p className="text-gray-500 mb-4">Start building your portfolio by adding your first asset</p>
                <Button className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Add First Asset
                </Button>
              </Card>
            ) : (
              <div className="space-y-3">
                {portfolioData.assets.map((asset: any, index: number) => (
                  <Card key={index} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <img
                          src={`/placeholder.svg?height=40&width=40&query=${asset.symbol}`}
                          alt={asset.name}
                          className="w-10 h-10 rounded-full"
                        />
                        <div>
                          <p className="font-medium text-gray-900">{asset.name}</p>
                          <p className="text-sm text-gray-500">
                            {asset.quantity} {asset.symbol}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">{formatCurrency(asset.value)}</p>
                        <div className="text-sm">{formatPercentage(asset.changePercent)}</div>
                      </div>
                    </div>
                    <div className="mt-3">
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>Allocation</span>
                        <span>{((asset.value / portfolioData.totalValue) * 100).toFixed(1)}%</span>
                      </div>
                      <Progress value={(asset.value / portfolioData.totalValue) * 100} className="h-1" />
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="performance" className="space-y-4 mt-6">
            <Card className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium">Performance Metrics</h3>
                <Badge variant="secondary">Live</Badge>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Return</span>
                  <span className="font-bold text-green-600">+28.5%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Best Performer</span>
                  <span className="font-bold">BTC (+45.2%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Worst Performer</span>
                  <span className="font-bold text-red-600">ADA (-12.1%)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Sharpe Ratio</span>
                  <span className="font-bold">1.85</span>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <h3 className="font-medium mb-4">Asset Allocation</h3>
              <div className="space-y-3">
                {[
                  { name: "Bitcoin", symbol: "BTC", percentage: 45, color: "bg-orange-500" },
                  { name: "Ethereum", symbol: "ETH", percentage: 30, color: "bg-blue-500" },
                  { name: "Cardano", symbol: "ADA", percentage: 15, color: "bg-purple-500" },
                  { name: "Others", symbol: "", percentage: 10, color: "bg-gray-400" },
                ].map((asset, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${asset.color}`}></div>
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">{asset.name}</span>
                        <span className="text-sm text-gray-500">{asset.percentage}%</span>
                      </div>
                      <Progress value={asset.percentage} className="h-1 mt-1" />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-4 mt-6">
            {portfolioData.transactions.length === 0 ? (
              <Card className="p-8 text-center">
                <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Transactions</h3>
                <p className="text-gray-500">Your transaction history will appear here</p>
              </Card>
            ) : (
              <div className="space-y-3">
                {portfolioData.transactions.map((transaction: any, index: number) => (
                  <Card key={index} className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${transaction.type === "buy" ? "bg-green-100" : "bg-red-100"}`}>
                          {transaction.type === "buy" ? (
                            <TrendingUp className="h-4 w-4 text-green-600" />
                          ) : (
                            <TrendingDown className="h-4 w-4 text-red-600" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {transaction.type === "buy" ? "Bought" : "Sold"} {transaction.symbol}
                          </p>
                          <p className="text-sm text-gray-500">{transaction.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">{formatCurrency(transaction.amount)}</p>
                        <p className="text-sm text-gray-500">
                          {transaction.quantity} {transaction.symbol}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
