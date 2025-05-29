"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { FluidContainer } from "@/components/fluid-container"
import {
  Clock,
  TrendingUp,
  Shield,
  Building,
  Zap,
  Search,
  Calendar,
  Eye,
  Star,
  Bookmark,
  Share2,
  ChevronRight,
  Bell,
  Globe,
  Users,
  BarChart3,
  Newspaper,
} from "lucide-react"

interface NewsArticle {
  id: string
  title: string
  summary: string
  content: string
  source: string
  sourceUrl: string
  publishedAt: string
  category: string
  imageUrl: string
  readTime: number
  views: number
  trending: boolean
  verified: boolean
  tags: string[]
  priority: "high" | "medium" | "low"
}

const categories = [
  { id: "all", name: "All News", icon: Newspaper, color: "bg-blue-500", count: 24 },
  { id: "market", name: "Market", icon: TrendingUp, color: "bg-green-500", count: 8 },
  { id: "technology", name: "Tech", icon: Zap, color: "bg-purple-500", count: 6 },
  { id: "regulation", name: "Regulation", icon: Shield, color: "bg-red-500", count: 4 },
  { id: "defi", name: "DeFi", icon: Building, color: "bg-indigo-500", count: 3 },
  { id: "institutional", name: "Institutional", icon: Users, color: "bg-gray-600", count: 3 },
]

const mockNews: NewsArticle[] = [
  {
    id: "1",
    title: "Bitcoin ETF Sees Record $2.1B Inflow as Institutional Adoption Accelerates",
    summary:
      "Major institutional investors continue to pour money into Bitcoin ETFs, with BlackRock's IBIT leading the charge with unprecedented daily inflows.",
    content: "The cryptocurrency market witnessed a historic moment...",
    source: "CoinDesk",
    sourceUrl: "https://coindesk.com",
    publishedAt: "2024-01-15T14:30:00Z",
    category: "institutional",
    imageUrl: "/placeholder.svg?height=300&width=500&text=Bitcoin+ETF+Record+Inflow",
    readTime: 4,
    views: 15420,
    trending: true,
    verified: true,
    tags: ["Bitcoin", "ETF", "Institutional", "BlackRock"],
    priority: "high",
  },
  {
    id: "2",
    title: "Ethereum's Dencun Upgrade Successfully Reduces Layer 2 Transaction Costs by 90%",
    summary:
      "The latest Ethereum upgrade has dramatically reduced costs for Layer 2 solutions, making DeFi more accessible to retail users worldwide.",
    content: "Ethereum's highly anticipated Dencun upgrade...",
    source: "The Block",
    sourceUrl: "https://theblock.co",
    publishedAt: "2024-01-15T12:15:00Z",
    category: "technology",
    imageUrl: "/placeholder.svg?height=300&width=500&text=Ethereum+Dencun+Upgrade",
    readTime: 6,
    views: 12350,
    trending: true,
    verified: true,
    tags: ["Ethereum", "Layer 2", "DeFi", "Upgrade"],
    priority: "high",
  },
  {
    id: "3",
    title: "SEC Approves First Solana-Based Investment Product for Institutional Investors",
    summary:
      "The Securities and Exchange Commission has given the green light to the first Solana-focused investment vehicle, marking a significant regulatory milestone.",
    content: "In a groundbreaking decision, the U.S. Securities and Exchange Commission...",
    source: "CoinTelegraph",
    sourceUrl: "https://cointelegraph.com",
    publishedAt: "2024-01-15T10:45:00Z",
    category: "regulation",
    imageUrl: "/placeholder.svg?height=300&width=500&text=SEC+Solana+Approval",
    readTime: 5,
    views: 9870,
    trending: false,
    verified: true,
    tags: ["Solana", "SEC", "Regulation", "Investment"],
    priority: "medium",
  },
  {
    id: "4",
    title: "DeFi Protocol Aave Launches Cross-Chain Bridge with Enhanced Security Features",
    summary:
      "Aave introduces a revolutionary cross-chain solution that promises to solve interoperability challenges while maintaining the highest security standards.",
    content: "Aave, one of the leading decentralized finance protocols...",
    source: "DeFi Pulse",
    sourceUrl: "https://defipulse.com",
    publishedAt: "2024-01-15T09:20:00Z",
    category: "defi",
    imageUrl: "/placeholder.svg?height=300&width=500&text=Aave+Cross+Chain+Bridge",
    readTime: 7,
    views: 8540,
    trending: false,
    verified: true,
    tags: ["Aave", "DeFi", "Cross-chain", "Security"],
    priority: "medium",
  },
  {
    id: "5",
    title: "Crypto Market Cap Surpasses $2.8 Trillion as Altcoin Season Gains Momentum",
    summary:
      "The total cryptocurrency market capitalization has reached new heights, driven by strong performance across alternative cryptocurrencies.",
    content: "The cryptocurrency market has achieved another significant milestone...",
    source: "CryptoSlate",
    sourceUrl: "https://cryptoslate.com",
    publishedAt: "2024-01-15T08:00:00Z",
    category: "market",
    imageUrl: "/placeholder.svg?height=300&width=500&text=Crypto+Market+Cap+2.8T",
    readTime: 3,
    views: 11200,
    trending: true,
    verified: true,
    tags: ["Market Cap", "Altcoins", "Bull Market", "Trading"],
    priority: "high",
  },
  {
    id: "6",
    title: "Major Bank Consortium Adopts Blockchain for International Settlements",
    summary:
      "A group of leading international banks has successfully implemented blockchain technology for cross-border payments, reducing settlement times from days to minutes.",
    content: "A consortium of major international banks...",
    source: "Reuters Crypto",
    sourceUrl: "https://reuters.com",
    publishedAt: "2024-01-15T07:30:00Z",
    category: "institutional",
    imageUrl: "/placeholder.svg?height=300&width=500&text=Bank+Blockchain+Settlement",
    readTime: 5,
    views: 7890,
    trending: false,
    verified: true,
    tags: ["Banking", "Blockchain", "Payments", "Settlement"],
    priority: "low",
  },
]

