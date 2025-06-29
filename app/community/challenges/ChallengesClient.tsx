"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Trophy, TrendingUp, Calendar, Target, Star, Clock, BarChart3, Zap, Crown, Medal } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

interface Challenge {
  id: string
  title: string
  description: string
  type: "portfolio" | "trading" | "prediction"
  status: "active" | "upcoming" | "completed"
  startDate: string
  endDate: string
  participants: number
  maxParticipants?: number
  prize: string
  difficulty: "beginner" | "intermediate" | "advanced"
  requirements: string[]
  progress?: number
  userRank?: number
  isParticipating?: boolean
}

interface LeaderboardEntry {
  rank: number
  userId: string
  username: string
  score: number
  return: number
  trades: number
  accuracy: number
  avatar?: string
}

export default function ChallengesClient() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState("active")
  const [challenges, setChallenges] = useState<Challenge[]>([])
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [userStats, setUserStats] = useState({
    totalChallenges: 0,
    completedChallenges: 0,
    currentRank: 0,
    totalEarnings: 0,
    winRate: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadChallengesData()
  }, [])

  const loadChallengesData = async () => {
    try {
      setLoading(true)

      // Mock data for challenges
      const mockChallenges: Challenge[] = [
        {
          id: "1",
          title: "Portfolio Performance Challenge",
          description: "Achieve the highest portfolio return over 30 days",
          type: "portfolio",
          status: "active",
          startDate: "2024-01-01",
          endDate: "2024-01-31",
          participants: 1247,
          maxParticipants: 2000,
          prize: "$10,000 + Premium Features",
          difficulty: "intermediate",
          requirements: ["Minimum $1,000 portfolio", "KYC verified"],
          progress: 65,
          userRank: 23,
          isParticipating: true,
        },
        {
          id: "2",
          title: "Crypto Trading Sprint",
          description: "Most profitable trades in 7 days",
          type: "trading",
          status: "active",
          startDate: "2024-01-15",
          endDate: "2024-01-22",
          participants: 892,
          maxParticipants: 1000,
          prize: "$5,000 Cash Prize",
          difficulty: "advanced",
          requirements: ["Active trading account", "Minimum 10 trades"],
          progress: 45,
          userRank: 156,
          isParticipating: true,
        },
        {
          id: "3",
          title: "Market Prediction Contest",
          description: "Predict Bitcoin price movements accurately",
          type: "prediction",
          status: "upcoming",
          startDate: "2024-02-01",
          endDate: "2024-02-14",
          participants: 0,
          maxParticipants: 500,
          prize: "$2,500 + NFT Rewards",
          difficulty: "beginner",
          requirements: ["Account registration", "Email verification"],
          isParticipating: false,
        },
        {
          id: "4",
          title: "DeFi Yield Farming Challenge",
          description: "Maximize yield farming returns",
          type: "portfolio",
          status: "completed",
          startDate: "2023-12-01",
          endDate: "2023-12-31",
          participants: 2156,
          prize: "$15,000 Distributed",
          difficulty: "advanced",
          requirements: ["DeFi experience", "Minimum $5,000"],
          progress: 100,
          userRank: 45,
          isParticipating: true,
        },
      ]

      // Mock leaderboard data
      const mockLeaderboard: LeaderboardEntry[] = [
        {
          rank: 1,
          userId: "user1",
          username: "CryptoKing",
          score: 2847,
          return: 34.5,
          trades: 156,
          accuracy: 78.2,
        },
        {
          rank: 2,
          userId: "user2",
          username: "DiamondHands",
          score: 2634,
          return: 28.9,
          trades: 89,
          accuracy: 82.1,
        },
        {
          rank: 3,
          userId: "user3",
          username: "MoonTrader",
          score: 2456,
          return: 25.7,
          trades: 134,
          accuracy: 75.6,
        },
        {
          rank: 4,
          userId: "user4",
          username: "HODLMaster",
          score: 2234,
          return: 22.3,
          trades: 67,
          accuracy: 85.4,
        },
        {
          rank: 5,
          userId: "user5",
          username: "TechAnalyst",
          score: 2156,
          return: 21.1,
          trades: 198,
          accuracy: 71.8,
        },
      ]

      setChallenges(mockChallenges)
      setLeaderboard(mockLeaderboard)

      // Mock user stats
      setUserStats({
        totalChallenges: 12,
        completedChallenges: 8,
        currentRank: 23,
        totalEarnings: 2450,
        winRate: 66.7,
      })
    } catch (error) {
      console.error("Error loading challenges data:", error)
    } finally {
      setLoading(false)
    }
  }

  const joinChallenge = async (challengeId: string) => {
    try {
      // Mock API call
      console.log("Joining challenge:", challengeId)

      // Update local state
      setChallenges((prev) =>
        prev.map((challenge) =>
          challenge.id === challengeId
            ? { ...challenge, isParticipating: true, participants: challenge.participants + 1 }
            : challenge,
        ),
      )
    } catch (error) {
      console.error("Error joining challenge:", error)
    }
  }

  const getStatusBadge = (status: Challenge["status"]) => {
    const variants = {
      active: "bg-green-500/20 text-green-400",
      upcoming: "bg-blue-500/20 text-blue-400",
      completed: "bg-gray-500/20 text-gray-400",
    }
    return <Badge className={variants[status]}>{status.toUpperCase()}</Badge>
  }

  const getDifficultyBadge = (difficulty: Challenge["difficulty"]) => {
    const variants = {
      beginner: "bg-green-500/20 text-green-400",
      intermediate: "bg-yellow-500/20 text-yellow-400",
      advanced: "bg-red-500/20 text-red-400",
    }
    return <Badge className={variants[difficulty]}>{difficulty.toUpperCase()}</Badge>
  }

  const getTypeIcon = (type: Challenge["type"]) => {
    const icons = {
      portfolio: <BarChart3 className="h-4 w-4" />,
      trading: <Zap className="h-4 w-4" />,
      prediction: <Target className="h-4 w-4" />,
    }
    return icons[type]
  }

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="h-5 w-5 text-yellow-400" />
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />
    if (rank === 3) return <Medal className="h-5 w-5 text-amber-600" />
    return <span className="text-white font-bold">#{rank}</span>
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <div className="text-white text-xl">Loading challenges...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <Trophy className="h-10 w-10 text-yellow-400" />
            Trading Challenges
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Compete with traders worldwide, showcase your skills, and win amazing prizes
          </p>
        </div>

        {/* User Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-white">{userStats.totalChallenges}</div>
              <div className="text-slate-300 text-sm">Total Challenges</div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-400">{userStats.completedChallenges}</div>
              <div className="text-slate-300 text-sm">Completed</div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-400">#{userStats.currentRank}</div>
              <div className="text-slate-300 text-sm">Current Rank</div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-yellow-400">${userStats.totalEarnings}</div>
              <div className="text-slate-300 text-sm">Total Earnings</div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-400">{userStats.winRate}%</div>
              <div className="text-slate-300 text-sm">Win Rate</div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white/10 backdrop-blur-md border border-white/20">
            <TabsTrigger value="active" className="data-[state=active]:bg-white/20 text-white">
              Active Challenges
            </TabsTrigger>
            <TabsTrigger value="upcoming" className="data-[state=active]:bg-white/20 text-white">
              Upcoming
            </TabsTrigger>
            <TabsTrigger value="completed" className="data-[state=active]:bg-white/20 text-white">
              Completed
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="data-[state=active]:bg-white/20 text-white">
              Leaderboard
            </TabsTrigger>
          </TabsList>

          {/* Active Challenges */}
          <TabsContent value="active" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {challenges
                .filter((challenge) => challenge.status === "active")
                .map((challenge) => (
                  <Card key={challenge.id} className="bg-white/10 backdrop-blur-md border-white/20">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          {getTypeIcon(challenge.type)}
                          <div>
                            <CardTitle className="text-white">{challenge.title}</CardTitle>
                            <CardDescription className="text-slate-300">{challenge.description}</CardDescription>
                          </div>
                        </div>
                        {getStatusBadge(challenge.status)}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-300">Participants</span>
                        <span className="text-white">
                          {challenge.participants}
                          {challenge.maxParticipants && `/${challenge.maxParticipants}`}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-300">Prize Pool</span>
                        <span className="text-yellow-400 font-medium">{challenge.prize}</span>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-300">Difficulty</span>
                        {getDifficultyBadge(challenge.difficulty)}
                      </div>

                      {challenge.progress !== undefined && (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-slate-300">Progress</span>
                            <span className="text-white">{challenge.progress}%</span>
                          </div>
                          <Progress value={challenge.progress} className="h-2" />
                        </div>
                      )}

                      {challenge.userRank && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-300">Your Rank</span>
                          <span className="text-white font-medium">#{challenge.userRank}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-4">
                        <div className="text-sm text-slate-300">
                          <Clock className="h-4 w-4 inline mr-1" />
                          Ends {new Date(challenge.endDate).toLocaleDateString()}
                        </div>
                        {challenge.isParticipating ? (
                          <Badge className="bg-green-500/20 text-green-400">Participating</Badge>
                        ) : (
                          <Button
                            onClick={() => joinChallenge(challenge.id)}
                            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                            size="sm"
                          >
                            Join Challenge
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>

          {/* Upcoming Challenges */}
          <TabsContent value="upcoming" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {challenges
                .filter((challenge) => challenge.status === "upcoming")
                .map((challenge) => (
                  <Card key={challenge.id} className="bg-white/10 backdrop-blur-md border-white/20">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          {getTypeIcon(challenge.type)}
                          <div>
                            <CardTitle className="text-white">{challenge.title}</CardTitle>
                            <CardDescription className="text-slate-300">{challenge.description}</CardDescription>
                          </div>
                        </div>
                        {getStatusBadge(challenge.status)}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-300">Prize Pool</span>
                        <span className="text-yellow-400 font-medium">{challenge.prize}</span>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-300">Difficulty</span>
                        {getDifficultyBadge(challenge.difficulty)}
                      </div>

                      <div className="space-y-2">
                        <div className="text-sm text-slate-300">Requirements:</div>
                        <ul className="text-xs text-slate-400 space-y-1">
                          {challenge.requirements.map((req, index) => (
                            <li key={index}>• {req}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex items-center justify-between pt-4">
                        <div className="text-sm text-slate-300">
                          <Calendar className="h-4 w-4 inline mr-1" />
                          Starts {new Date(challenge.startDate).toLocaleDateString()}
                        </div>
                        <Button
                          onClick={() => joinChallenge(challenge.id)}
                          variant="outline"
                          className="border-white/20 text-white hover:bg-white/10"
                          size="sm"
                        >
                          <Star className="h-4 w-4 mr-2" />
                          Notify Me
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>

          {/* Completed Challenges */}
          <TabsContent value="completed" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {challenges
                .filter((challenge) => challenge.status === "completed")
                .map((challenge) => (
                  <Card key={challenge.id} className="bg-white/10 backdrop-blur-md border-white/20">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          {getTypeIcon(challenge.type)}
                          <div>
                            <CardTitle className="text-white">{challenge.title}</CardTitle>
                            <CardDescription className="text-slate-300">{challenge.description}</CardDescription>
                          </div>
                        </div>
                        {getStatusBadge(challenge.status)}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-300">Total Participants</span>
                        <span className="text-white">{challenge.participants}</span>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-300">Prize Pool</span>
                        <span className="text-yellow-400 font-medium">{challenge.prize}</span>
                      </div>

                      {challenge.userRank && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-300">Your Final Rank</span>
                          <div className="flex items-center gap-2">
                            {getRankIcon(challenge.userRank)}
                            <span className="text-white font-medium">#{challenge.userRank}</span>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-4">
                        <div className="text-sm text-slate-300">
                          Completed {new Date(challenge.endDate).toLocaleDateString()}
                        </div>
                        <Button
                          variant="outline"
                          className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                          size="sm"
                        >
                          View Results
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </TabsContent>

          {/* Leaderboard */}
          <TabsContent value="leaderboard" className="space-y-6">
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-400" />
                  Global Leaderboard
                </CardTitle>
                <CardDescription className="text-slate-300">
                  Top performers across all active challenges
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-white/20">
                      <TableHead className="text-slate-300">Rank</TableHead>
                      <TableHead className="text-slate-300">Trader</TableHead>
                      <TableHead className="text-slate-300">Score</TableHead>
                      <TableHead className="text-slate-300">Return</TableHead>
                      <TableHead className="text-slate-300">Trades</TableHead>
                      <TableHead className="text-slate-300">Accuracy</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leaderboard.map((entry) => (
                      <TableRow key={entry.userId} className="border-white/10">
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">{getRankIcon(entry.rank)}</div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs">
                                {entry.username.slice(0, 2).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-white font-medium">{entry.username}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-white font-medium">{entry.score.toLocaleString()}</TableCell>
                        <TableCell>
                          <div
                            className={`flex items-center gap-1 ${entry.return >= 0 ? "text-green-400" : "text-red-400"}`}
                          >
                            <TrendingUp className="h-4 w-4" />
                            {entry.return >= 0 ? "+" : ""}
                            {entry.return}%
                          </div>
                        </TableCell>
                        <TableCell className="text-white">{entry.trades}</TableCell>
                        <TableCell className="text-white">{entry.accuracy}%</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
