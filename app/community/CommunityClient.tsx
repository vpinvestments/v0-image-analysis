"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { FluidContainer } from "@/components/fluid-container"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Users,
  MessageSquare,
  TrendingUp,
  Trophy,
  Calendar,
  Award,
  UserPlus2,
  Target,
  Heart,
  MessageCircle,
  Share2,
  Eye,
  Clock,
  Star,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"

interface CommunityStats {
  totalMembers: number
  activePosts: number
  activeTraders: number
  liveCompetitions: number
}

interface ActivityItem {
  id: string
  type: "post" | "trade" | "competition" | "event"
  user: {
    name: string
    avatar: string
    badge?: string
  }
  content: string
  timestamp: string
  engagement: {
    likes: number
    comments: number
    shares: number
    views: number
  }
  category?: string
}

interface QuickLink {
  title: string
  description: string
  href: string
  icon: React.ReactNode
  color: string
  stats?: string
}

export default function CommunityClient() {
  const [stats, setStats] = useState<CommunityStats>({
    totalMembers: 0,
    activePosts: 0,
    activeTraders: 0,
    liveCompetitions: 0,
  })
  const [activities, setActivities] = useState<ActivityItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setStats({
        totalMembers: 15847,
        activePosts: 2341,
        activeTraders: 892,
        liveCompetitions: 7,
      })

      setActivities([
        {
          id: "1",
          type: "post",
          user: {
            name: "Alex Chen",
            avatar: "/placeholder.svg?height=40&width=40",
            badge: "Pro Trader",
          },
          content:
            "Just shared my analysis on BTC's potential breakout above $45K. The volume profile suggests strong support at current levels.",
          timestamp: "2 minutes ago",
          engagement: { likes: 24, comments: 8, shares: 3, views: 156 },
          category: "Technical Analysis",
        },
        {
          id: "2",
          type: "trade",
          user: {
            name: "Sarah Johnson",
            avatar: "/placeholder.svg?height=40&width=40",
            badge: "Elite",
          },
          content: "Closed my ETH long position with +12.5% profit. Risk management is key in this volatile market!",
          timestamp: "15 minutes ago",
          engagement: { likes: 67, comments: 15, shares: 8, views: 234 },
          category: "Trading",
        },
        {
          id: "3",
          type: "competition",
          user: {
            name: "Mike Rodriguez",
            avatar: "/placeholder.svg?height=40&width=40",
            badge: "Champion",
          },
          content:
            "Leading the monthly trading competition with 28.7% returns! Still 10 days to go. Who's challenging me?",
          timestamp: "1 hour ago",
          engagement: { likes: 89, comments: 23, shares: 12, views: 445 },
          category: "Competition",
        },
        {
          id: "4",
          type: "event",
          user: {
            name: "Dr. Emma Wilson",
            avatar: "/placeholder.svg?height=40&width=40",
            badge: "Expert",
          },
          content:
            "Reminder: DeFi masterclass starts in 30 minutes! We'll cover yield farming strategies and risk assessment.",
          timestamp: "2 hours ago",
          engagement: { likes: 45, comments: 12, shares: 18, views: 289 },
          category: "Education",
        },
        {
          id: "5",
          type: "post",
          user: {
            name: "James Park",
            avatar: "/placeholder.svg?height=40&width=40",
            badge: "Analyst",
          },
          content:
            "Market sentiment analysis: Fear & Greed Index at 72 (Greed). Historical data shows this often precedes corrections.",
          timestamp: "3 hours ago",
          engagement: { likes: 156, comments: 34, shares: 22, views: 678 },
          category: "Market Analysis",
        },
      ])

      setLoading(false)
    }, 1000)
  }, [])

  const quickLinks: QuickLink[] = [
    {
      title: "Trading Forums",
      description: "Join discussions on market trends, strategies, and analysis",
      href: "/community/forums",
      icon: <MessageSquare className="h-6 w-6" />,
      color: "bg-blue-500",
      stats: "2,341 active posts",
    },
    {
      title: "Social Trading",
      description: "Follow top traders and copy their successful strategies",
      href: "/community/social-trading",
      icon: <TrendingUp className="h-6 w-6" />,
      color: "bg-green-500",
      stats: "892 active traders",
    },
    {
      title: "Competitions",
      description: "Participate in trading contests and win prizes",
      href: "/community/competitions",
      icon: <Trophy className="h-6 w-6" />,
      color: "bg-yellow-500",
      stats: "7 live competitions",
    },
    {
      title: "Events & Webinars",
      description: "Attend live educational sessions and expert talks",
      href: "/community/events",
      icon: <Calendar className="h-6 w-6" />,
      color: "bg-purple-500",
      stats: "Next event in 2 hours",
    },
    {
      title: "Leaderboards",
      description: "See top performers and track your ranking",
      href: "/community/leaderboards",
      icon: <Award className="h-6 w-6" />,
      color: "bg-orange-500",
      stats: "Updated hourly",
    },
    {
      title: "Referral Program",
      description: "Earn rewards by inviting friends to join",
      href: "/community/referrals",
      icon: <UserPlus2 className="h-6 w-6" />,
      color: "bg-pink-500",
      stats: "Up to 30% commission",
    },
    {
      title: "Challenges",
      description: "Complete community challenges and earn badges",
      href: "/community/challenges",
      icon: <Target className="h-6 w-6" />,
      color: "bg-indigo-500",
      stats: "5 active challenges",
    },
  ]

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "post":
        return <MessageSquare className="h-4 w-4" />
      case "trade":
        return <TrendingUp className="h-4 w-4" />
      case "competition":
        return <Trophy className="h-4 w-4" />
      case "event":
        return <Calendar className="h-4 w-4" />
      default:
        return <MessageSquare className="h-4 w-4" />
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case "post":
        return "text-blue-600"
      case "trade":
        return "text-green-600"
      case "competition":
        return "text-yellow-600"
      case "event":
        return "text-purple-600"
      default:
        return "text-gray-600"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <FluidContainer>
          <div className="py-8">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-64 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-96 mb-8"></div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="h-8 bg-gray-200 rounded w-16 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-24"></div>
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Community Hub</h1>
            <p className="text-gray-600">
              Connect with fellow traders, share insights, and grow your knowledge together
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Users className="h-8 w-8 text-blue-600 mr-3" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalMembers.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Total Members</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <MessageSquare className="h-8 w-8 text-green-600 mr-3" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stats.activePosts.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Active Posts</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <TrendingUp className="h-8 w-8 text-purple-600 mr-3" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stats.activeTraders.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">Active Traders</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Trophy className="h-8 w-8 text-yellow-600 mr-3" />
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stats.liveCompetitions}</p>
                    <p className="text-sm text-gray-600">Live Competitions</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content - Activity Feed */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Star className="h-5 w-5 mr-2" />
                    Community Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {activities.map((activity) => (
                      <div key={activity.id} className="border-b border-gray-100 pb-6 last:border-b-0">
                        <div className="flex items-start space-x-3">
                          <Avatar>
                            <AvatarImage src={activity.user.avatar || "/placeholder.svg"} alt={activity.user.name} />
                            <AvatarFallback>{activity.user.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2 mb-1">
                              <p className="font-semibold text-gray-900">{activity.user.name}</p>
                              {activity.user.badge && (
                                <Badge variant="secondary" className="text-xs">
                                  {activity.user.badge}
                                </Badge>
                              )}
                              <div className={`flex items-center ${getActivityColor(activity.type)}`}>
                                {getActivityIcon(activity.type)}
                              </div>
                              <span className="text-xs text-gray-500 flex items-center">
                                <Clock className="h-3 w-3 mr-1" />
                                {activity.timestamp}
                              </span>
                            </div>
                            {activity.category && (
                              <Badge variant="outline" className="text-xs mb-2">
                                {activity.category}
                              </Badge>
                            )}
                            <p className="text-gray-700 mb-3">{activity.content}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <button className="flex items-center space-x-1 hover:text-red-600 transition-colors">
                                <Heart className="h-4 w-4" />
                                <span>{activity.engagement.likes}</span>
                              </button>
                              <button className="flex items-center space-x-1 hover:text-blue-600 transition-colors">
                                <MessageCircle className="h-4 w-4" />
                                <span>{activity.engagement.comments}</span>
                              </button>
                              <button className="flex items-center space-x-1 hover:text-green-600 transition-colors">
                                <Share2 className="h-4 w-4" />
                                <span>{activity.engagement.shares}</span>
                              </button>
                              <div className="flex items-center space-x-1">
                                <Eye className="h-4 w-4" />
                                <span>{activity.engagement.views}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 text-center">
                    <Button variant="outline">Load More Activity</Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar - Quick Links */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Quick Access</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {quickLinks.map((link, index) => (
                      <Link key={index} href={link.href}>
                        <div className="flex items-center p-3 rounded-lg border hover:bg-gray-50 transition-colors group">
                          <div className={`${link.color} p-2 rounded-lg mr-3`}>
                            <div className="text-white">{link.icon}</div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                              {link.title}
                            </p>
                            <p className="text-xs text-gray-500 truncate">{link.stats}</p>
                          </div>
                          <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Community Guidelines</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm text-gray-600">
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>Be respectful and professional in all interactions</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>Share knowledge and help fellow community members</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>No spam, promotional content, or financial advice</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>Report inappropriate content to moderators</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full mt-4">
                    Read Full Guidelines
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </FluidContainer>
    </div>
  )
}
