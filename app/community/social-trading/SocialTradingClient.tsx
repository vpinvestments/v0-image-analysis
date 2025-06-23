"use client"

import { useState, useEffect } from "react"
import { FluidContainer } from "@/components/fluid-container"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Users, Copy, Star, Eye, BarChart3, Shield, Award, Filter, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

interface Trader {
  id: string
  name: string
  avatar: string
  badge: string
  verified: boolean
  followers: number
  copiers: number
  totalReturn: number
  monthlyReturn: number
  winRate: number
  maxDrawdown: number
  sharpeRatio: number
  totalTrades: number
  avgHoldTime: string
  riskScore: number
  portfolio: {
    asset: string
    percentage: number
    color: string
  }[]
  recentTrades: {
    asset: string
    type: "buy" | "sell"
    return: number
    date: string
  }[]
  description: string
  strategy: string
  experience: string
}

export default function SocialTradingClient() {
  const [traders, setTraders] = useState<Trader[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("totalReturn")

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setTraders([
        {
          id: "1",
          name: "Alex Chen",
          avatar: "/placeholder.svg?height=60&width=60",
          badge: "Elite Trader",
          verified: true,
          followers: 2847,
          copiers: 456,
          totalReturn: 127.5,
          monthlyReturn: 12.3,
          winRate: 78.5,
          maxDrawdown: -8.2,
          sharpeRatio: 2.1,
          totalTrades: 234,
          avgHoldTime: "3.2 days",
          riskScore: 6,
          portfolio: [
            { asset: "BTC", percentage: 35, color: "#F7931A" },
            { asset: "ETH", percentage: 25, color: "#627EEA" },
            { asset: "SOL", percentage: 20, color: "#9945FF" },
            { asset: "Others", percentage: 20, color: "#6B7280" },
          ],
          recentTrades: [
            { asset: "BTC", type: "buy", return: 8.5, date: "2 hours ago" },
            { asset: "ETH", type: "sell", return: 12.3, date: "1 day ago" },
            { asset: "SOL", type: "buy", return: -2.1, date: "2 days ago" },
          ],
          description: "Experienced crypto trader specializing in swing trading and technical analysis.",
          strategy: "Technical Analysis + Momentum",
          experience: "5+ years",
        },
        {
          id: "2",
          name: "Sarah Johnson",
          avatar: "/placeholder.svg?height=60&width=60",
          badge: "Pro Trader",
          verified: true,
          followers: 1923,
          copiers: 312,
          totalReturn: 89.7,
          monthlyReturn: 8.9,
          winRate: 72.1,
          maxDrawdown: -12.5,
          sharpeRatio: 1.8,
          totalTrades: 189,
          avgHoldTime: "5.7 days",
          riskScore: 7,
          portfolio: [
            { asset: "ETH", percentage: 40, color: "#627EEA" },
            { asset: "BTC", percentage: 30, color: "#F7931A" },
            { asset: "AVAX", percentage: 15, color: "#E84142" },
            { asset: "Others", percentage: 15, color: "#6B7280" },
          ],
          recentTrades: [
            { asset: "ETH", type: "buy", return: 15.2, date: "4 hours ago" },
            { asset: "AVAX", type: "sell", return: 7.8, date: "1 day ago" },
            { asset: "BTC", type: "buy", return: 3.4, date: "3 days ago" },
          ],
          description: "DeFi specialist with focus on yield farming and protocol analysis.",
          strategy: "DeFi + Fundamental Analysis",
          experience: "4+ years",
        },
        {
          id: "3",
          name: "Mike Rodriguez",
          avatar: "/placeholder.svg?height=60&width=60",
          badge: "Champion",
          verified: true,
          followers: 3456,
          copiers: 678,
          totalReturn: 156.3,
          monthlyReturn: 15.6,
          winRate: 81.2,
          maxDrawdown: -6.8,
          sharpeRatio: 2.4,
          totalTrades: 345,
          avgHoldTime: "2.1 days",
          riskScore: 8,
          portfolio: [
            { asset: "BTC", percentage: 50, color: "#F7931A" },
            { asset: "ETH", percentage: 30, color: "#627EEA" },
            { asset: "ADA", percentage: 10, color: "#0033AD" },
            { asset: "Others", percentage: 10, color: "#6B7280" },
          ],
          recentTrades: [
            { asset: "BTC", type: "sell", return: 18.7, date: "1 hour ago" },
            { asset: "ETH", type: "buy", return: 9.2, date: "6 hours ago" },
            { asset: "ADA", type: "sell", return: 22.1, date: "1 day ago" },
          ],
          description: "Scalping expert with high-frequency trading strategies.",
          strategy: "Scalping + Algorithmic",
          experience: "7+ years",
        },
        {
          id: "4",
          name: "Emma Wilson",
          avatar: "/placeholder.svg?height=60&width=60",
          badge: "Expert",
          verified: true,
          followers: 1567,
          copiers: 234,
          totalReturn: 67.8,
          monthlyReturn: 6.8,
          winRate: 69.4,
          maxDrawdown: -15.3,
          sharpeRatio: 1.5,
          totalTrades: 156,
          avgHoldTime: "8.3 days",
          riskScore: 5,
          portfolio: [
            { asset: "ETH", percentage: 35, color: "#627EEA" },
            { asset: "DOT", percentage: 25, color: "#E6007A" },
            { asset: "LINK", percentage: 20, color: "#375BD2" },
            { asset: "Others", percentage: 20, color: "#6B7280" },
          ],
          recentTrades: [
            { asset: "DOT", type: "buy", return: 11.5, date: "3 hours ago" },
            { asset: "LINK", type: "sell", return: 5.7, date: "2 days ago" },
            { asset: "ETH", type: "buy", return: -1.2, date: "4 days ago" },
          ],
          description: "Long-term investor focusing on fundamentally strong projects.",
          strategy: "Fundamental Analysis + HODLing",
          experience: "3+ years",
        },
      ])
      setLoading(false)
    }, 1000)
  }, [])

  const filteredTraders = traders.filter(
    (trader) =>
      trader.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trader.strategy.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const sortedTraders = [...filteredTraders].sort((a, b) => {
    switch (sortBy) {
      case "totalReturn":
        return b.totalReturn - a.totalReturn
      case "monthlyReturn":
        return b.monthlyReturn - a.monthlyReturn
      case "followers":
        return b.followers - a.followers
      case "winRate":
        return b.winRate - a.winRate
      default:
        return 0
    }
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <FluidContainer>
          <div className="py-8">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-96 mb-8"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FluidContainer>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <FluidContainer>
        <div className="py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Social Trading</h1>
            <p className="text-gray-600">
              Follow top traders, copy their strategies, and learn from the best performers
            </p>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search traders or strategies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="totalReturn">Total Return</option>
                <option value="monthlyReturn">Monthly Return</option>
                <option value="followers">Followers</option>
                <option value="winRate">Win Rate</option>
              </select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sortedTraders.map((trader) => (
                  <Card key={trader.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-4">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={trader.avatar || "/placeholder.svg"} alt={trader.name} />
                          <AvatarFallback>{trader.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold text-gray-900">{trader.name}</h3>
                            {trader.verified && <Shield className="h-4 w-4 text-blue-600" />}
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {trader.badge}
                          </Badge>
                        </div>
                        <Button size="sm" variant="outline">
                          <Star className="h-4 w-4 mr-1" />
                          Follow
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {/* Performance Metrics */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center">
                            <p className="text-2xl font-bold text-green-600">+{trader.totalReturn}%</p>
                            <p className="text-xs text-gray-500">Total Return</p>
                          </div>
                          <div className="text-center">
                            <p className="text-2xl font-bold text-blue-600">+{trader.monthlyReturn}%</p>
                            <p className="text-xs text-gray-500">Monthly Return</p>
                          </div>
                        </div>

                        {/* Stats */}
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Win Rate</span>
                            <span className="font-medium">{trader.winRate}%</span>
                          </div>
                          <Progress value={trader.winRate} className="h-2" />

                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Max Drawdown</span>
                            <span className="font-medium text-red-600">{trader.maxDrawdown}%</span>
                          </div>

                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Risk Score</span>
                            <div className="flex items-center space-x-1">
                              {[...Array(10)].map((_, i) => (
                                <div
                                  key={i}
                                  className={`w-2 h-2 rounded-full ${
                                    i < trader.riskScore ? "bg-yellow-400" : "bg-gray-200"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Portfolio */}
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-2">Portfolio</p>
                          <div className="flex space-x-1 mb-2">
                            {trader.portfolio.map((asset, index) => (
                              <div
                                key={index}
                                className="h-2 rounded-full"
                                style={{
                                  backgroundColor: asset.color,
                                  width: `${asset.percentage}%`,
                                }}
                              />
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {trader.portfolio.map((asset, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {asset.asset} {asset.percentage}%
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Recent Trades */}
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-2">Recent Trades</p>
                          <div className="space-y-1">
                            {trader.recentTrades.slice(0, 2).map((trade, index) => (
                              <div key={index} className="flex items-center justify-between text-xs">
                                <div className="flex items-center space-x-2">
                                  <Badge variant={trade.type === "buy" ? "default" : "secondary"} className="text-xs">
                                    {trade.type.toUpperCase()}
                                  </Badge>
                                  <span>{trade.asset}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <span
                                    className={`font-medium ${trade.return > 0 ? "text-green-600" : "text-red-600"}`}
                                  >
                                    {trade.return > 0 ? "+" : ""}
                                    {trade.return}%
                                  </span>
                                  <span className="text-gray-500">{trade.date}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex space-x-2 pt-2">
                          <Button className="flex-1" size="sm">
                            <Copy className="h-4 w-4 mr-1" />
                            Copy Trader
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-1" />
                            View Profile
                          </Button>
                        </div>

                        {/* Followers */}
                        <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t">
                          <div className="flex items-center space-x-1">
                            <Users className="h-3 w-3" />
                            <span>{trader.followers.toLocaleString()} followers</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Copy className="h-3 w-3" />
                            <span>{trader.copiers} copiers</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Top Performers */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2" />
                    Top Performers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {sortedTraders.slice(0, 5).map((trader, index) => (
                      <div key={trader.id} className="flex items-center space-x-3">
                        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold">
                          {index + 1}
                        </div>
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={trader.avatar || "/placeholder.svg"} alt={trader.name} />
                          <AvatarFallback>{trader.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{trader.name}</p>
                          <p className="text-xs text-green-600">+{trader.totalReturn}%</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Trading Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Platform Stats
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total Traders</span>
                      <span className="font-semibold">892</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Active Copiers</span>
                      <span className="font-semibold">1,680</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total AUM</span>
                      <span className="font-semibold">$12.4M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Avg Monthly Return</span>
                      <span className="font-semibold text-green-600">+8.7%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Risk Warning */}
              <Card className="border-yellow-200 bg-yellow-50">
                <CardHeader>
                  <CardTitle className="flex items-center text-yellow-800">
                    <Shield className="h-5 w-5 mr-2" />
                    Risk Warning
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-yellow-700">
                    Past performance does not guarantee future results. Copy trading involves risk of loss. Only invest
                    what you can afford to lose.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </FluidContainer>
    </div>
  )
}
