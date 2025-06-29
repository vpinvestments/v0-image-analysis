"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Trophy, Users, Calendar, TrendingUp, Award, Target } from "lucide-react"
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
  requirements: string[]
  progress?: number
  userRank?: number
  totalParticipants?: number
}

interface LeaderboardEntry {
  rank: number
  userId: string
  username: string
  score: number
  return: number
  trades: number
}

export default function ChallengesClient() {
  const { user } = useAuth()
  const [challenges, setChallenges] = useState<Challenge[]>([])
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("active")

  useEffect(() => {
    fetchChallenges()
    fetchLeaderboard()
  }, [])

  const fetchChallenges = async () => {
    try {
      // Mock data for now - replace with actual API call
      const mockChallenges: Challenge[] = [
        {
          id: "1",
          title: "Monthly Portfolio Challenge",
          description: "Achieve the highest portfolio return this month",
          type: "portfolio",
          status: "active",
          startDate: "2024-01-01",
          endDate: "2024-01-31",
          participants: 156,
          maxParticipants: 200,
          prize: "$1,000 + Premium Features",
          requirements: ["Minimum $1,000 portfolio", "At least 5 trades"],
          progress: 65,
          userRank: 23,
          totalParticipants: 156,
        },
        {
          id: "2",
          title: "Crypto Trading Sprint",
          description: "7-day intensive crypto trading challenge",
          type: "trading",
          status: "active",
          startDate: "2024-01-15",
          endDate: "2024-01-22",
          participants: 89,
          maxParticipants: 100,
          prize: "$500 + Trading Credits",
          requirements: ["Crypto trading experience", "Minimum 10 trades"],
          progress: 45,
          userRank: 12,
          totalParticipants: 89,
        },
        {
          id: "3",
          title: "Market Prediction Contest",
          description: "Predict next week's market movements",
          type: "prediction",
          status: "upcoming",
          startDate: "2024-02-01",
          endDate: "2024-02-07",
          participants: 0,
          maxParticipants: 150,
          prize: "$300 + Analysis Tools",
          requirements: ["Market analysis knowledge", "Detailed predictions"],
          progress: 0,
        },
      ]
      setChallenges(mockChallenges)
    } catch (error) {
      console.error("Error fetching challenges:", error)
    }
  }

  const fetchLeaderboard = async () => {
    try {
      // Mock data for now - replace with actual API call
      const mockLeaderboard: LeaderboardEntry[] = [
        { rank: 1, userId: "1", username: "CryptoKing", score: 2450, return: 23.5, trades: 45 },
        { rank: 2, userId: "2", username: "TradeMaster", score: 2380, return: 21.2, trades: 38 },
        { rank: 3, userId: "3", username: "PortfolioGuru", score: 2290, return: 19.8, trades: 42 },
        { rank: 4, userId: "4", username: "MarketWiz", score: 2150, return: 18.3, trades: 35 },
        { rank: 5, userId: "5", username: "InvestPro", score: 2080, return: 17.1, trades: 40 },
      ]
      setLeaderboard(mockLeaderboard)
    } catch (error) {
      console.error("Error fetching leaderboard:", error)
    } finally {
      setLoading(false)
    }
  }

  const joinChallenge = async (challengeId: string) => {
    try {
      // API call to join challenge
      console.log("Joining challenge:", challengeId)
      // Update local state
      setChallenges((prev) =>
        prev.map((challenge) =>
          challenge.id === challengeId ? { ...challenge, participants: challenge.participants + 1 } : challenge,
        ),
      )
    } catch (error) {
      console.error("Error joining challenge:", error)
    }
  }

  const getStatusColor = (status: string) => {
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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "portfolio":
        return <TrendingUp className="h-5 w-5" />
      case "trading":
        return <Target className="h-5 w-5" />
      case "prediction":
        return <Award className="h-5 w-5" />
      default:
        return <Trophy className="h-5 w-5" />
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-slate-800 border-slate-700">
          <TabsTrigger value="active" className="text-white data-[state=active]:bg-blue-600">
            Active Challenges
          </TabsTrigger>
          <TabsTrigger value="upcoming" className="text-white data-[state=active]:bg-blue-600">
            Upcoming
          </TabsTrigger>
          <TabsTrigger value="completed" className="text-white data-[state=active]:bg-blue-600">
            Completed
          </TabsTrigger>
          <TabsTrigger value="leaderboard" className="text-white data-[state=active]:bg-blue-600">
            Leaderboard
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {challenges
              .filter((c) => c.status === "active")
              .map((challenge) => (
                <Card key={challenge.id} className="glass-card border-slate-700">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {getTypeIcon(challenge.type)}
                        <CardTitle className="text-white">{challenge.title}</CardTitle>
                      </div>
                      <Badge className={`${getStatusColor(challenge.status)} text-white`}>{challenge.status}</Badge>
                    </div>
                    <CardDescription className="text-gray-300">{challenge.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>
                          {challenge.participants}/{challenge.maxParticipants || "∞"}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>Ends {new Date(challenge.endDate).toLocaleDateString()}</span>
                      </div>
                    </div>

                    {challenge.progress !== undefined && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Progress</span>
                          <span className="text-white">{challenge.progress}%</span>
                        </div>
                        <Progress value={challenge.progress} className="h-2" />
                      </div>
                    )}

                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-white">Prize</h4>
                      <p className="text-sm text-green-400">{challenge.prize}</p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-white">Requirements</h4>
                      <ul className="text-xs text-gray-400 space-y-1">
                        {challenge.requirements.map((req, index) => (
                          <li key={index}>• {req}</li>
                        ))}
                      </ul>
                    </div>

                    {challenge.userRank && (
                      <div className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
                        <span className="text-sm text-gray-400">Your Rank</span>
                        <span className="text-lg font-bold text-yellow-400">#{challenge.userRank}</span>
                      </div>
                    )}

                    <Button
                      onClick={() => joinChallenge(challenge.id)}
                      className="w-full glass-button"
                      disabled={challenge.participants >= (challenge.maxParticipants || Number.POSITIVE_INFINITY)}
                    >
                      {challenge.userRank ? "View Details" : "Join Challenge"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {challenges
              .filter((c) => c.status === "upcoming")
              .map((challenge) => (
                <Card key={challenge.id} className="glass-card border-slate-700">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        {getTypeIcon(challenge.type)}
                        <CardTitle className="text-white">{challenge.title}</CardTitle>
                      </div>
                      <Badge className={`${getStatusColor(challenge.status)} text-white`}>{challenge.status}</Badge>
                    </div>
                    <CardDescription className="text-gray-300">{challenge.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>Starts {new Date(challenge.startDate).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-white">Prize</h4>
                      <p className="text-sm text-green-400">{challenge.prize}</p>
                    </div>

                    <Button className="w-full glass-button" disabled>
                      Coming Soon
                    </Button>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-6">
          <div className="text-center py-12">
            <Trophy className="h-16 w-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No Completed Challenges</h3>
            <p className="text-gray-400">Check back later for completed challenge results.</p>
          </div>
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-6">
          <Card className="glass-card border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center space-x-2">
                <Trophy className="h-6 w-6 text-yellow-500" />
                <span>Global Leaderboard</span>
              </CardTitle>
              <CardDescription className="text-gray-300">Top performers across all active challenges</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {leaderboard.map((entry) => (
                  <div key={entry.userId} className="flex items-center justify-between p-4 bg-slate-800 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          entry.rank === 1
                            ? "bg-yellow-500 text-black"
                            : entry.rank === 2
                              ? "bg-gray-400 text-black"
                              : entry.rank === 3
                                ? "bg-amber-600 text-black"
                                : "bg-slate-600 text-white"
                        }`}
                      >
                        {entry.rank}
                      </div>
                      <div>
                        <p className="font-medium text-white">{entry.username}</p>
                        <p className="text-sm text-gray-400">{entry.trades} trades</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-400">+{entry.return}%</p>
                      <p className="text-sm text-gray-400">{entry.score} pts</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
