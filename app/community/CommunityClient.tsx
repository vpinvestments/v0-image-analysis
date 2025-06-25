"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Users,
  MessageSquare,
  TrendingUp,
  Trophy,
  Calendar,
  Award,
  UserPlus2,
  Heart,
  MessageCircle,
  Share2,
  Eye,
  Clock,
  Star,
  Plus,
  ThumbsUp,
  Send,
  Hash,
  Flame,
  BarChart3,
  Crown,
} from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/lib/auth-context"

interface CommunityStats {
  total_members: number
  total_posts: number
  posts_this_week: number
  active_members: number
  active_competitions: number
  upcoming_events: number
}

interface Post {
  id: string
  title?: string
  content: string
  category: string
  post_type: string
  tags: string[]
  likes_count: number
  comments_count: number
  views_count: number
  created_at: string
  author_name: string
  author_avatar?: string
  author_badges: Array<{
    id: string
    name: string
    icon: string
    color: string
  }>
}

interface Member {
  id: string
  name: string
  email: string
  avatar_url?: string
  created_at: string
  post_count: number
  total_likes: number
  total_comments: number
  followers_count: number
  following_count: number
  badges: Array<{
    id: string
    name: string
    icon: string
    color: string
  }>
}

interface TopContributor {
  id: string
  name: string
  avatar_url?: string
  post_count: number
  total_likes: number
}

interface TrendingTopic {
  tag: string
  count: number
}

