"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { MessageSquare, Plus, Search, Pin, Eye, ThumbsUp, MessageCircle } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

interface ForumPost {
  id: string
  title: string
  content: string
  author: {
    id: string
    name: string
    avatar?: string
    badges: string[]
  }
  category: string
  createdAt: string
  updatedAt: string
  likes: number
  replies: number
  views: number
  isPinned: boolean
  tags: string[]
}

interface ForumCategory {
  id: string
  name: string
  description: string
  icon: string
  postCount: number
  lastPost?: {
    title: string
    author: string
    timestamp: string
  }
}

export default function ForumsClient() {
  const { user, isAuthenticated } = useAuth()
  const [posts, setPosts] = useState<ForumPost[]>([])
  const [categories, setCategories] = useState<ForumCategory[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("recent")
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [newPost, setNewPost] = useState({
    title: "",
    content: "",
    category: "",
    tags: "",
  })

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockCategories: ForumCategory[] = [
      {
        id: "general",
        name: "General Discussion",
        description: "General crypto and investment discussions",
        icon: "💬",
        postCount: 1247,
        lastPost: {
          title: "Welcome to VP Investments Community!",
          author: "Admin",
          timestamp: "2 hours ago",
        },
      },
      {
        id: "trading",
        name: "Trading Strategies",
        description: "Share and discuss trading strategies",
        icon: "📈",
        postCount: 892,
        lastPost: {
          title: "DCA vs Lump Sum Investment",
          author: "CryptoTrader",
          timestamp: "1 hour ago",
        },
      },
      {
        id: "analysis",
        name: "Market Analysis",
        description: "Technical and fundamental analysis",
        icon: "📊",
        postCount: 634,
        lastPost: {
          title: "Bitcoin Weekly Analysis",
          author: "AnalystPro",
          timestamp: "3 hours ago",
        },
      },
      {
        id: "news",
        name: "Crypto News",
        description: "Latest cryptocurrency news and updates",
        icon: "📰",
        postCount: 445,
        lastPost: {
          title: "SEC Approves New Bitcoin ETF",
          author: "NewsBot",
          timestamp: "30 minutes ago",
        },
      },
      {
        id: "support",
        name: "Platform Support",
        description: "Get help with VP Investments platform",
        icon: "🛠️",
        postCount: 234,
        lastPost: {
          title: "How to connect exchange API?",
          author: "NewUser123",
          timestamp: "4 hours ago",
        },
      },
    ]

    const mockPosts: ForumPost[] = [
      {
        id: "1",
        title: "Bitcoin Price Prediction for 2024",
        content: "What are your thoughts on Bitcoin reaching $100k in 2024? I've been analyzing the charts and...",
        author: {
          id: "1",
          name: "CryptoAnalyst",
          avatar: "/placeholder.svg?height=40&width=40",
          badges: ["Expert", "Verified"],
        },
        category: "analysis",
        createdAt: "2024-01-15T10:30:00Z",
        updatedAt: "2024-01-15T10:30:00Z",
        likes: 45,
        replies: 23,
        views: 1250,
        isPinned: true,
        tags: ["bitcoin", "prediction", "analysis"],
      },
      {
        id: "2",
        title: "Best DeFi Protocols for Yield Farming",
        content: "I've been researching different DeFi protocols for yield farming. Here are my top picks...",
        author: {
          id: "2",
          name: "DeFiMaster",
          avatar: "/placeholder.svg?height=40&width=40",
          badges: ["Pro Trader"],
        },
        category: "trading",
        createdAt: "2024-01-15T09:15:00Z",
        updatedAt: "2024-01-15T09:15:00Z",
        likes: 32,
        replies: 18,
        views: 890,
        isPinned: false,
        tags: ["defi", "yield-farming", "protocols"],
      },
      {
        id: "3",
        title: "How to Set Up Your First Crypto Portfolio",
        content: "New to crypto investing? Here's a comprehensive guide on setting up your first portfolio...",
        author: {
          id: "3",
          name: "InvestmentGuru",
          avatar: "/placeholder.svg?height=40&width=40",
          badges: ["Mentor", "Top Contributor"],
        },
        category: "general",
        createdAt: "2024-01-15T08:45:00Z",
        updatedAt: "2024-01-15T08:45:00Z",
        likes: 67,
        replies: 34,
        views: 2100,
        isPinned: false,
        tags: ["beginner", "portfolio", "guide"],
      },
    ]

    setCategories(mockCategories)
    setPosts(mockPosts)
    setLoading(false)
  }, [])

  const handleCreatePost = async () => {
    if (!isAuthenticated || !newPost.title || !newPost.content) return

    const post: ForumPost = {
      id: Date.now().toString(),
      title: newPost.title,
      content: newPost.content,
      author: {
        id: user?.id || "",
        name: user?.name || "Anonymous",
        avatar: user?.avatar,
        badges: user?.badges || [],
      },
      category: newPost.category || "general",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      likes: 0,
      replies: 0,
      views: 0,
      isPinned: false,
      tags: newPost.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    }

    setPosts((prev) => [post, ...prev])
    setNewPost({ title: "", content: "", category: "", tags: "" })
    setIsCreatePostOpen(false)
  }

  const filteredPosts = posts.filter((post) => {
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const sortedPosts = [...filteredPosts].sort((a, b) => {
    switch (sortBy) {
      case "popular":
        return b.likes - a.likes
      case "replies":
        return b.replies - a.replies
      case "views":
        return b.views - a.views
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    }
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="container mx-auto px-4">
          <div className="animate-pulse space-y-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 dark:bg-gray-700 rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Community Forums</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Join discussions on trading strategies, market analysis, and cryptocurrency insights
          </p>
        </div>

        {/* Categories Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {categories.map((category) => (
            <Card
              key={category.id}
              className="hover:shadow-lg transition-shadow cursor-pointer bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-xl dark:hover:shadow-gray-700/20"
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">{category.icon}</span>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{category.name}</h3>
                  </div>
                  <Badge variant="secondary" className="dark:bg-gray-700 dark:text-gray-300">
                    {category.postCount}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{category.description}</p>
                {category.lastPost && (
                  <div className="text-xs text-gray-500 dark:text-gray-500">
                    <div className="font-medium">{category.lastPost.title}</div>
                    <div>
                      by {category.lastPost.author} • {category.lastPost.timestamp}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Forum Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-48 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.icon} {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full sm:w-48 dark:bg-gray-800 dark:border-gray-700">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
              <SelectItem value="recent">Most Recent</SelectItem>
              <SelectItem value="popular">Most Popular</SelectItem>
              <SelectItem value="replies">Most Replies</SelectItem>
              <SelectItem value="views">Most Views</SelectItem>
            </SelectContent>
          </Select>
          <Dialog open={isCreatePostOpen} onOpenChange={setIsCreatePostOpen}>
            <DialogTrigger asChild>
              <Button className="whitespace-nowrap">
                <Plus className="h-4 w-4 mr-2" />
                New Post
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <DialogHeader>
                <DialogTitle className="dark:text-white">Create New Post</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Post title..."
                  value={newPost.title}
                  onChange={(e) => setNewPost((prev) => ({ ...prev, title: e.target.value }))}
                  className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                />
                <Select
                  value={newPost.category}
                  onValueChange={(value) => setNewPost((prev) => ({ ...prev, category: value }))}
                >
                  <SelectTrigger className="dark:bg-gray-700 dark:border-gray-600">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-gray-800 dark:border-gray-700">
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.icon} {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Textarea
                  placeholder="Write your post content..."
                  value={newPost.content}
                  onChange={(e) => setNewPost((prev) => ({ ...prev, content: e.target.value }))}
                  rows={6}
                  className="bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400"
                />
                <Input
                  placeholder="Tags (comma separated)"
                  value={newPost.tags}
                  onChange={(e) => setNewPost((prev) => ({ ...prev, tags: e.target.value }))}
                  className="dark:bg-gray-700 dark:border-gray-600"
                />
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsCreatePostOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreatePost} disabled={!newPost.title || !newPost.content}>
                    Create Post
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Posts List */}
        <div className="space-y-4">
          {sortedPosts.map((post) => (
            <Card
              key={post.id}
              className="hover:shadow-lg transition-shadow bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-xl dark:hover:shadow-gray-700/20"
            >
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={post.author.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                      {post.author.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      {post.isPinned && <Pin className="h-4 w-4 text-blue-500" />}
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
                        {post.title}
                      </h3>
                    </div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{post.author.name}</span>
                      {post.author.badges.map((badge) => (
                        <Badge
                          key={badge}
                          variant="secondary"
                          className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800"
                        >
                          {badge}
                        </Badge>
                      ))}
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {new Date(post.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{post.content}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        <ThumbsUp className="h-4 w-4" />
                        <span>{post.likes}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageCircle className="h-4 w-4" />
                        <span>{post.replies}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>{post.views}</span>
                      </div>
                      <div className="flex space-x-1">
                        {post.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-xs dark:border-gray-600 dark:text-gray-400"
                          >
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

        {sortedPosts.length === 0 && (
          <Card className="text-center py-12 dark:bg-gray-800 dark:border-gray-700">
            <CardContent>
              <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No posts found</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {searchQuery ? "Try adjusting your search terms" : "Be the first to start a discussion!"}
              </p>
              {isAuthenticated && (
                <Button onClick={() => setIsCreatePostOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create First Post
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
