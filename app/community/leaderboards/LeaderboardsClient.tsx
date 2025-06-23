"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { FluidContainer } from "@/components/fluid-container"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Trophy, Medal, Award, TrendingUp, TrendingDown, Crown, Star, Target, Users, BarChart3 } from "lucide-react"

interface LeaderboardEntry {
  rank: number
  previousRank?: number
  trader: {
    id: string
    name: string
    avatar: string
    badge?: string
    verified: boolean
    country?: string
  }
  stats: {
    totalReturn: number
    monthlyReturn: number
    weeklyReturn: number
    winRate: number
    totalTrades: number
    followers: number
    copiers: number
    sharpeRatio: number
    maxDrawdown: number
    avgHoldTime: string
    profitFactor: number
  }
  achievements: string[]
  joinDate: string
  lastActive: string
}

interface LeaderboardCategory {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  timeframe: string
}

export default function LeaderboardsClient() {
  const [leaderboards, setLeaderboards] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState("overall")
  const [timeframe, setTimeframe] = useState("monthly")

  const categories: LeaderboardCategory[] = [
    {
      id: "overall",
      name: "Overall Performance",
      description: "Top performers across all metrics",
      icon: <Trophy className="h-5 w-5" />,
      timeframe: "All Time",
    },
    {
      id: "monthly",
      name: "Monthly Returns",
      description: "Best monthly performance",
      icon: <TrendingUp className="h-5 w-5" />,
      timeframe: "This Month",
    },
    {
      id: "consistency",
      name: "Consistency",
      description: "Most consistent performers",
      icon: <Target className="h-5 w-5" />,
      timeframe: "6 Months",
    },
    {
      id: "social",
      name: "Social Impact",
      description: "Most followed traders",
      icon: <Users className="h-5 w-5" />,
      timeframe: "All Time",
    },
  ]

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setLeaderboards([
        {
          rank: 1,
          previousRank: 2,
          trader: {
            id: "1",
            name: "CryptoKing_2024",
            avatar: "/placeholder.svg?height=50&width=50",
            badge: "Elite Champion",
            verified: true,
            country: "US",
          },
          stats: {
            totalReturn: 247.8,
            monthlyReturn: 28.5,
            weeklyReturn: 12.3,
            winRate: 84.2,
            totalTrades: 456,
            followers: 3247,
            copiers: 892,
            sharpeRatio: 2.8,
            maxDrawdown: -8.4,
            avgHoldTime: "2.3 days",
            profitFactor: 3.2,
          },
          achievements: ["Monthly Champion", "Consistency Award", "Top Performer"],
          joinDate: "2023-01-15",
          lastActive: "2 minutes ago",
        },
        {
          rank: 2,
          previousRank: 1,
          trader: {
            id: "2",
            name: "TechAnalyst_Pro",
            avatar: "/placeholder.svg?height=50&width=50",
            badge: "Technical Master",
            verified: true,
            country: "UK",
          },
          stats: {
            totalReturn: 198.6,
            monthlyReturn: 24.7,
            weeklyReturn: 8.9,
            winRate: 78.9,
            totalTrades: 623,
            followers: 2891,
            copiers: 567,
            sharpeRatio: 2.4,
            maxDrawdown: -12.1,
            avgHoldTime: "4.1 days",
            profitFactor: 2.8,
          },
          achievements: ["Technical Excellence", "Risk Manager", "Community Leader"],
          joinDate: "2022-11-08",
          lastActive: "5 minutes ago",
        },
        {
          rank: 3,
          previousRank: 4,
          trader: {
            id: "3",
            name: "DeFi_Wizard",
            avatar: "/placeholder.svg?height=50&width=50",
            badge: "DeFi Expert",
            verified: true,
            country: "CA",
          },
          stats: {
            totalReturn: 156.3,
            monthlyReturn: 19.8,
            weeklyReturn: 6.7,
            winRate: 72.4,
            totalTrades: 234,
            followers: 1967,
            copiers: 423,
            sharpeRatio: 2.1,
            maxDrawdown: -15.6,
            avgHoldTime: "7.2 days",
            profitFactor: 2.3,
          },
          achievements: ["DeFi Pioneer", "Yield Master", "Innovation Award"],
          joinDate: "2023-03-22",
          lastActive: "1 hour ago",
        },
        {
          rank: 4,
          previousRank: 3,
          trader: {
            id: "4",
            name: "ScalpingMaster",
            avatar: "/placeholder.svg?height=50&width=50",
            badge: "Speed Trader",
            verified: false,
            country: "DE",
          },
          stats: {
            totalReturn: 134.7,
            monthlyReturn: 16.2,
            weeklyReturn: 4.8,
            winRate: 68.7,
            totalTrades: 1247,
            followers: 1456,
            copiers: 289,
            sharpeRatio: 1.9,
            maxDrawdown: -18.3,
            avgHoldTime: "0.8 days",
            profitFactor: 2.1,
          },
          achievements: ["Speed Demon", "High Frequency", "Volume King"],
          joinDate: "2023-06-10",
          lastActive: "15 minutes ago",
        },
        {
          rank: 5,
          previousRank: 6,
          trader: {
            id: "5",
            name: "LongTermHodler",
            avatar: "/placeholder.svg?height=50&width=50",
            badge: "Patient Investor",
            verified: true,
            country: "JP",
          },
          stats: {
            totalReturn: 89.4,
            monthlyReturn: 8.9,
            weeklyReturn: 2.1,
            winRate: 89.2,
            totalTrades: 67,
            followers: 2134,
            copiers: 678,
            sharpeRatio: 2.6,
            maxDrawdown: -6.8,
            avgHoldTime: "45.2 days",
            profitFactor: 4.1,
          },
          achievements: ["Patience Award", "Low Risk", "Steady Growth"],
          joinDate: "2022-08-14",
          lastActive: "3 hours ago",
        },
        {
          rank: 6,
          previousRank: 5,
          trader: {
            id: "6",
            name: "AltcoinHunter",
            avatar: "/placeholder.svg?height=50&width=50",
            badge: "Gem Finder",
            verified: false,
            country: "AU",
          },
          stats: {
            totalReturn: 76.8,
            monthlyReturn: 12.4,
            weeklyReturn: 3.6,
            winRate: 64.3,
            totalTrades: 189,
            followers: 987,
            copiers: 234,
            sharpeRatio: 1.7,
            maxDrawdown: -22.1,
            avgHoldTime: "12.6 days",
            profitFactor: 1.9,
          },
          achievements: ["Gem Hunter", "Early Adopter", "Risk Taker"],
          joinDate: "2023-04-18",
          lastActive: "30 minutes ago",
        },
        {
          rank: 7,
          trader: {
            id: "7",
            name: "SwingTrader_Elite",
            avatar: "/placeholder.svg?height=50&width=50",
            badge: "Swing Master",
            verified: true,
            country: "FR",
          },
          stats: {
            totalReturn: 67.2,
            monthlyReturn: 9.8,
            weeklyReturn: 2.8,
            winRate: 71.6,
            totalTrades: 156,
            followers: 1234,
            copiers: 345,
            sharpeRatio: 1.8,
            maxDrawdown: -14.7,
            avgHoldTime: "8.4 days",
            profitFactor: 2.2,
          },
          achievements: ["Swing Excellence", "Timing Master", "Balanced Approach"],
          joinDate: "2023-02-05",
          lastActive: "1 day ago",
        },
        {
          rank: 8,
          trader: {
            id: "8",
            name: "NewsTrader_Fast",
            avatar: "/placeholder.svg?height=50&width=50",
            badge: "News Expert",
            verified: false,
            country: "SG",
          },
          stats: {
            totalReturn: 54.9,
            monthlyReturn: 7.3,
            weeklyReturn: 1.9,
            winRate: 66.8,
            totalTrades: 298,
            followers: 756,
            copiers: 167,
            sharpeRatio: 1.6,
            maxDrawdown: -19.4,
            avgHoldTime: "1.2 days",
            profitFactor: 1.8,
          },
          achievements: ["News Ninja", "Quick Reaction", "Event Trader"],
          joinDate: "2023-07-12",
          lastActive: "2 hours ago",
        },
      ])
      setLoading(false)
    }, 1000)
  }, [activeCategory, timeframe])

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-gray-600">#{rank}</span>
    }
  }

  const getRankChange = (current: number, previous?: number) => {
    if (!previous) return null
    const change = previous - current
    if (change > 0) {
      return (
        <div className="flex items-center text-green-600 text-sm">
          <TrendingUp className="h-4 w-4 mr-1" />+{change}
        </div>
      )
    } else if (change < 0) {
      return (
        <div className="flex items-center text-red-600 text-sm">
          <TrendingDown className="h-4 w-4 mr-1" />
          {change}
        </div>
      )
    }
    return <div className="text-gray-500 text-sm">-</div>
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <FluidContainer>
          <div className="py-8">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-96 mb-8"></div>
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="space-y-4">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="flex items-center space-x-4 p-4 border rounded-lg">
                      <div className="h-8 w-8 bg-gray-200 rounded-full"></div>
                      <div className="h-10 w-10 bg-gray-200 rounded-full"></div>
                      <div className="flex-1">
                        <div className="h-5 bg-gray-200 rounded w-32 mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-24"></div>
                      </div>
                      <div className="h-6 bg-gray-200 rounded w-16"></div>
                    </div>
                  ))}
                </div>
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Leaderboards</h1>
            <p className="text-gray-600">See top performers, track rankings, and compete with the best traders</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <Card>
                {/* Category Tabs */}
                <CardHeader className="border-b">
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setActiveCategory(category.id)}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          activeCategory === category.id
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {category.icon}
                        <span>{category.name}</span>
                      </button>
                    ))}
                  </div>
                </CardHeader>

                {/* Leaderboard */}
                <CardContent className="p-0">
                  <div className="space-y-2 p-6">
                    {leaderboards.map((entry) => (
                      <div
                        key={entry.trader.id}
                        className={`flex items-center space-x-4 p-4 rounded-lg border transition-colors hover:bg-gray-50 ${
                          entry.rank <= 3 ? "bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200" : ""
                        }`}
                      >
                        {/* Rank */}
                        <div className="flex items-center space-x-2 w-16">
                          {getRankIcon(entry.rank)}
                          {getRankChange(entry.rank, entry.previousRank)}
                        </div>

                        {/* Trader Info */}
                        <div className="flex items-center space-x-3 flex-1">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={entry.trader.avatar || "/placeholder.svg"} alt={entry.trader.name} />
                            <AvatarFallback>{entry.trader.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2">
                              <h3 className="font-semibold text-gray-900">{entry.trader.name}</h3>
                              {entry.trader.verified && <Star className="h-4 w-4 text-blue-600" />}
                              {entry.trader.badge && (
                                <Badge variant="secondary" className="text-xs">
                                  {entry.trader.badge}
                                </Badge>
                              )}
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span>{entry.stats.totalTrades} trades</span>
                              <span>{entry.stats.winRate}% win rate</span>
                              <span>{entry.stats.followers} followers</span>
                            </div>
                          </div>
                        </div>

                        {/* Performance Metrics */}
                        <div className="hidden md:flex items-center space-x-6">
                          <div className="text-center">
                            <div className="text-lg font-bold text-green-600">+{entry.stats.totalReturn}%</div>
                            <div className="text-xs text-gray-500">Total Return</div>
                          </div>
                          <div className="text-center">
                            <div className="text-lg font-bold text-blue-600">+{entry.stats.monthlyReturn}%</div>
                            <div className="text-xs text-gray-500">Monthly</div>
                          </div>
                          <div className="text-center">
                            <div className="text-sm font-medium">{entry.stats.sharpeRatio}</div>
                            <div className="text-xs text-gray-500">Sharpe Ratio</div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            View Profile
                          </Button>
                          <Button size="sm">Follow</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Top 3 Podium */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Trophy className="h-5 w-5 mr-2" />
                    Top 3 This Month
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {leaderboards.slice(0, 3).map((entry, index) => (
                      <div key={entry.trader.id} className="flex items-center space-x-3">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-sm font-bold">
                          {index + 1}
                        </div>
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={entry.trader.avatar || "/placeholder.svg"} alt={entry.trader.name} />
                          <AvatarFallback>{entry.trader.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 truncate">{entry.trader.name}</p>
                          <p className="text-sm text-green-600">+{entry.stats.monthlyReturn}%</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Your Ranking */}
              <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-900">Your Ranking</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">#47</div>
                    <p className="text-sm text-blue-700 mb-4">You're in the top 15% of traders!</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress to top 10%</span>
                        <span>73%</span>
                      </div>
                      <Progress value={73} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Leaderboard Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Leaderboard Stats
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total Traders</span>
                      <span className="font-semibold">2,847</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Active This Month</span>
                      <span className="font-semibold">1,923</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Avg Monthly Return</span>
                      <span className="font-semibold text-green-600">+12.4%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Top Performer</span>
                      <span className="font-semibold text-blue-600">+28.5%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Achievement Showcase */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2" />
                    Recent Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: "Monthly Champion", trader: "CryptoKing_2024", icon: "🏆" },
                      { name: "Consistency Award", trader: "TechAnalyst_Pro", icon: "🎯" },
                      { name: "Risk Manager", trader: "LongTermHodler", icon: "🛡️" },
                      { name: "Community Leader", trader: "DeFi_Wizard", icon: "👑" },
                    ].map((achievement, index) => (
                      <div key={index} className="flex items-center space-x-3 p-2 bg-gray-50 rounded">
                        <span className="text-lg">{achievement.icon}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">{achievement.name}</p>
                          <p className="text-xs text-gray-500">{achievement.trader}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </FluidContainer>
    </div>
  )
}
