"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { FluidContainer } from "@/components/fluid-container"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Copy, Star, Shield, ArrowLeft, BarChart3 } from "lucide-react"
import Link from "next/link"

interface TraderProfile {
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
  description: string
  experience: string
  minCopyAmount: number
  maxCopyAmount: number
  copyFee: number
  allowCopying: boolean
  portfolio: {
    asset: string
    name: string
    percentage: number
    color: string
  }[]
  recentTrades: {
    asset: string
    type: "buy" | "sell"
    return: number
    openedAt: string
    closedAt?: string
    status: string
  }[]
  strategies: {
    name: string
    description: string
    riskLevel: number
    isPrimary: boolean
  }[]
  performanceHistory: {
    date: string
    return: number
  }[]
}

export default function TraderProfilePage() {
  const params = useParams()
  const traderId = params.id as string

  const [trader, setTrader] = useState<TraderProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isFollowing, setIsFollowing] = useState(false)
  const [isCopying, setIsCopying] = useState(false)

  useEffect(() => {
    fetchTraderProfile()
  }, [traderId])

  const fetchTraderProfile = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/social-trading/trader/${traderId}`)
      const data = await response.json()

      if (data.success) {
        setTrader(data.trader)
      } else {
        setError(data.error || "Failed to load trader profile")
      }
    } catch (error) {
      console.error("Error fetching trader profile:", error)
      setError("Failed to load trader profile")
    } finally {
      setLoading(false)
    }
  }

  const handleFollow = async () => {
    try {
      const response = await fetch("/api/social-trading/follow", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          traderId,
          userId: "current-user-id",
          action: isFollowing ? "unfollow" : "follow",
        }),
      })

      const data = await response.json()
      if (data.success) {
        setIsFollowing(!isFollowing)
        fetchTraderProfile() // Refresh to update follower count
      }
    } catch (error) {
      console.error("Follow error:", error)
    }
  }

  const handleCopyTrader = async () => {
    if (!trader) return

    try {
      const response = await fetch("/api/social-trading/copy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          traderId,
          copierId: "current-user-id",
          copyAmount: trader.minCopyAmount,
          action: "start",
        }),
      })

      const data = await response.json()
      if (data.success) {
        setIsCopying(true)
        alert(data.message)
        fetchTraderProfile() // Refresh to update copier count
      } else {
        alert(data.error)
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
              <div className="h-32 bg-gray-200 rounded mb-6"></div>
              <div className="h-64 bg-gray-200 rounded"></div>
            </div>
          </div>
        </FluidContainer>
      </div>
    )
  }

  if (error || !trader) {
    return (
      <div className="min-h-screen bg-gray-50">
        <FluidContainer>
          <div className="py-8">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Trader Profile</h1>
              <p className="text-red-600 mb-4">{error}</p>
              <Button onClick={fetchTraderProfile}>Try Again</Button>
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
          {/* Back Button */}
          <div className="mb-6">
            <Button variant="ghost" asChild>
              <Link href="/community/social-trading">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Social Trading
              </Link>
            </Button>
          </div>

          {/* Trader Header */}
          <Card className="mb-8">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={trader.avatar || "/placeholder.svg"} alt={trader.name} />
                  <AvatarFallback className="text-2xl">{trader.name.charAt(0)}</AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h1 className="text-3xl font-bold text-gray-900">{trader.name}</h1>
                    {trader.verified && <Shield className="h-6 w-6 text-blue-600" />}
                  </div>

                  <div className="flex items-center space-x-3 mb-4">
                    <Badge variant="secondary">{trader.badge}</Badge>
                    <Badge className={getPlatformColor(trader.platform)}>
                      {getPlatformIcon(trader.platform)} {trader.platform}
                    </Badge>
                    <Badge variant="outline">{trader.experience} experience</Badge>
                  </div>

                  <p className="text-gray-600 mb-4">{trader.description}</p>

                  <div className="flex items-center space-x-6 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{trader.followers.toLocaleString()} followers</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Copy className="h-4 w-4" />
                      <span>{trader.copiers} copiers</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <BarChart3 className="h-4 w-4" />
                      <span>{trader.totalTrades} trades</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col space-y-3">
                  <Button variant={isFollowing ? "default" : "outline"} onClick={handleFollow}>
                    <Star className="h-4 w-4 mr-2" />
                    {isFollowing ? "Following" : "Follow"}
                  </Button>

                  {trader.allowCopying && (
                    <Button onClick={handleCopyTrader} disabled={isCopying}>
                      <Copy className="h-4 w-4 mr-2" />
                      {isCopying ? "Copying" : "Copy Trader"}
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6 text-center">
                <div className={`text-3xl font-bold ${trader.totalReturn >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {trader.totalReturn >= 0 ? "+" : ""}
                  {trader.totalReturn}%
                </div>
                <p className="text-sm text-gray-500">Total Return</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className={`text-3xl font-bold ${trader.monthlyReturn >= 0 ? "text-blue-600" : "text-red-600"}`}>
                  {trader.monthlyReturn >= 0 ? "+" : ""}
                  {trader.monthlyReturn}%
                </div>
                <p className="text-sm text-gray-500">Monthly Return</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-gray-900">{trader.winRate}%</div>
                <p className="text-sm text-gray-500">Win Rate</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-gray-900">{trader.sharpeRatio}</div>
                <p className="text-sm text-gray-500">Sharpe Ratio</p>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Information Tabs */}
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
              <TabsTrigger value="trades">Trades</TabsTrigger>
              <TabsTrigger value="strategy">Strategy</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Risk Metrics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Max Drawdown</span>
                      <span className="font-medium text-red-600">{trader.maxDrawdown}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Risk Score</span>
                      <div className="flex items-center space-x-1">
                        {[...Array(10)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-3 h-3 rounded-full ${i < trader.riskScore ? "bg-yellow-400" : "bg-gray-200"}`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Avg Hold Time</span>
                      <span className="font-medium">{trader.avgHoldTime}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Copy Trading Info</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {trader.allowCopying ? (
                      <>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Min Copy Amount</span>
                          <span className="font-medium">${trader.minCopyAmount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Max Copy Amount</span>
                          <span className="font-medium">${trader.maxCopyAmount.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Copy Fee</span>
                          <span className="font-medium">{trader.copyFee}%</span>
                        </div>
                      </>
                    ) : (
                      <p className="text-gray-500">This trader does not allow copying</p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="portfolio">
              <Card>
                <CardHeader>
                  <CardTitle>Portfolio Allocation</CardTitle>
                </CardHeader>
                <CardContent>
                  {trader.portfolio.length > 0 ? (
                    <div className="space-y-4">
                      <div className="flex h-4 rounded-full overflow-hidden">
                        {trader.portfolio.map((asset, index) => (
                          <div
                            key={index}
                            className="h-full"
                            style={{
                              backgroundColor: asset.color,
                              width: `${asset.percentage}%`,
                            }}
                          />
                        ))}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {trader.portfolio.map((asset, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center space-x-3">
                              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: asset.color }} />
                              <div>
                                <p className="font-medium">{asset.asset}</p>
                                <p className="text-sm text-gray-500">{asset.name}</p>
                              </div>
                            </div>
                            <span className="font-semibold">{asset.percentage}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <p className="text-gray-500">No portfolio data available</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="trades">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Trades</CardTitle>
                </CardHeader>
                <CardContent>
                  {trader.recentTrades.length > 0 ? (
                    <div className="space-y-3">
                      {trader.recentTrades.map((trade, index) => (
                        <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-4">
                            <Badge variant={trade.type === "buy" ? "default" : "secondary"}>
                              {trade.type.toUpperCase()}
                            </Badge>
                            <div>
                              <p className="font-medium">{trade.asset}</p>
                              <p className="text-sm text-gray-500">{new Date(trade.openedAt).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className={`font-semibold ${trade.return > 0 ? "text-green-600" : "text-red-600"}`}>
                              {trade.return > 0 ? "+" : ""}
                              {trade.return}%
                            </p>
                            <Badge variant="outline" className="text-xs">
                              {trade.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">No recent trades available</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="strategy">
              <Card>
                <CardHeader>
                  <CardTitle>Trading Strategies</CardTitle>
                </CardHeader>
                <CardContent>
                  {trader.strategies.length > 0 ? (
                    <div className="space-y-4">
                      {trader.strategies.map((strategy, index) => (
                        <div key={index} className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold">{strategy.name}</h3>
                            <div className="flex items-center space-x-2">
                              {strategy.isPrimary && <Badge variant="default">Primary</Badge>}
                              <Badge variant="outline">Risk Level: {strategy.riskLevel}/10</Badge>
                            </div>
                          </div>
                          <p className="text-gray-600">{strategy.description}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500">No strategy information available</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Risk Warning */}
          <Card className="border-yellow-200 bg-yellow-50 mt-8">
            <CardHeader>
              <CardTitle className="flex items-center text-yellow-800">
                <Shield className="h-5 w-5 mr-2" />
                Risk Warning
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-yellow-700">
                Past performance does not guarantee future results. Copy trading involves risk of loss. Only invest what
                you can afford to lose. Please read our terms and conditions before copying any trader.
              </p>
            </CardContent>
          </Card>
        </div>
      </FluidContainer>
    </div>
  )
}