export default function CommunityClient() {
  const { user, token } = useAuth()
  const [stats, setStats] = useState<CommunityStats | null>(null)
  const [posts, setPosts] = useState<Post[]>([])
  const [members, setMembers] = useState<Member[]>([])
  const [topContributors, setTopContributors] = useState<TopContributor[]>([])
  const [trendingTopics, setTrendingTopics] = useState<TrendingTopic[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("feed")
  const [sortBy, setSortBy] = useState("recent")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [newPostContent, setNewPostContent] = useState("")
  const [newPostTitle, setNewPostTitle] = useState("")
  const [newPostCategory, setNewPostCategory] = useState("general")
  const [showCreatePost, setShowCreatePost] = useState(false)

  useEffect(() => {
    fetchCommunityData()
  }, [sortBy, categoryFilter])

  const fetchCommunityData = async () => {
    try {
      setLoading(true)

      // Fetch community stats
      const statsResponse = await fetch("/api/community/stats")
      const statsData = await statsResponse.json()
      setStats(statsData.stats)
      setTopContributors(statsData.topContributors || [])
      setTrendingTopics(statsData.trendingTopics || [])

      // Fetch posts
      const postsParams = new URLSearchParams({
        sort: sortBy,
        limit: "20",
      })
      if (categoryFilter !== "all") {
        postsParams.append("category", categoryFilter)
      }

      const postsResponse = await fetch(`/api/community/posts?${postsParams}`)
      const postsData = await postsResponse.json()
      setPosts(postsData.posts || [])

      // Fetch members
      const membersResponse = await fetch("/api/community/members?limit=12&sort=active")
      const membersData = await membersResponse.json()
      setMembers(membersData.members || [])
    } catch (error) {
      console.error("Failed to fetch community data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreatePost = async () => {
    if (!newPostContent.trim() || !token) return

    try {
      const response = await fetch("/api/community/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: newPostTitle.trim() || null,
          content: newPostContent.trim(),
          category: newPostCategory,
          postType: "post",
        }),
      })

      if (response.ok) {
        setNewPostContent("")
        setNewPostTitle("")
        setNewPostCategory("general")
        setShowCreatePost(false)
        fetchCommunityData() // Refresh posts
      }
    } catch (error) {
      console.error("Failed to create post:", error)
    }
  }

  const handleLikePost = async (postId: string) => {
    if (!token) return

    try {
      const response = await fetch(`/api/community/posts/${postId}/like`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        fetchCommunityData() // Refresh posts to update like counts
      }
    } catch (error) {
      console.error("Failed to like post:", error)
    }
  }

  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case "trade":
        return <TrendingUp className="h-4 w-4" />
      case "analysis":
        return <BarChart3 className="h-4 w-4" />
      case "question":
        return <MessageCircle className="h-4 w-4" />
      default:
        return <MessageSquare className="h-4 w-4" />
    }
  }

  const getPostTypeColor = (type: string) => {
    switch (type) {
      case "trade":
        return "text-green-600 bg-green-50"
      case "analysis":
        return "text-purple-600 bg-purple-50"
      case "question":
        return "text-blue-600 bg-blue-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  const getBadgeIcon = (iconName: string) => {
    const icons: { [key: string]: React.ReactNode } = {
      UserPlus: <UserPlus2 className="h-3 w-3" />,
      MessageSquare: <MessageSquare className="h-3 w-3" />,
      TrendingUp: <TrendingUp className="h-3 w-3" />,
      BarChart: <BarChart3 className="h-3 w-3" />,
      Heart: <Heart className="h-3 w-3" />,
      Trophy: <Trophy className="h-3 w-3" />,
      Award: <Award className="h-3 w-3" />,
      Crown: <Crown className="h-3 w-3" />,
    }
    return icons[iconName] || <Star className="h-3 w-3" />
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
          <div className="py-6">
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
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
        <div className="py-6">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Community Hub</h1>
            <p className="text-gray-600">
              Connect with {(stats?.total_members ?? 0).toLocaleString()} fellow traders and investors
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center">
                  <Users className="h-6 w-6 text-blue-600 mr-2" />
                  <div>
                    <p className="text-lg font-bold text-gray-900">{(stats?.total_members ?? 0).toLocaleString()}</p>
                    <p className="text-xs text-gray-600">Members</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center">
                  <MessageSquare className="h-6 w-6 text-green-600 mr-2" />
                  <div>
                    <p className="text-lg font-bold text-gray-900">{(stats?.total_posts ?? 0).toLocaleString()}</p>
                    <p className="text-xs text-gray-600">Posts</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center">
                  <Flame className="h-6 w-6 text-orange-600 mr-2" />
                  <div>
                    <p className="text-lg font-bold text-gray-900">{(stats?.active_members ?? 0).toLocaleString()}</p>
                    <p className="text-xs text-gray-600">Active</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center">
                  <Trophy className="h-6 w-6 text-yellow-600 mr-2" />
                  <div>
                    <p className="text-lg font-bold text-gray-900">
                      {(stats?.active_competitions ?? 0).toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-600">Contests</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center">
                  <Calendar className="h-6 w-6 text-purple-600 mr-2" />
                  <div>
                    <p className="text-lg font-bold text-gray-900">{(stats?.upcoming_events ?? 0).toLocaleString()}</p>
                    <p className="text-xs text-gray-600">Events</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center">
                  <TrendingUp className="h-6 w-6 text-indigo-600 mr-2" />
                  <div>
                    <p className="text-lg font-bold text-gray-900">{(stats?.posts_this_week ?? 0).toLocaleString()}</p>
                    <p className="text-xs text-gray-600">This Week</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
                  <TabsList className="grid w-full sm:w-auto grid-cols-3">
                    <TabsTrigger value="feed">Feed</TabsTrigger>
                    <TabsTrigger value="members">Members</TabsTrigger>
                    <TabsTrigger value="trending">Trending</TabsTrigger>
                  </TabsList>

                  <div className="flex flex-wrap gap-2">
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="recent">Recent</SelectItem>
                        <SelectItem value="popular">Popular</SelectItem>
                        <SelectItem value="trending">Trending</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Topics</SelectItem>
                        <SelectItem value="trading">Trading</SelectItem>
                        <SelectItem value="analysis">Analysis</SelectItem>
                        <SelectItem value="education">Education</SelectItem>
                        <SelectItem value="general">General</SelectItem>
                      </SelectContent>
                    </Select>

                    {user && (
                      <Button onClick={() => setShowCreatePost(!showCreatePost)} size="sm">
                        <Plus className="h-4 w-4 mr-1" />
                        Post
                      </Button>
                    )}
                  </div>
                </div>

                <TabsContent value="feed" className="space-y-4">
                  {/* Create Post */}
                  {showCreatePost && user && (
                    <Card>
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <Input
                            placeholder="Post title (optional)"
                            value={newPostTitle}
                            onChange={(e) => setNewPostTitle(e.target.value)}
                          />
                          <Textarea
                            placeholder="Share your thoughts with the community..."
                            value={newPostContent}
                            onChange={(e) => setNewPostContent(e.target.value)}
                            rows={3}
                          />
                          <div className="flex justify-between items-center">
                            <Select value={newPostCategory} onValueChange={setNewPostCategory}>
                              <SelectTrigger className="w-32">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="general">General</SelectItem>
                                <SelectItem value="trading">Trading</SelectItem>
                                <SelectItem value="analysis">Analysis</SelectItem>
                                <SelectItem value="education">Education</SelectItem>
                              </SelectContent>
                            </Select>
                            <div className="flex gap-2">
                              <Button variant="outline" onClick={() => setShowCreatePost(false)}>
                                Cancel
                              </Button>
                              <Button onClick={handleCreatePost} disabled={!newPostContent.trim()}>
                                <Send className="h-4 w-4 mr-1" />
                                Post
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Posts Feed */}
                  {posts.map((post) => (
                    <Card key={post.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={post.author_avatar || "/placeholder.svg"} alt={post.author_name} />
                            <AvatarFallback>{post.author_name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-2 mb-2">
                              <p className="font-semibold text-gray-900">{post.author_name}</p>
                              {(post.author_badges ?? []).slice(0, 2).map((badge) => (
                                <Badge key={badge.id} variant="secondary" className="text-xs px-1.5 py-0.5">
                                  <span className="mr-1">{getBadgeIcon(badge.icon)}</span>
                                  {badge.name}
                                </Badge>
                              ))}
                              <div
                                className={`flex items-center px-2 py-1 rounded-full text-xs ${getPostTypeColor(post.post_type)}`}
                              >
                                {getPostTypeIcon(post.post_type)}
                                <span className="ml-1 capitalize">{post.post_type}</span>
                              </div>
                              <span className="text-xs text-gray-500 flex items-center">
                                <Clock className="h-3 w-3 mr-1" />
                                {new Date(post.created_at).toLocaleDateString()}
                              </span>
                            </div>

                            {post.title && <h3 className="font-semibold text-gray-900 mb-2">{post.title}</h3>}

                            <p className="text-gray-700 mb-3 whitespace-pre-wrap">{post.content}</p>

                            {post.tags && post.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1 mb-3">
                                {post.tags.map((tag, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    <Hash className="h-3 w-3 mr-1" />
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            )}

                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <button
                                onClick={() => handleLikePost(post.id)}
                                className="flex items-center space-x-1 hover:text-red-600 transition-colors"
                              >
                                <ThumbsUp className="h-4 w-4" />
                                <span>{post.likes_count}</span>
                              </button>
                              <div className="flex items-center space-x-1">
                                <MessageCircle className="h-4 w-4" />
                                <span>{post.comments_count}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Eye className="h-4 w-4" />
                                <span>{post.views_count}</span>
                              </div>
                              <button className="flex items-center space-x-1 hover:text-blue-600 transition-colors">
                                <Share2 className="h-4 w-4" />
                                <span>Share</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="members" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {members.map((member) => (
                      <Card key={member.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={member.avatar_url || "/placeholder.svg"} alt={member.name} />
                              <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <h3 className="font-semibold text-gray-900">{member.name}</h3>
                              <div className="flex flex-wrap gap-1 mb-2">
                                {(member.badges ?? []).slice(0, 3).map((badge) => (
                                  <Badge key={badge.id} variant="secondary" className="text-xs">
                                    {getBadgeIcon(badge.icon)}
                                    <span className="ml-1">{badge.name}</span>
                                  </Badge>
                                ))}
                              </div>
                              <div className="flex items-center space-x-4 text-xs text-gray-500">
                                <span>{member.post_count} posts</span>
                                <span>{member.total_likes} likes</span>
                                <span>{member.followers_count} followers</span>
                              </div>
                            </div>
                            <Button variant="outline" size="sm">
                              Follow
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="trending" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Trending Topics</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {trendingTopics.map((topic, index) => (
                            <div
                              key={topic.tag}
                              className="flex items-center justify-between p-2 rounded hover:bg-gray-50"
                            >
                              <div className="flex items-center">
                                <span className="text-sm font-medium text-gray-600 mr-2">#{index + 1}</span>
                                <Badge variant="outline">
                                  <Hash className="h-3 w-3 mr-1" />
                                  {topic.tag}
                                </Badge>
                              </div>
                              <span className="text-sm text-gray-500">{topic.count} posts</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Top Contributors</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {topContributors.map((contributor, index) => (
                            <div key={contributor.id} className="flex items-center space-x-3">
                              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-yellow-100 text-yellow-800 text-xs font-bold">
                                {index + 1}
                              </div>
                              <Avatar className="h-8 w-8">
                                <AvatarImage
                                  src={contributor.avatar_url || "/placeholder.svg"}
                                  alt={contributor.name}
                                />
                                <AvatarFallback>{contributor.name.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <p className="font-medium text-sm">{contributor.name}</p>
                                <p className="text-xs text-gray-500">
                                  {contributor.total_likes} likes • {contributor.post_count} posts
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Link href="/community/competitions">
                    <Button variant="outline" className="w-full justify-start">
                      <Trophy className="h-4 w-4 mr-2" />
                      Join Competition
                    </Button>
                  </Link>
                  <Link href="/community/events">
                    <Button variant="outline" className="w-full justify-start">
                      <Calendar className="h-4 w-4 mr-2" />
                      Upcoming Events
                    </Button>
                  </Link>
                  <Link href="/community/leaderboards">
                    <Button variant="outline" className="w-full justify-start">
                      <Award className="h-4 w-4 mr-2" />
                      Leaderboards
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Community Guidelines</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>Be respectful and professional</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>Share knowledge and insights</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>No spam or financial advice</p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p>Report inappropriate content</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
