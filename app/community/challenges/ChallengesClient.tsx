"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Trophy,
  Target,
  Clock,
  Users,
  Award,
  Calendar,
  DollarSign,
  BarChart3,
  Star,
  Medal,
  Crown,
  Activity,
  PieChart,
  LineChart,
  Briefcase,
} from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"

interface Challenge {
  id: string
  title: string
  description: string
  type: "trading" | "portfolio" | "prediction" | "education"
  difficulty: "beginner" | "intermediate" | "advanced"
  duration: string
  participants: number
  maxParticipants?: number
  prize: string
  startDate: string
  endDate: string
  status: "upcoming" | "active" | "completed"
  requirements: string[]
  rules: string[]
  progress?: number
  userRank?: number
  totalParticipants?: number
}

interface UserStats {
  totalChallenges: number
  completedChallenges: number
  winRate: number
  totalPrizes: number
  currentRank: number
  points: number
  badges: string[]
  achievements: string[]
}

interface LeaderboardEntry {
  rank: number
  userId: string
  username: string
  avatar?: string
  score: number
  performance: number
  badges: string[]
}

export default function ChallengesClient() {
  const [challenges, setChallenges] = useState<Challenge[]>([])
  const [userStats, setUserStats] = useState<UserStats | null>(null)
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("active")
  const [joinedChallenges, setJoinedChallenges] = useState<Set<string>>(new Set())
  const { user } = useAuth()
  const { toast } = useToast()

  useEffect(() => {
    fetchChallenges()
    if (user) {
      fetchUserStats()
      fetchLeaderboard()
    }
  }, [user])

  const fetchChallenges = async () => {
    try {
      // Mock data for challenges
      const mockChallenges: Challenge[] = [
        {
          id: "1",
          title: "Weekly Trading Challenge",
          description: "Achieve the highest returns in your portfolio over 7 days",
          type: "trading",
          difficulty: "intermediate",
          duration: "7 days",
          participants: 156,
          maxParticipants: 200,
          prize: "$500 + Premium Features",
          startDate: "2024-01-15",
          endDate: "2024-01-22",
          status: "active",
          requirements: ["Minimum $100 portfolio", "Complete KYC verification"],
          rules: ["No leverage above 3x", "Must maintain positions for 24h minimum"],
          progress: 65,
          userRank: 23,
          totalParticipants: 156,
        },
        {
          id: "2",
          title: "Crypto Prediction Contest",
          description: "Predict Bitcoin price movements for the next month",
          type: "prediction",
          difficulty: "beginner",
          duration: "30 days",
          participants: 89,
          maxParticipants: 150,
          prize: "$200 + Trading Signals Access",
          startDate: "2024-01-20",
          endDate: "2024-02-20",
          status: "upcoming",
          requirements: ["Basic account verification"],
          rules: ["One prediction per day", "Must provide reasoning"],
        },
        {
          id: "3",
          title: "Portfolio Diversification Challenge",
          description: "Build the most balanced and profitable portfolio",
          type: "portfolio",
          difficulty: "advanced",
          duration: "14 days",
          participants: 67,
          prize: "$1000 + VP Vault Premium",
          startDate: "2024-01-10",
          endDate: "2024-01-24",
          status: "active",
          requirements: ["Minimum $500 portfolio", "Advanced verification"],
          rules: ["Maximum 20% in single asset", "Minimum 5 different assets"],
          progress: 45,
          userRank: 12,
          totalParticipants: 67,
        },
        {
          id: "4",
          title: "DeFi Education Quiz",
          description: "Complete educational modules and pass the final quiz",
          type: "education",
          difficulty: "beginner",
          duration: "3 days",
          participants: 234,
          prize: "$50 + Certificate",
          startDate: "2024-01-05",
          endDate: "2024-01-08",
          status: "completed",
          requirements: ["Account registration"],
          rules: ["80% minimum score required", "No retakes allowed"],
        },
      ]
      setChallenges(mockChallenges)
    } catch (error) {
      console.error("Error fetching challenges:", error)
      toast({
        title: "Error",
        description: "Failed to load challenges",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const fetchUserStats = async () => {
    try {
      // Mock user stats
      const mockStats: UserStats = {
        totalChallenges: 12,
        completedChallenges: 8,
        winRate: 67,
        totalPrizes: 850,
        currentRank: 23,
        points: 2450,
        badges: ["First Win", "Streak Master", "Risk Manager"],
        achievements: ["Top 10 Trader", "Prediction Expert", "Community Helper"],
      }
      setUserStats(mockStats)
    } catch (error) {
      console.error("Error fetching user stats:", error)
    }
  }

  const fetchLeaderboard = async () => {
    try {
      // Mock leaderboard data
      const mockLeaderboard: LeaderboardEntry[] = [
        {
          rank: 1,
          userId: "user1",
          username: "CryptoKing",
          avatar: "/placeholder.svg?height=40&width=40",
          score: 4850,
          performance: 95.2,
          badges: ["Champion", "Streak Master", "Risk Manager"],
        },
        {
          rank: 2,
          userId: "user2",
          username: "TradingPro",
          avatar: "/placeholder.svg?height=40&width=40",
          score: 4720,
          performance: 92.8,
          badges: ["Expert Trader", "Consistent Winner"],
        },
        {
          rank: 3,
          userId: "user3",
          username: "PortfolioMaster",
          avatar: "/placeholder.svg?height=40&width=40",
          score: 4650,
          performance: 91.5,
          badges: ["Diversification Expert", "Long-term Winner"],
        },
      ]
      setLeaderboard(mockLeaderboard)
    } catch (error) {
      console.error("Error fetching leaderboard:", error)
    }
  }

  const joinChallenge = async (challengeId: string) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to join challenges",
        variant: "destructive",
      })
      return
    }

    try {
      // Mock join challenge
      setJoinedChallenges((prev) => new Set([...prev, challengeId]))
      toast({
        title: "Success!",
        description: "You've successfully joined the challenge",
      })
    } catch (error) {
      console.error("Error joining challenge:", error)
      toast({
        title: "Error",
        description: "Failed to join challenge",
        variant: "destructive",
      })
    }
  }

  const getStatusColor = (status: Challenge["status"]) => {
    switch (status) {
      case "active":
        return "bg-green-500"
      case "upcoming":
        return "bg-blue-500"
      case "completed":
        return "bg-gray-500"
      default:
        return "bg-gray-500"
    }
  }

  const getDifficultyColor = (difficulty: Challenge["difficulty"]) => {
    switch (difficulty) {
      case "beginner":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "intermediate":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "advanced":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const getTypeIcon = (type: Challenge["type"]) => {
    switch (type) {
      case "trading":
        return <BarChart3 className="h-4 w-4" />
      case "portfolio":
        return <PieChart className="h-4 w-4" />
      case "prediction":
        return <LineChart className="h-4 w-4" />
      case "education":
        return <Briefcase className="h-4 w-4" />
      default:
        return <Target className="h-4 w-4" />
    }
  }

  const filteredChallenges = challenges.filter((challenge) => {
    switch (activeTab) {
      case "active":
        return challenge.status === "active"
      case "upcoming":
        return challenge.status === "upcoming"
      case "completed":
        return challenge.status === "completed"
      case "my-challenges":
        return joinedChallenges.has(challenge.id)
      default:
        return true
    }
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <FluidContainer className="py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg">
            <Trophy className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Community Challenges</h1>
            <p className="text-gray-600 dark:text-gray-300">Compete with other traders and win amazing prizes</p>
          </div>
        </div>
      </div>

      {/* User Stats */}
      {user && userStats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Target className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Challenges</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{userStats.totalChallenges}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                  <Trophy className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Win Rate</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{userStats.winRate}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <DollarSign className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Total Prizes</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">${userStats.totalPrizes}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                  <Award className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Current Rank</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">#{userStats.currentRank}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 glass-card">
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="my-challenges">My Challenges</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-6">
              <div className="space-y-6">
                {filteredChallenges.map((challenge) => (
                  <Card key={challenge.id} className="glass-card hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                            {getTypeIcon(challenge.type)}
                          </div>
                          <div>
                            <CardTitle className="text-xl text-gray-900 dark:text-white">{challenge.title}</CardTitle>
                            <CardDescription className="mt-1">{challenge.description}</CardDescription>
                            <div className="flex items-center space-x-2 mt-2">
                              <Badge className={getStatusColor(challenge.status)}>{challenge.status}</Badge>
                              <Badge variant="outline" className={getDifficultyColor(challenge.difficulty)}>
                                {challenge.difficulty}
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-green-600 dark:text-green-400">{challenge.prize}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{challenge.duration}</p>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent>
                      <div className="space-y-4">
                        {/* Progress for active challenges */}
                        {challenge.status === "active" && challenge.progress && (
                          <div>
                            <div className="flex justify-between text-sm mb-2">
                              <span>Progress</span>
                              <span>{challenge.progress}%</span>
                            </div>
                            <Progress value={challenge.progress} className="h-2" />
                          </div>
                        )}

                        {/* Participants */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Users className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {challenge.participants} participants
                              {challenge.maxParticipants && ` / ${challenge.maxParticipants}`}
                            </span>
                          </div>
                          {challenge.userRank && (
                            <div className="flex items-center space-x-2">
                              <Medal className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                              <span className="text-sm font-medium">Rank #{challenge.userRank}</span>
                            </div>
                          )}
                        </div>

                        {/* Dates */}
                        <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>Start: {new Date(challenge.startDate).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>End: {new Date(challenge.endDate).toLocaleDateString()}</span>
                          </div>
                        </div>

                        {/* Action Button */}
                        <div className="pt-4">
                          {challenge.status === "upcoming" && (
                            <Button
                              onClick={() => joinChallenge(challenge.id)}
                              disabled={joinedChallenges.has(challenge.id)}
                              className="w-full"
                            >
                              {joinedChallenges.has(challenge.id) ? "Joined" : "Join Challenge"}
                            </Button>
                          )}
                          {challenge.status === "active" && (
                            <Button variant="outline" className="w-full bg-transparent">
                              View Details
                            </Button>
                          )}
                          {challenge.status === "completed" && (
                            <Button variant="outline" className="w-full bg-transparent">
                              View Results
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {filteredChallenges.length === 0 && (
                  <Card className="glass-card">
                    <CardContent className="p-12 text-center">
                      <Trophy className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No challenges found</h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        Check back later for new challenges or try a different filter.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Leaderboard */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Crown className="h-5 w-5 text-yellow-600" />
                <span>Leaderboard</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {leaderboard.map((entry) => (
                  <div key={entry.userId} className="flex items-center space-x-3">
                    <div className="flex-shrink-0">
                      {entry.rank <= 3 ? (
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            entry.rank === 1 ? "bg-yellow-500" : entry.rank === 2 ? "bg-gray-400" : "bg-orange-500"
                          }`}
                        >
                          <span className="text-white font-bold text-sm">#{entry.rank}</span>
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                          <span className="text-gray-600 dark:text-gray-400 font-medium text-sm">#{entry.rank}</span>
                        </div>
                      )}
                    </div>
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={entry.avatar || "/placeholder.svg"} alt={entry.username} />
                      <AvatarFallback>{entry.username.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{entry.username}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{entry.score} points</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-green-600 dark:text-green-400">{entry.performance}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* User Achievements */}
          {user && userStats && (
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-purple-600" />
                  <span>Your Achievements</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {userStats.badges.map((badge, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Award className="h-4 w-4 text-orange-600" />
                      <span className="text-sm text-gray-900 dark:text-white">{badge}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Quick Stats */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-5 w-5 text-blue-600" />
                <span>Challenge Stats</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Active Challenges</span>
                  <span className="text-sm font-medium">{challenges.filter((c) => c.status === "active").length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Total Participants</span>
                  <span className="text-sm font-medium">{challenges.reduce((sum, c) => sum + c.participants, 0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Total Prizes</span>
                  <span className="text-sm font-medium text-green-600 dark:text-green-400">$2,750+</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </FluidContainer>
  )
}
