"use client"

import { useState, useEffect } from "react"
import { FluidContainer } from "@/components/fluid-container"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Trophy, Calendar, Users, DollarSign, Clock, Medal, Star, Gift, Target, Zap } from "lucide-react"

interface Competition {
  id: string
  title: string
  description: string
  status: "active" | "upcoming" | "ended"
  startDate: string
  endDate: string
  participants: number
  maxParticipants: number
  prizePool: number
  entryFee: number
  duration: string
  rules: string[]
  prizes: {
    position: string
    reward: string
    percentage: number
  }[]
  leaderboard: {
    rank: number
    trader: {
      name: string
      avatar: string
      badge?: string
    }
    return: number
    trades: number
    winRate: number
  }[]
  category: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
}

export default function CompetitionsClient() {
  const [competitions, setCompetitions] = useState<Competition[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<"active" | "upcoming" | "ended">("active")

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setCompetitions([
        {
          id: "1",
          title: "Monthly Trading Championship",
          description: "Compete with the best traders for the monthly championship title and substantial prizes.",
          status: "active",
          startDate: "2024-01-01",
          endDate: "2024-01-31",
          participants: 234,
          maxParticipants: 500,
          prizePool: 50000,
          entryFee: 100,
          duration: "30 days",
          rules: [
            "Minimum 10 trades required",
            "Maximum position size: 20% of portfolio",
            "No leverage above 3x allowed",
            "Must maintain minimum $1000 balance",
          ],
          prizes: [
            { position: "1st", reward: "$25,000", percentage: 50 },
            { position: "2nd", reward: "$15,000", percentage: 30 },
            { position: "3rd", reward: "$7,500", percentage: 15 },
            { position: "4th-10th", reward: "$2,500", percentage: 5 },
          ],
          leaderboard: [
            {
              rank: 1,
              trader: { name: "Mike Rodriguez", avatar: "/placeholder.svg?height=40&width=40", badge: "Champion" },
              return: 28.7,
              trades: 45,
              winRate: 82.2,
            },
            {
              rank: 2,
              trader: { name: "Alex Chen", avatar: "/placeholder.svg?height=40&width=40", badge: "Elite" },
              return: 24.3,
              trades: 38,
              winRate: 78.9,
            },
            {
              rank: 3,
              trader: { name: "Sarah Johnson", avatar: "/placeholder.svg?height=40&width=40", badge: "Pro" },
              return: 21.8,
              trades: 52,
              winRate: 75.0,
            },
          ],
          category: "General Trading",
          difficulty: "Advanced",
        },
        {
          id: "2",
          title: "DeFi Yield Challenge",
          description: "Maximize your yields in the DeFi ecosystem while managing risk effectively.",
          status: "active",
          startDate: "2024-01-15",
          endDate: "2024-02-15",
          participants: 156,
          maxParticipants: 300,
          prizePool: 25000,
          entryFee: 50,
          duration: "31 days",
          rules: [
            "DeFi protocols only",
            "Minimum 5 different protocols",
            "Risk assessment required",
            "Weekly reporting mandatory",
          ],
          prizes: [
            { position: "1st", reward: "$12,500", percentage: 50 },
            { position: "2nd", reward: "$7,500", percentage: 30 },
            { position: "3rd", reward: "$3,750", percentage: 15 },
            { position: "4th-10th", reward: "$1,250", percentage: 5 },
          ],
          leaderboard: [
            {
              rank: 1,
              trader: { name: "Emma Wilson", avatar: "/placeholder.svg?height=40&width=40", badge: "DeFi Expert" },
              return: 18.5,
              trades: 23,
              winRate: 87.0,
            },
            {
              rank: 2,
              trader: { name: "James Park", avatar: "/placeholder.svg?height=40&width=40", badge: "Analyst" },
              return: 16.2,
              trades: 19,
              winRate: 84.2,
            },
          ],
          category: "DeFi",
          difficulty: "Intermediate",
        },
        {
          id: "3",
          title: "Beginner's Trading Cup",
          description: "Perfect competition for new traders to learn and compete in a safe environment.",
          status: "upcoming",
          startDate: "2024-02-01",
          endDate: "2024-02-14",
          participants: 0,
          maxParticipants: 200,
          prizePool: 10000,
          entryFee: 25,
          duration: "14 days",
          rules: [
            "New traders only (< 6 months experience)",
            "Educational resources provided",
            "Mentorship available",
            "Risk limits enforced",
          ],
          prizes: [
            { position: "1st", reward: "$5,000", percentage: 50 },
            { position: "2nd", reward: "$3,000", percentage: 30 },
            { position: "3rd", reward: "$1,500", percentage: 15 },
            { position: "4th-10th", reward: "$500", percentage: 5 },
          ],
          leaderboard: [],
          category: "Education",
          difficulty: "Beginner",
        },
        {
          id: "4",
          title: "Scalping Masters Tournament",
          description: "High-frequency trading competition for experienced scalpers.",
          status: "ended",
          startDate: "2023-12-01",
          endDate: "2023-12-31",
          participants: 89,
          maxParticipants: 100,
          prizePool: 30000,
          entryFee: 200,
          duration: "31 days",
          rules: [
            "Minimum 100 trades",
            "Maximum hold time: 4 hours",
            "High-frequency strategies only",
            "Advanced traders only",
          ],
          prizes: [
            { position: "1st", reward: "$15,000", percentage: 50 },
            { position: "2nd", reward: "$9,000", percentage: 30 },
            { position: "3rd", reward: "$4,500", percentage: 15 },
            { position: "4th-10th", reward: "$1,500", percentage: 5 },
          ],
          leaderboard: [
            {
              rank: 1,
              trader: {
                name: "Lightning_Trader",
                avatar: "/placeholder.svg?height=40&width=40",
                badge: "Scalping King",
              },
              return: 45.6,
              trades: 234,
              winRate: 68.4,
            },
            {
              rank: 2,
              trader: { name: "Speed_Demon", avatar: "/placeholder.svg?height=40&width=40", badge: "Pro Scalper" },
              return: 38.9,
              trades: 198,
              winRate: 71.2,
            },
          ],
          category: "Scalping",
          difficulty: "Advanced",
        },
      ])
      setLoading(false)
    }, 1000)
  }, [])

  const filteredCompetitions = competitions.filter((comp) => comp.status === activeTab)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500"
      case "upcoming":
        return "bg-blue-500"
      case "ended":
        return "bg-gray-500"
      default:
        return "bg-gray-500"
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800"
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800"
      case "Advanced":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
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
              <div className="space-y-6">
                {[...Array(3)].map((_, i) => (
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Trading Competitions</h1>
            <p className="text-gray-600">Compete with traders worldwide, win prizes, and prove your trading skills</p>
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-lg w-fit">
            {[
              { key: "active", label: "Active", icon: <Zap className="h-4 w-4" /> },
              { key: "upcoming", label: "Upcoming", icon: <Calendar className="h-4 w-4" /> },
              { key: "ended", label: "Ended", icon: <Trophy className="h-4 w-4" /> },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.key ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {filteredCompetitions.map((competition) => (
                <Card key={competition.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-xl font-bold text-gray-900">{competition.title}</h3>
                          <div className={`w-3 h-3 rounded-full ${getStatusColor(competition.status)}`}></div>
                        </div>
                        <p className="text-gray-600 mb-3">{competition.description}</p>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline">{competition.category}</Badge>
                          <Badge className={getDifficultyColor(competition.difficulty)}>{competition.difficulty}</Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">
                          ${competition.prizePool.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-500">Prize Pool</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Competition Stats */}
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center">
                          <div className="flex items-center justify-center mb-2">
                            <Users className="h-5 w-5 text-blue-600 mr-1" />
                            <span className="text-lg font-semibold">
                              {competition.participants}/{competition.maxParticipants}
                            </span>
                          </div>
                          <p className="text-sm text-gray-500">Participants</p>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center mb-2">
                            <DollarSign className="h-5 w-5 text-green-600 mr-1" />
                            <span className="text-lg font-semibold">${competition.entryFee}</span>
                          </div>
                          <p className="text-sm text-gray-500">Entry Fee</p>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center mb-2">
                            <Clock className="h-5 w-5 text-purple-600 mr-1" />
                            <span className="text-lg font-semibold">{competition.duration}</span>
                          </div>
                          <p className="text-sm text-gray-500">Duration</p>
                        </div>
                      </div>

                      {/* Progress Bar for Active Competitions */}
                      {competition.status === "active" && (
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span>Competition Progress</span>
                            <span>
                              {Math.round((competition.participants / competition.maxParticipants) * 100)}% Full
                            </span>
                          </div>
                          <Progress value={(competition.participants / competition.maxParticipants) * 100} />
                        </div>
                      )}

                      {/* Leaderboard Preview */}
                      {competition.leaderboard.length > 0 && (
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                            <Medal className="h-4 w-4 mr-2" />
                            Current Leaderboard
                          </h4>
                          <div className="space-y-2">
                            {competition.leaderboard.slice(0, 3).map((entry) => (
                              <div key={entry.rank} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-sm font-bold">
                                  {entry.rank}
                                </div>
                                <Avatar className="h-8 w-8">
                                  <AvatarImage
                                    src={entry.trader.avatar || "/placeholder.svg"}
                                    alt={entry.trader.name}
                                  />
                                  <AvatarFallback>{entry.trader.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2">
                                    <span className="font-medium text-gray-900">{entry.trader.name}</span>
                                    {entry.trader.badge && (
                                      <Badge variant="secondary" className="text-xs">
                                        {entry.trader.badge}
                                      </Badge>
                                    )}
                                  </div>
                                  <div className="text-xs text-gray-500">
                                    {entry.trades} trades • {entry.winRate}% win rate
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="font-bold text-green-600">+{entry.return}%</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Prize Distribution */}
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                          <Gift className="h-4 w-4 mr-2" />
                          Prize Distribution
                        </h4>
                        <div className="grid grid-cols-2 gap-3">
                          {competition.prizes.map((prize, index) => (
                            <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                              <span className="text-sm font-medium">{prize.position}</span>
                              <span className="text-sm font-bold text-green-600">{prize.reward}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Action Button */}
                      <div className="pt-4">
                        {competition.status === "active" && (
                          <Button className="w-full">
                            <Target className="h-4 w-4 mr-2" />
                            Join Competition
                          </Button>
                        )}
                        {competition.status === "upcoming" && (
                          <Button variant="outline" className="w-full">
                            <Calendar className="h-4 w-4 mr-2" />
                            Register Interest
                          </Button>
                        )}
                        {competition.status === "ended" && (
                          <Button variant="outline" className="w-full">
                            <Trophy className="h-4 w-4 mr-2" />
                            View Results
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Competition Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Trophy className="h-5 w-5 mr-2" />
                    Competition Stats
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Active Competitions</span>
                      <span className="font-semibold">2</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total Participants</span>
                      <span className="font-semibold">390</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total Prize Pool</span>
                      <span className="font-semibold">$75,000</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Avg. Monthly Return</span>
                      <span className="font-semibold text-green-600">+15.2%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Winners */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Star className="h-5 w-5 mr-2" />
                    Recent Winners
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { name: "Lightning_Trader", competition: "Scalping Masters", prize: "$15,000" },
                      { name: "DeFi_King", competition: "Yield Challenge", prize: "$8,500" },
                      { name: "Crypto_Wizard", competition: "Weekly Sprint", prize: "$2,000" },
                    ].map((winner, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-bold">
                          <Trophy className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{winner.name}</p>
                          <p className="text-xs text-gray-500">{winner.competition}</p>
                        </div>
                        <div className="text-sm font-bold text-green-600">{winner.prize}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* How to Participate */}
              <Card>
                <CardHeader>
                  <CardTitle>How to Participate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm text-gray-600">
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>Choose a competition that matches your skill level</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>Pay the entry fee and register</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>Trade according to competition rules</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>Monitor your ranking on the leaderboard</p>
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
