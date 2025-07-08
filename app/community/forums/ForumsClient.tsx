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
import { MessageSquare, Plus, Search, Pin, Eye, ThumbsUp, MessageCircle, AlertCircle } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

interface ForumPost {
  id: string
  title: string
  content: string
  author_name: string
  author_avatar?: string
  author_badges: Array<{ id: string; name: string; icon: string; color: string }>
  category_name: string
  category_slug: string
  category_icon: string
  created_at: string
  updated_at: string
  likes_count: number
  replies_count: number
  views_count: number
  is_pinned: boolean
  tags: string[]
}

interface ForumCategory {
  id: string
  name: string
  description: string
  icon: string
  slug: string
  post_count: number
  last_post_date?: string
}

// Fallback categories in case API fails
const fallbackCategories: ForumCategory[] = [
  {
    id: "1",
    name: "General Discussion",
    description: "General crypto and trading discussions",
    icon: "💬",
    slug: "general",
    post_count: 0,
  },
  {
    id: "2",
    name: "Trading",
    description: "Trading strategies and market analysis",
    icon: "📈",
    slug: "trading",
    post_count: 0,
  },
  {
    id: "3",
    name: "Technical Analysis",
    description: "Chart analysis and indicators",
    icon: "📊",
    slug: "technical-analysis",
    post_count: 0,
  },
]

export default function ForumsClient() {
  const { user, token, loading: authLoading } = useAuth()
  const [posts, setPosts] = useState<ForumPost[]>([])
  const [categories, setCategories] = useState<ForumCategory[]>(fallbackCategories)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("recent")
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [newPost, setNewPost] = useState({
    title: "",
    content: "",
    categoryId: "",
    tags: "",
  })

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        console.log("Fetching categories...")
        const response = await fetch("/api/forum/categories")
        console.log("Categories response status:", response.status)

        if (response.ok) {
          const data = await response.json()
          console.log("Categories data:", data)
          if (data.categories && data.categories.length > 0) {
            setCategories(data.categories)
          }
        } else {
          console.warn("Categories API failed, using fallback")
        }
      } catch (error) {
        console.error("Failed to fetch categories:", error)
        console.warn("Using fallback categories")
      }
    }

    fetchCategories()
  }, [])

  // Fetch posts
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true)
        setError(null)

        const params = new URLSearchParams({
          page: "1",
          limit: "20",
          sort: sortBy,
        })

        if (selectedCategory !== "all") {
          params.append("category", selectedCategory)
        }

        if (searchQuery) {
          params.append("search", searchQuery)
        }

        console.log("Fetching posts with params:", params.toString())
        const response = await fetch(`/api/forum/posts?${params}`)
        console.log("Posts response status:", response.status)

        if (response.ok) {
          const data = await response.json()
          console.log("Posts data:", data)
          setPosts(data.posts || [])
        } else {
          const errorData = await response.json()
          throw new Error(errorData.details || errorData.error || "Failed to fetch posts")
        }
      } catch (error) {
        console.error("Failed to fetch posts:", error)
        setError(error instanceof Error ? error.message : "Failed to load forum posts")
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [selectedCategory, searchQuery, sortBy])

  const handleCreatePost = async () => {
    if (!newPost.title || !newPost.content) {
      alert("Please fill in both title and content")
      return
    }

    if (!user || !token) {
      alert("Please log in to create a post")
      return
    }

    try {
      console.log("Creating post:", newPost)
      const response = await fetch("/api/forum/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: newPost.title,
          content: newPost.content,
          categoryId: newPost.categoryId || categories[0]?.id,
          tags: newPost.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean),
        }),
      })

      console.log("Create post response status:", response.status)

      if (response.ok) {
        setNewPost({ title: "", content: "", categoryId: "", tags: "" })
        setIsCreatePostOpen(false)
        // Refresh posts
        window.location.reload()
      } else {
        const errorData = await response.json()
        console.error("Create post error:", errorData)
        alert(`Failed to create post: ${errorData.error || "Unknown error"}`)
      }
    } catch (error) {
      console.error("Failed to create post:", error)
      alert("Failed to create post. Please try again.")
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="container mx-auto px-4">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-64 mb-4"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-96 mb-8"></div>
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 dark:bg-gray-700 rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="container mx-auto px-4">
          <Card className="text-center py-12 border-red-200 dark:border-red-800 bg-white dark:bg-gray-800">
            <CardContent>
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Error Loading Forum</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
              <div className="space-y-2">
                <Button onClick={() => window.location.reload()}>Try Again</Button>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  If the problem persists, please check your internet connection or try again later.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Community Forums</h1>
              <p className="text-gray-600 dark:text-gray-400">
                Join discussions on trading strategies, market analysis, and cryptocurrency insights
              </p>
            </div>
            {user && (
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
                      value={newPost.categoryId}
                      onValueChange={(value) => setNewPost((prev) => ({ ...prev, categoryId: value }))}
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
            )}
          </div>
        </div>

        {/* Categories Overview */}
        {categories.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {categories.map((category) => (
              <Card
                key={category.id}
                className="hover:shadow-lg transition-shadow cursor-pointer bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-xl dark:hover:shadow-gray-700/20"
                onClick={() => setSelectedCategory(category.slug)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">{category.icon}</span>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{category.name}</h3>
                    </div>
                    <Badge variant="secondary" className="dark:bg-gray-700 dark:text-gray-300">
                      {category.post_count}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{category.description}</p>
                  {category.last_post_date && (
                    <div className="text-xs text-gray-500 dark:text-gray-500">
                      Last activity: {new Date(category.last_post_date).toLocaleDateString()}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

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
                <SelectItem key={category.id} value={category.slug}>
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
        </div>

        {/* Posts List */}
        <div className="space-y-4">
          {posts.map((post) => (
            <Card
              key={post.id}
              className="hover:shadow-lg transition-shadow bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-xl dark:hover:shadow-gray-700/20"
            >
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={post.author_avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                      {post.author_name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      {post.is_pinned && <Pin className="h-4 w-4 text-blue-500" />}
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer">
                        {post.title}
                      </h3>
                    </div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{post.author_name}</span>
                      {post.author_badges?.map((badge) => (
                        <Badge
                          key={badge.id}
                          variant="secondary"
                          className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800"
                        >
                          {badge.name}
                        </Badge>
                      ))}
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {new Date(post.created_at).toLocaleDateString()}
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {post.category_icon} {post.category_name}
                      </Badge>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{post.content}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        <ThumbsUp className="h-4 w-4" />
                        <span>{post.likes_count}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageCircle className="h-4 w-4" />
                        <span>{post.replies_count}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="h-4 w-4" />
                        <span>{post.views_count}</span>
                      </div>
                      <div className="flex space-x-1">
                        {post.tags?.map((tag) => (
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

        {posts.length === 0 && !loading && (
          <Card className="text-center py-12 dark:bg-gray-800 dark:border-gray-700">
            <CardContent>
              <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No posts found</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {searchQuery ? "Try adjusting your search terms" : "Be the first to start a discussion!"}
              </p>
              {user && (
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
