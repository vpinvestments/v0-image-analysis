"use client"

import { useState, useEffect } from "react"
import { FluidContainer } from "@/components/fluid-container"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Target,
  Trophy,
  Star,
  Calendar,
  Users,
  Award,
  Gift,
  Clock,
  CheckCircle,
  Lock,
  Zap,
  Medal,
  Crown,
  Flame,
} from "lucide-react"

interface Challenge {
  id: string
  title: string
  description: string
  type: "daily" | "weekly" | "monthly" | "special"
  status: "active" | "completed" | "locked" | "expired"
  difficulty: "Easy" | "Medium" | "Hard" | "Expert"
  category: string
  progress: {
    current: number
    target: number
    unit: string
  }
  rewards: {
    xp: number
    badges: string[]
    prizes?: string[]
  }
  timeLimit: {
    start: string
    end: string
    remaining?: string
  }
  participants: number
  completions: number
  requirements?: string[]
  icon: string
}

interface UserStats {
  totalChallenges: number
  completedChallenges: number
  activeChallenges: number
  totalXP: number
  currentStreak: number
  longestStreak: number
  badges: string[]
  rank: number
}

export default function ChallengesClient() {
  const [challenges, setChallenges] = useState<Challenge[]>([])
  const [userStats, setUserStats] = useState<UserStats>({
    totalChallenges: 0,
    completedChallenges: 0,
    activeChallenges: 0,
    totalXP: 0,
    currentStreak: 0,
    longestStreak: 0,
    badges: [],
    rank: 0,
  })
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<"all" | "active" | "completed">("all")

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setUserStats({
        totalChallenges: 47,
        completedChallenges: 23,
        activeChallenges: 5,
        totalXP: 2847,
        currentStreak: 7,
        longestStreak: 15,
        badges: ["First Trade", "Week Warrior", "Profit Master", "Community Helper", "Risk Manager"],
        rank: 156,
      })

      setChallenges([
        {
          id: "1",
          title: "Daily Trader",
          description: "Execute at least 3 trades today to maintain your trading momentum",
          type: "daily",
          status: "active",
          difficulty: "Easy",
          category: "Trading",
          progress: { current: 1, target: 3, unit: "trades" },
          rewards: { xp: 50, badges: ["Daily Trader"] },
          timeLimit: { start: "2024-01-20T00:00:00Z", end: "2024-01-20T23:59:59Z", remaining: "8h 23m" },
          participants: 1247,
          completions: 892,
          icon: "🎯",
        },
        {
          id: "2",
          title: "Profit Week",
          description: "Achieve positive returns for 5 consecutive trading days",
          type: "weekly",
          status: "active",
          difficulty: "Medium",
          category: "Performance",
          progress: { current: 3, target: 5, unit: "days" },
          rewards: { xp: 200, badges: ["Profit Master"], prizes: ["$50 Trading Credit"] },
          timeLimit: { start: "2024-01-15T00:00:00Z", end: "2024-01-21T23:59:59Z", remaining: "2d 8h" },
          participants: 567,
          completions: 234,
          icon: "💰",
        },
        {
          id: "3",
          title: "Community Helper",
          description: "Help 10 community members by answering questions in forums",
          type: "weekly",
          status: "active",
          difficulty: "Easy",
          category: "Community",
          progress: { current: 7, target: 10, unit: "answers" },
          rewards: { xp: 150, badges: ["Community Helper"] },
          timeLimit: { start: "2024-01-15T00:00:00Z", end: "2024-01-21T23:59:59Z", remaining: "2d 8h" },
          participants: 234,
          completions: 156,
          icon: "🤝",
        },
        {
          id: "4",
          title: "Risk Management Master",
          description: "Complete 20 trades with stop-loss orders without exceeding 2% risk per trade",
          type: "monthly",
          status: "active",
          difficulty: "Hard",
          category: "Risk Management",
          progress: { current: 12, target: 20, unit: "trades" },
          rewards: { xp: 500, badges: ["Risk Master"], prizes: ["Premium Analytics Access"] },
          timeLimit: { start: "2024-01-01T00:00:00Z", end: "2024-01-31T23:59:59Z", remaining: "11d 8h" },
          participants: 189,
          completions: 45,
          requirements: ["Must use stop-loss on every trade", "Maximum 2% risk per trade", "Minimum 20 trades"],
          icon: "🛡️",
        },
        {
          id: "5",
          title: "Technical Analysis Expert",
          description: "Share 5 detailed technical analysis posts with chart annotations",
          type: "weekly",
          status: "completed",
          difficulty: "Medium",
          category: "Education",
          progress: { current: 5, target: 5, unit: "posts" },
          rewards: { xp: 300, badges: ["TA Expert"] },
          timeLimit: { start: "2024-01-08T00:00:00Z", end: "2024-01-14T23:59:59Z" },
          participants: 345,
          completions: 123,
          icon: "📊",
        },
        {
          id: "6",
          title: "DeFi Explorer",
          description: "Try 3 different DeFi protocols and document your experience",
          type: "monthly",
          status: "locked",
          difficulty: "Expert",
          category: "DeFi",
          progress: { current: 0, target: 3, unit: "protocols" },
          rewards: { xp: 750, badges: ["DeFi Pioneer"], prizes: ["Exclusive DeFi Course Access"] },
          timeLimit: { start: "2024-02-01T00:00:00Z", end: "2024-02-29T23:59:59Z" },
          participants: 0,
          completions: 0,
          requirements: ["Complete 'Risk Management Master' challenge first", "Minimum $1000 portfolio value"],
          icon: "🌐",
        },
        {
          id: "7",
          title: "Social Trader",
          description: "Get 50 followers on your trading profile",
          type: "special",
          status: "active",
          difficulty: "Medium",
          category: "Social",
          progress: { current: 32, target: 50, unit: "followers" },
          rewards: { xp: 400, badges: ["Influencer"], prizes: ["Featured Profile Spot"] },
          timeLimit: { start: "2024-01-01T00:00:00Z", end: "2024-03-31T23:59:59Z", remaining: "70d" },
          participants: 456,
          completions: 89,
          icon: "👥",
        },
        {
          id: "8",
          title: "Consistency King",
          description: "Trade for 30 consecutive days without missing a day",
          type: "special",
          status: "expired",
          difficulty: "Hard",
          category: "Consistency",
          progress: { current: 18, target: 30, unit: "days" },
          rewards: { xp: 1000, badges: ["Consistency King"], prizes: ["VIP Status", "$200 Bonus"] },
          timeLimit: { start: "2023-12-01T00:00:00Z", end: "2023-12-31T23:59:59Z" },
          participants: 234,
          completions: 12,
          icon: "👑",
        },
      ])
      setLoading(false)
    }, 1000)
  }, [])

  const filteredChallenges = challenges.filter((challenge) => {
    if (activeTab === "all") return true
    if (activeTab === "active") return challenge.status === "active"
    if (activeTab === "completed") return challenge.status === "completed"
    return true
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      case "locked":
        return "bg-gray-100 text-gray-800"
      case "expired":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800"
      case "Medium":
        return "bg-yellow-100 text-yellow-800"
      case "Hard":
        return "bg-orange-100 text-orange-800"
      case "Expert":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "daily":
        return <Calendar className="h-4 w-4" />
      case "weekly":
        return <Clock className="h-4 w-4" />
      case "monthly":
        return <Target className="h-4 w-4" />
      case "special":
        return <Star className="h-4 w-4" />
      default:
        return <Target className="h-4 w-4" />
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "locked":
        return <Lock className="h-5 w-5 text-gray-400" />
      case "expired":
        return <Clock className="h-5 w-5 text-red-600" />
      default:
        return <Zap className="h-5 w-5 text-blue-600" />
    }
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Community Challenges</h1>
            <p className="text-gray-600">
              Complete challenges, earn badges, and unlock exclusive rewards and achievements
            </p>
          </div>

          {/* User Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Trophy className="h-8 w-8 text-yellow-600 mr-3" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{userStats.completedChallenges}</p>
                    <p className="text-sm text-gray-600">Completed</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Star className="h-8 w-8 text-blue-600 mr-3" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{userStats.totalXP.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Total XP</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Flame className="h-8 w-8 text-orange-600 mr-3" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{userStats.currentStreak}</p>
                    <p className="text-sm text-gray-600">Day Streak</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Medal className="h-8 w-8 text-purple-600 mr-3" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">#{userStats.rank}</p>
                    <p className="text-sm text-gray-600">Global Rank</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-lg w-fit">
            {[
              { key: "all", label: "All Challenges", count: challenges.length },
              { key: "active", label: "Active", count: challenges.filter((c) => c.status === "active").length },
              {
                key: "completed",
                label: "Completed",
                count: challenges.filter((c) => c.status === "completed").length,
              },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.key ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <span>{tab.label}</span>
                <Badge variant="secondary" className="text-xs">
                  {tab.count}
                </Badge>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredChallenges.map((challenge) => (
                  <Card
                    key={challenge.id}
                    className={`hover:shadow-lg transition-shadow ${challenge.status === "locked" ? "opacity-75" : ""}`}
                  >
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="text-2xl">{challenge.icon}</div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h3 className="font-semibold text-gray-900">{challenge.title}</h3>
                              {getStatusIcon(challenge.status)}
                            </div>
                            <div className="flex flex-wrap gap-1">
                              <Badge variant="outline" className="text-xs">
                                {getTypeIcon(challenge.type)}
                                <span className="ml-1 capitalize">{challenge.type}</span>
                              </Badge>
                              <Badge className={`text-xs ${getDifficultyColor(challenge.difficulty)}`}>
                                {challenge.difficulty}
                              </Badge>
                              <Badge className={`text-xs ${getStatusColor(challenge.status)}`}>
                                {challenge.status}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <p className="text-gray-600 text-sm">{challenge.description}</p>

                        {/* Progress */}
                        {challenge.status !== "locked" && (
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span>Progress</span>
                              <span>
                                {challenge.progress.current}/{challenge.progress.target} {challenge.progress.unit}
                              </span>
                            </div>
                            <Progress
                              value={(challenge.progress.current / challenge.progress.target) * 100}
                              className="h-2"
                            />
                          </div>
                        )}

                        {/* Time Remaining */}
                        {challenge.timeLimit.remaining && challenge.status === "active" && (
                          <div className="flex items-center text-sm text-orange-600">
                            <Clock className="h-4 w-4 mr-1" />
                            <span>{challenge.timeLimit.remaining} remaining</span>
                          </div>
                        )}

                        {/* Requirements */}
                        {challenge.requirements && challenge.status === "locked" && (
                          <div>
                            <p className="text-sm font-medium text-gray-700 mb-2">Requirements:</p>
                            <ul className="space-y-1">
                              {challenge.requirements.map((req, index) => (
                                <li key={index} className="text-xs text-gray-600 flex items-start">
                                  <Lock className="h-3 w-3 mr-1 mt-0.5 flex-shrink-0" />
                                  {req}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Rewards */}
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-2">Rewards:</p>
                          <div className="flex flex-wrap gap-1">
                            <Badge variant="outline" className="text-xs">
                              <Star className="h-3 w-3 mr-1" />
                              {challenge.rewards.xp} XP
                            </Badge>
                            {challenge.rewards.badges.map((badge, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                <Award className="h-3 w-3 mr-1" />
                                {badge}
                              </Badge>
                            ))}
                            {challenge.rewards.prizes?.map((prize, index) => (
                              <Badge key={index} variant="outline" className="text-xs text-green-600">
                                <Gift className="h-3 w-3 mr-1" />
                                {prize}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Participants */}
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>{challenge.participants} participants</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <CheckCircle className="h-4 w-4" />
                            <span>{challenge.completions} completed</span>
                          </div>
                        </div>

                        {/* Action Button */}
                        <div className="pt-2">
                          {challenge.status === "active" && (
                            <Button className="w-full" size="sm">
                              <Target className="h-4 w-4 mr-2" />
                              Continue Challenge
                            </Button>
                          )}
                          {challenge.status === "completed" && (
                            <Button variant="outline" className="w-full" size="sm" disabled>
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Completed
                            </Button>
                          )}
                          {challenge.status === "locked" && (
                            <Button variant="outline" className="w-full" size="sm" disabled>
                              <Lock className="h-4 w-4 mr-2" />
                              Locked
                            </Button>
                          )}
                          {challenge.status === "expired" && (
                            <Button variant="outline" className="w-full" size="sm" disabled>
                              <Clock className="h-4 w-4 mr-2" />
                              Expired
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Your Badges */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="h-5 w-5 mr-2" />
                    Your Badges ({userStats.badges.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3">
                    {userStats.badges.map((badge, index) => (
                      <div key={index} className="flex items-center p-2 bg-gray-50 rounded-lg">
                        <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mr-2">
                          <Award className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-gray-900 truncate">{badge}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Leaderboard */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Crown className="h-5 w-5 mr-2" />
                    Top Challengers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: "ChallengeKing", xp: 5847, badges: 12 },
                      { name: "QuestMaster", xp: 4923, badges: 10 },
                      { name: "AchievementHunter", xp: 4156, badges: 9 },
                      { name: "You", xp: userStats.totalXP, badges: userStats.badges.length },
                    ].map((user, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-sm font-medium truncate ${user.name === "You" ? "text-blue-600" : "text-gray-900"}`}
                          >
                            {user.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {user.xp.toLocaleString()} XP • {user.badges} badges
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Challenge Categories */}
              <Card>
                <CardHeader>
                  <CardTitle>Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {[
                      { name: "Trading", count: 12, color: "bg-blue-500" },
                      { name: "Community", count: 8, color: "bg-green-500" },
                      { name: "Education", count: 6, color: "bg-purple-500" },
                      { name: "Performance", count: 5, color: "bg-yellow-500" },
                      { name: "Social", count: 4, color: "bg-pink-500" },
                    ].map((category) => (
                      <div key={category.name} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                          <span className="text-sm text-gray-600">{category.name}</span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {category.count}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Tips */}
              <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-900">Pro Tips</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm text-blue-700">
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>Complete daily challenges to maintain your streak</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>Focus on easier challenges first to build momentum</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>Join community discussions to unlock social challenges</p>
                    </div>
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
