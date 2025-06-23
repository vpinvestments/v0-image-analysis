"use client"

import { useState, useEffect } from "react"
import { FluidContainer } from "@/components/fluid-container"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import {
  MessageSquare,
  Users,
  Clock,
  Search,
  TrendingUp,
  Pin,
  Eye,
  ThumbsUp,
  MessageCircle,
  Filter,
  Plus,
} from "lucide-react"

interface ForumCategory {
  id: string
  name: string
  description: string
  topics: number
  posts: number
  lastActivity: string
  color: string
}

interface ForumPost {
  id: string
  title: string
  content: string
  author: {
    name: string
    avatar: string
    badge?: string
  }
  category: string
  timestamp: string
  replies: number
  views: number
  likes: number
  isPinned: boolean
  isHot: boolean
  tags: string[]
}

export default function ForumsClient() {
  const [categories] = useState<ForumCategory[]>([
    {
      id: "general",
      name: "General Discussion",
      description: "General crypto and trading discussions",
      topics: 1247,
      posts: 8934,
      lastActivity: "2 minutes ago",
      color: "bg-blue-500",
    },
    {
      id: "technical",
      name: "Technical Analysis",
      description: "Chart analysis, indicators, and trading strategies",
      topics: 892,
      posts: 5621,
      lastActivity: "5 minutes ago",
      color: "bg-green-500",
    },
    {
      id: "altcoins",
      name: "Altcoins",
      description: "Discussion about alternative cryptocurrencies",
      topics: 634,
      posts: 3847,
      lastActivity: "12 minutes ago",
      color: "bg-purple-500",
    },
    {
      id: "defi",
      name: "DeFi & Yield Farming",
      description: "Decentralized finance protocols and strategies",
      topics: 423,
      posts: 2156,
      lastActivity: "18 minutes ago",
      color: "bg-yellow-500",
    },
    {
      id: "news",
      name: "News & Events",
      description: "Latest crypto news and market events",
      topics: 756,
      posts: 4329,
      lastActivity: "1 hour ago",
      color: "bg-red-500",
    },
    {
      id: "beginners",
      name: "Beginners Corner",
      description: "Questions and guidance for new traders",
      topics: 567,
      posts: 3892,
      lastActivity: "25 minutes ago",
      color: "bg-orange-500",
    },
  ])

  const [posts, setPosts] = useState<ForumPost[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setPosts([
        {
          id: "1",
          title: "Bitcoin Technical Analysis: Bullish Pennant Formation Spotted",
          content:
            "I've been analyzing BTC's price action over the past few weeks and noticed a clear bullish pennant formation. The volume profile suggests...",
          author: {
            name: "CryptoAnalyst_Pro",
            avatar: "/placeholder.svg?height=40&width=40",
            badge: "Expert",
          },
          category: "Technical Analysis",
          timestamp: "2 minutes ago",
          replies: 23,
          views: 456,
          likes: 67,
          isPinned: true,
          isHot: true,
          tags: ["BTC", "Technical Analysis", "Bullish"],
        },
        {
          id: "2",
          title: "DeFi Yield Farming Strategy: 15% APY with Low Risk",
          content:
            "Found an interesting yield farming opportunity on Compound Finance. Here's my detailed analysis of the risk/reward ratio...",
          author: {
            name: "DeFiMaster",
            avatar: "/placeholder.svg?height=40&width=40",
            badge: "Pro",
          },
          category: "DeFi & Yield Farming",
          timestamp: "15 minutes ago",
          replies: 18,
          views: 234,
          likes: 45,
          isPinned: false,
          isHot: true,
          tags: ["DeFi", "Yield Farming", "Compound"],
        },
        {
          id: "3",
          title: "Ethereum 2.0 Staking: Complete Guide for Beginners",
          content:
            "With the recent updates to Ethereum staking, I thought I'd share a comprehensive guide for those looking to start staking ETH...",
          author: {
            name: "ETH_Validator",
            avatar: "/placeholder.svg?height=40&width=40",
            badge: "Validator",
          },
          category: "Beginners Corner",
          timestamp: "1 hour ago",
          replies: 34,
          views: 789,
          likes: 89,
          isPinned: false,
          isHot: false,
          tags: ["ETH", "Staking", "Guide"],
        },
        {
          id: "4",
          title: "Market Update: Fed Decision Impact on Crypto Markets",
          content:
            "The recent Federal Reserve decision has significant implications for crypto markets. Let's discuss the potential outcomes...",
          author: {
            name: "MarketWatcher",
            avatar: "/placeholder.svg?height=40&width=40",
            badge: "Analyst",
          },
          category: "News & Events",
          timestamp: "2 hours ago",
          replies: 56,
          views: 1234,
          likes: 123,
          isPinned: false,
          isHot: true,
          tags: ["Fed", "Market Analysis", "News"],
        },
        {
          id: "5",
          title: "Solana vs Ethereum: Performance Comparison 2024",
          content:
            "I've been comparing the performance metrics of Solana and Ethereum throughout 2024. Here are my findings...",
          author: {
            name: "BlockchainDev",
            avatar: "/placeholder.svg?height=40&width=40",
            badge: "Developer",
          },
          category: "Altcoins",
          timestamp: "3 hours ago",
          replies: 42,
          views: 567,
          likes: 78,
          isPinned: false,
          isHot: false,
          tags: ["SOL", "ETH", "Comparison"],
        },
      ])
      setLoading(false)
    }, 1000)
  }, [])

  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <FluidContainer>
          <div className="py-8">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-96 mb-8"></div>
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-3 space-y-6">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="bg-white p-6 rounded-lg shadow-sm">
                      <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                      <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Trading Forums</h1>
            <p className="text-gray-600">Join discussions, share insights, and learn from the community</p>
          </div>

          {/* Search and Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search discussions, topics, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Topic
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Forum Posts */}
              <div className="space-y-4">
                {filteredPosts.map((post) => (
                  <Card key={post.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Avatar>
                          <AvatarImage src={post.author.avatar || "/placeholder.svg"} alt={post.author.name} />
                          <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-2">
                            {post.isPinned && <Pin className="h-4 w-4 text-blue-600" />}
                            {post.isHot && <TrendingUp className="h-4 w-4 text-red-500" />}
                            <h3 className="font-semibold text-gray-900 hover:text-blue-600 cursor-pointer">
                              {post.title}
                            </h3>
                          </div>
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="font-medium text-gray-700">{post.author.name}</span>
                            {post.author.badge && (
                              <Badge variant="secondary" className="text-xs">
                                {post.author.badge}
                              </Badge>
                            )}
                            <Badge variant="outline" className="text-xs">
                              {post.category}
                            </Badge>
                            <span className="text-xs text-gray-500 flex items-center">
                              <Clock className="h-3 w-3 mr-1" />
                              {post.timestamp}
                            </span>
                          </div>
                          <p className="text-gray-600 mb-3 line-clamp-2">{post.content}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <div className="flex items-center space-x-1">
                                <MessageCircle className="h-4 w-4" />
                                <span>{post.replies}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Eye className="h-4 w-4" />
                                <span>{post.views}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <ThumbsUp className="h-4 w-4" />
                                <span>{post.likes}</span>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {post.tags.map((tag, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  #{tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Load More */}
              <div className="mt-8 text-center">
                <Button variant="outline">Load More Discussions</Button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Categories */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageSquare className="h-5 w-5 mr-2" />
                    Categories
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {categories.map((category) => (
                      <div
                        key={category.id}
                        className="flex items-center p-3 rounded-lg border hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        <div className={`${category.color} w-3 h-3 rounded-full mr-3`}></div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 text-sm">{category.name}</p>
                          <p className="text-xs text-gray-500">{category.topics} topics</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Forum Stats */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Forum Stats
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total Topics</span>
                      <span className="font-semibold">4,519</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Total Posts</span>
                      <span className="font-semibold">28,779</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Active Members</span>
                      <span className="font-semibold">1,247</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Online Now</span>
                      <span className="font-semibold text-green-600">89</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Popular Tags */}
              <Card>
                <CardHeader>
                  <CardTitle>Popular Tags</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {["BTC", "ETH", "DeFi", "Technical Analysis", "Altcoins", "Trading", "News", "Staking"].map(
                      (tag) => (
                        <Badge key={tag} variant="outline" className="cursor-pointer hover:bg-blue-50">
                          #{tag}
                        </Badge>
                      ),
                    )}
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