export default function CryptoNewsClient() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredNews, setFilteredNews] = useState<NewsArticle[]>(mockNews)
  const [isLoading, setIsLoading] = useState(true)
  const [viewMode, setViewMode] = useState<"grid" | "list">("list")

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    let filtered = mockNews

    if (selectedCategory !== "all") {
      filtered = filtered.filter((article) => article.category === selectedCategory)
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (article) =>
          article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())),
      )
    }

    // Sort by priority and date
    filtered.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 }
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[b.priority] - priorityOrder[a.priority]
      }
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    })

    setFilteredNews(filtered)
  }, [selectedCategory, searchTerm])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    return date.toLocaleDateString()
  }

  const featuredArticle = mockNews.find((article) => article.priority === "high" && article.trending)
  const trendingNews = mockNews.filter((article) => article.trending).slice(0, 4)

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="animate-pulse">
          <div className="bg-gradient-to-r from-blue-600 to-green-600 h-32"></div>
          <FluidContainer>
            <div className="py-8 space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          </FluidContainer>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Compact Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <FluidContainer>
          <div className="py-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Crypto News</h1>
                <p className="text-blue-100 text-lg">Latest verified cryptocurrency and blockchain updates</p>
              </div>
              <div className="hidden md:flex items-center space-x-4">
                <div className="flex items-center bg-white/20 px-3 py-2 rounded-lg text-sm">
                  <Globe className="h-4 w-4 mr-2" />
                  24 Sources
                </div>
                <div className="flex items-center bg-white/20 px-3 py-2 rounded-lg text-sm">
                  <Shield className="h-4 w-4 mr-2" />
                  Verified Only
                </div>
              </div>
            </div>
          </div>
        </FluidContainer>
      </div>

      <FluidContainer>
        <div className="py-8">
          {/* Enhanced Search and Filter Bar */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search news, cryptocurrencies, or topics..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
                  />
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex items-center gap-3">
                <button className="flex items-center px-4 py-3 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors">
                  <Bell className="h-4 w-4 mr-2" />
                  Alerts
                </button>
                <button className="flex items-center px-4 py-3 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                  <Bookmark className="h-4 w-4 mr-2" />
                  Saved
                </button>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-3 mt-6">
              {categories.map((category) => {
                const IconComponent = category.icon
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      selectedCategory === category.id
                        ? `${category.color} text-white shadow-lg transform scale-105`
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    <IconComponent className="h-4 w-4 mr-2" />
                    {category.name}
                    <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">{category.count}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Featured Article */}
          {featuredArticle && selectedCategory === "all" && (
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <Star className="h-5 w-5 text-yellow-500 mr-2" />
                <h2 className="text-xl font-bold text-gray-900">Featured Story</h2>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                <div className="md:flex">
                  <div className="md:w-2/5">
                    <img
                      src={featuredArticle.imageUrl || "/placeholder.svg"}
                      alt={featuredArticle.title}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>
                  <div className="md:w-3/5 p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 bg-red-100 text-red-800 text-sm font-medium rounded-full">
                        Breaking
                      </span>
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                        <Shield className="h-3 w-3 mr-1 inline" />
                        Verified
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 hover:text-blue-600 cursor-pointer">
                      {featuredArticle.title}
                    </h3>
                    <p className="text-gray-600 mb-6 text-lg leading-relaxed">{featuredArticle.summary}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {formatDate(featuredArticle.publishedAt)}
                        </span>
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {featuredArticle.readTime} min read
                        </span>
                        <span className="flex items-center">
                          <Eye className="h-4 w-4 mr-1" />
                          {featuredArticle.views.toLocaleString()}
                        </span>
                      </div>
                      <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        Read More
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedCategory === "all" ? "Latest News" : categories.find((c) => c.id === selectedCategory)?.name}
                </h2>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">{filteredNews.length} articles</span>
                  <div className="flex bg-gray-100 rounded-lg p-1">
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 rounded ${viewMode === "list" ? "bg-white shadow-sm" : ""}`}
                    >
                      <Newspaper className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 rounded ${viewMode === "grid" ? "bg-white shadow-sm" : ""}`}
                    >
                      <BarChart3 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* News Articles */}
              <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 gap-6" : "space-y-6"}>
                {filteredNews.map((article) => (
                  <article
                    key={article.id}
                    className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all hover:transform hover:scale-[1.02] group"
                  >
                    {viewMode === "list" ? (
                      <div className="md:flex">
                        <div className="md:w-1/3">
                          <img
                            src={article.imageUrl || "/placeholder.svg"}
                            alt={article.title}
                            className="w-full h-48 md:h-full object-cover"
                          />
                        </div>
                        <div className="md:w-2/3 p-6">
                          <div className="flex items-center gap-2 mb-3">
                            <span
                              className={`px-2 py-1 text-xs font-medium rounded-full ${
                                categories.find((c) => c.id === article.category)?.color || "bg-gray-500"
                              } text-white`}
                            >
                              {categories.find((c) => c.id === article.category)?.name}
                            </span>
                            {article.trending && (
                              <span className="flex items-center px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">
                                <TrendingUp className="h-3 w-3 mr-1" />
                                Hot
                              </span>
                            )}
                            {article.priority === "high" && (
                              <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
                                Priority
                              </span>
                            )}
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 cursor-pointer line-clamp-2">
                            {article.title}
                          </h3>
                          <p className="text-gray-600 mb-4 line-clamp-2">{article.summary}</p>
                          <div className="flex items-center justify-between text-sm text-gray-500">
                            <div className="flex items-center gap-3">
                              <span>{formatDate(article.publishedAt)}</span>
                              <span>{article.readTime} min</span>
                              <span className="font-medium text-blue-600">{article.source}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <button className="p-1 hover:bg-gray-100 rounded">
                                <Bookmark className="h-4 w-4" />
                              </button>
                              <button className="p-1 hover:bg-gray-100 rounded">
                                <Share2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <img
                          src={article.imageUrl || "/placeholder.svg"}
                          alt={article.title}
                          className="w-full h-48 object-cover"
                        />
                        <div className="p-6">
                          <div className="flex items-center gap-2 mb-3">
                            <span
                              className={`px-2 py-1 text-xs font-medium rounded-full ${
                                categories.find((c) => c.id === article.category)?.color || "bg-gray-500"
                              } text-white`}
                            >
                              {categories.find((c) => c.id === article.category)?.name}
                            </span>
                            {article.trending && (
                              <span className="flex items-center px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">
                                <TrendingUp className="h-3 w-3 mr-1" />
                                Hot
                              </span>
                            )}
                          </div>
                          <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 cursor-pointer line-clamp-2">
                            {article.title}
                          </h3>
                          <p className="text-gray-600 mb-4 line-clamp-3">{article.summary}</p>
                          <div className="flex items-center justify-between text-sm text-gray-500">
                            <span>{formatDate(article.publishedAt)}</span>
                            <div className="flex items-center gap-2">
                              <button className="p-1 hover:bg-gray-100 rounded">
                                <Bookmark className="h-4 w-4" />
                              </button>
                              <button className="p-1 hover:bg-gray-100 rounded">
                                <Share2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                ))}
              </div>

              {filteredNews.length === 0 && (
                <div className="text-center py-16">
                  <div className="text-gray-400 mb-4">
                    <Search className="h-16 w-16 mx-auto" />
                  </div>
                  <h3 className="text-xl font-medium text-gray-900 mb-2">No articles found</h3>
                  <p className="text-gray-500 mb-6">Try adjusting your search terms or category filter.</p>
                  <button
                    onClick={() => {
                      setSearchTerm("")
                      setSelectedCategory("all")
                    }}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Trending Stories */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-red-500" />
                  Trending Stories
                </h3>
                <div className="space-y-4">
                  {trendingNews.map((article, index) => (
                    <div key={article.id} className="flex items-start gap-3 group cursor-pointer">
                      <span className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-red-500 to-pink-500 text-white text-sm font-bold rounded-full flex items-center justify-center">
                        {index + 1}
                      </span>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 line-clamp-2 mb-1">
                          {article.title}
                        </h4>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <span>{formatDate(article.publishedAt)}</span>
                          <span>•</span>
                          <span>{article.views.toLocaleString()} views</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Market Overview */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2 text-blue-500" />
                  Market Overview
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Total Market Cap</span>
                    <span className="text-sm font-bold text-green-600">$2.8T (+2.4%)</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">24h Volume</span>
                    <span className="text-sm font-bold text-blue-600">$89.2B</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">BTC Dominance</span>
                    <span className="text-sm font-bold text-gray-900">52.3%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                    <span className="text-sm font-medium text-gray-700">Fear & Greed</span>
                    <span className="text-sm font-bold text-yellow-600">Greed (78)</span>
                  </div>
                </div>
              </div>

              {/* Newsletter */}
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-6 text-white">
                <h3 className="text-lg font-bold mb-2">Daily Crypto Brief</h3>
                <p className="text-blue-100 text-sm mb-4">
                  Get the top 5 crypto stories delivered to your inbox every morning.
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-lg text-gray-900 text-sm placeholder-gray-500"
                  />
                  <button className="w-full bg-white text-blue-600 py-3 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                    Subscribe Free
                  </button>
                </div>
                <p className="text-xs text-blue-200 mt-3 text-center">Join 50,000+ crypto enthusiasts</p>
              </div>
            </div>
          </div>
        </div>
      </FluidContainer>

      <Footer />
    </div>
  )
}
