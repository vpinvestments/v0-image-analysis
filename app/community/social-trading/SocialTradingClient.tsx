"use client"

import { useState, useEffect } from "react"
import { FluidContainer } from "@/components/fluid-container"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Users, Copy, Star, Eye, BarChart3, Shield, Award, Search, AlertTriangle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

interface Trader {
  id: string
  name: string
  avatar: string
  badge: string
  verified: boolean
  platform: string
  followers: number
  copiers: number
  totalReturn: number
  monthlyReturn: number
  yearlyReturn: number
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
    status: string
  }[]
  description: string
  strategy: string
  experience: string
  minCopyAmount: number
  maxCopyAmount: number
  copyFee: number
  allowCopying: boolean
}

interface PlatformStats {
  totalTraders: number
  verifiedTraders: number
  totalFollowers: number
  totalCopiers: number
  avgReturn: number
  avgWinRate: number
  totalTrades: number
}

export default function SocialTradingClient() {
  const [traders, setTraders] = useState<Trader[]>([])
  const [stats, setStats] = useState<PlatformStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("total_return")
  const [platformFilter, setPlatformFilter] = useState("all")
  const [followedTraders, setFollowedTraders] = useState<Set<string>>(new Set())
  const [copiedTraders, setCopiedTraders] = useState<Set<string>>(new Set())

  useEffect(() => {
    fetchTraders()
    fetchStats()
  }, [sortBy, searchTerm, platformFilter])

  const fetchTraders = async () => {
    try {
      setLoading(true)
      setError(null)

      const params = new URLSearchParams({
        sortBy,
        limit: "20",
        offset: "0",
      })

      if (searchTerm.trim()) {
        params.append("search", searchTerm.trim())
      }

      if (platformFilter !== "all") {
        params.append("platform", platformFilter)
      }

      console.log("Fetching traders with URL:", `/api/social-trading/traders?${params}`)

      const response = await fetch(`/api/social-trading/traders?${params}`)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      console.log("API response:", data)

      if (data.success) {
        setTraders(data.traders || [])
        if (data.traders?.length === 0) {
          setError("No traders found matching your criteria")
        }
      } else {
        setError(data.error || "Failed to load traders")
        console.error("API error:", data)
      }
    } catch (error) {
      console.error("Error fetching traders:", error)
      setError("Failed to connect to the server. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/social-trading/stats")

      if (!response.ok) {
        console.warn("Failed to fetch stats")
        return
      }

      const data = await response.json()

      if (data.success) {
        setStats(data.stats)
      }
    } catch (error) {
      console.error("Error fetching stats:", error)
    }
  }

  const handleFollow = async (traderId: string) => {
    try {
      const isFollowing = followedTraders.has(traderId)
      const response = await fetch("/api/social-trading/follow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          traderId,
          userId: "current-user-id", // Replace with actual user ID from auth
          action: isFollowing ? "unfollow" : "follow",
        }),
      })

      const data = await response.json()
      if (data.success) {
        if (isFollowing) {
          setFollowedTraders((prev) => {
            const newSet = new Set(prev)
            newSet.delete(traderId)
            return newSet
          })
        } else {
          setFollowedTraders((prev) => new Set(prev).add(traderId))
        }

        // Update trader follower count in local state
        setTraders((prevTraders) =>
          prevTraders.map((trader) =>
            trader.id === traderId ? { ...trader, followers: trader.followers + (isFollowing ? -1 : 1) } : trader,
          ),
        )
      } else {
        console.error("Follow error:", data.error)
      }
    } catch (error) {
      console.error("Follow error:", error)
    }
  }

  const handleCopyTrader = async (traderId: string, copyAmount: number) => {
    try {
      const response = await fetch("/api/social-trading/copy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          traderId,
          copierId: "current-user-id", // Replace with actual user ID from auth
          copyAmount,
          action: "start",
        }),
      })

      const data = await response.json()
      if (data.success) {
        setCopiedTraders((prev) => new Set(prev).add(traderId))

        // Update trader copier count in local state
        setTraders((prevTraders) =>
          prevTraders.map((trader) => (trader.id === traderId ? { ...trader, copiers: trader.copiers + 1 } : trader)),
        )

        alert(data.message || `Successfully started copying trader with $${copyAmount.toLocaleString()}`)
      } else {
        alert(data.error || "Failed to start copy trading")
      }
    } catch (error) {
      console.error("Copy error:", error)
      alert("Failed to start copy trading")
    }
  }

  const getPlatformIcon = (platform: string) => {
    const icons = {
      binance: "🟡",
      tradingview: "📊",
      vp_investments: "💎",
    }
    return icons[platform as keyof typeof icons] || "📈"
  }

  const getPlatformColor = (platform: string) => {
    const colors = {
      binance: "bg-yellow-100 text-yellow-800",
      tradingview: "bg-blue-100 text-blue-800",
      vp_investments: "bg-purple-100 text-purple-800",
    }
    return colors[platform as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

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
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="total_return">Total Return</SelectItem>
                  <SelectItem value="monthly_return">Monthly Return</SelectItem>
                  <SelectItem value="yearly_return">Yearly Return</SelectItem>
                  <SelectItem value="followers">Followers</SelectItem>
                  <SelectItem value="win_rate">Win Rate</SelectItem>
                  <SelectItem value="sharpe_ratio">Sharpe Ratio</SelectItem>
                </SelectContent>
              </Select>
              <Select value={platformFilter} onValueChange={setPlatformFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Platform" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Platforms</SelectItem>
                  <SelectItem value="binance">Binance</SelectItem>
                  <SelectItem value="tradingview">TradingView</SelectItem>
                  <SelectItem value="vp_investments">VP Investments</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Error State */}
          {error && traders.length === 0 && (
            <div className="text-center py-12">
              <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Unable to Load Traders</h2>
              <p className="text-red-600 mb-4">{error}</p>
              <Button onClick={fetchTraders}>Try Again</Button>
            </div>
          )}

          {/* Main Content */}
          {!error || traders.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Traders Grid */}
              <div className="lg:col-span-3">
                {traders.length === 0 && !loading ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500">No traders found. Try adjusting your search or filters.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {traders.map((trader) => (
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
                              <div className="flex items-center space-x-2">
                                <Badge variant="secondary" className="text-xs">
                                  {trader.badge}
                                </Badge>
                                <Badge className={`text-xs ${getPlatformColor(trader.platform)}`}>
                                  {getPlatformIcon(trader.platform)} {trader.platform}
                                </Badge>
                              </div>
                            </div>
                            <Button
                              size="sm"
                              variant={followedTraders.has(trader.id) ? "default" : "outline"}
                              onClick={() => handleFollow(trader.id)}
                            >
                              <Star className="h-4 w-4 mr-1" />
                              {followedTraders.has(trader.id) ? "Following" : "Follow"}
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            {/* Performance Metrics */}
                            <div className="grid grid-cols-2 gap-4">
                              <div className="text-center">
                                <p
                                  className={`text-2xl font-bold ${
                                    trader.totalReturn >= 0 ? "text-green-600" : "text-red-600"
                                  }`}
                                >
                                  {trader.totalReturn >= 0 ? "+" : ""}
                                  {trader.totalReturn}%
                                </p>
                                <p className="text-xs text-gray-500">Total Return</p>
                              </div>
                              <div className="text-center">
                                <p
                                  className={`text-2xl font-bold ${
                                    trader.monthlyReturn >= 0 ? "text-blue-600" : "text-red-600"
                                  }`}
                                >
                                  {trader.monthlyReturn >= 0 ? "+" : ""}
                                  {trader.monthlyReturn}%
                                </p>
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
                            {trader.portfolio.length > 0 && (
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
                            )}

                            {/* Recent Trades */}
                            {trader.recentTrades.length > 0 && (
                              <div>
                                <p className="text-sm font-medium text-gray-700 mb-2">Recent Trades</p>
                                <div className="space-y-1">
                                  {trader.recentTrades.slice(0, 2).map((trade, index) => (
                                    <div key={index} className="flex items-center justify-between text-xs">
                                      <div className="flex items-center space-x-2">
                                        <Badge
                                          variant={trade.type === "buy" ? "default" : "secondary"}
                                          className="text-xs"
                                        >
                                          {trade.type.toUpperCase()}
                                        </Badge>
                                        <span>{trade.asset}</span>
                                      </div>
                                      <div className="flex items-center space-x-2">
                                        <span
                                          className={`font-medium ${
                                            trade.return > 0 ? "text-green-600" : "text-red-600"
                                          }`}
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
                            )}

                            {/* Actions */}
                            <div className="flex space-x-2 pt-2">
                              {trader.allowCopying && (
                                <Button
                                  className="flex-1"
                                  size="sm"
                                  onClick={() => handleCopyTrader(trader.id, trader.minCopyAmount)}
                                  disabled={copiedTraders.has(trader.id)}
                                >
                                  <Copy className="h-4 w-4 mr-1" />
                                  {copiedTraders.has(trader.id) ? "Copying" : "Copy Trader"}
                                </Button>
                              )}
                              <Button variant="outline" size="sm" asChild>
                                <Link href={`/community/social-trading/trader/${trader.id}`}>
                                  <Eye className="h-4 w-4 mr-1" />
                                  View Profile
                                </Link>
                              </Button>
                            </div>

                            {/* Copy Info */}
                            {trader.allowCopying && (
                              <div className="text-xs text-gray-500 pt-2 border-t">
                                <div className="flex justify-between">
                                  <span>Min: ${trader.minCopyAmount.toLocaleString()}</span>
                                  <span>Max: ${trader.maxCopyAmount.toLocaleString()}</span>
                                  <span>Fee: {trader.copyFee}%</span>
                                </div>
                              </div>
                            )}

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
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Platform Stats */}
                {stats && (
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
                          <span className="font-semibold">{stats.totalTraders.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Verified Traders</span>
                          <span className="font-semibold">{stats.verifiedTraders.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Total Followers</span>
                          <span className="font-semibold">{stats.totalFollowers.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Active Copiers</span>
                          <span className="font-semibold">{stats.totalCopiers.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Avg Return</span>
                          <span className="font-semibold text-green-600">+{stats.avgReturn.toFixed(1)}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Avg Win Rate</span>
                          <span className="font-semibold">{stats.avgWinRate.toFixed(1)}%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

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
                      {traders.slice(0, 5).map((trader, index) => (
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
                      Past performance does not guarantee future results. Copy trading involves risk of loss. Only
                      invest what you can afford to lose.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : null}
        </div>
      </FluidContainer>
    </div>
  )
}
