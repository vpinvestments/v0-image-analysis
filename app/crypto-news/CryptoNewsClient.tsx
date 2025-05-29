"use client"

import { useState, useEffect } from "react"
import { FluidContainer } from "@/components/fluid-container"
import {
  TrendingUp,
  Shield,
  Building,
  Zap,
  Search,
  Globe,
  Users,
  Newspaper,
  ExternalLink,
  Clock,
  RefreshCw,
  X,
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
  verified: boolean
  tags: string[]
  author?: string
}

interface NewsResponse {
  articles: NewsArticle[]
  total: number
  sources: string[]
  lastUpdated: string
}

const categories = [
  { id: "all", name: "All News", icon: Newspaper, color: "bg-blue-500" },
  { id: "market", name: "Market", icon: TrendingUp, color: "bg-green-500" },
  { id: "technology", name: "Technology", icon: Zap, color: "bg-purple-500" },
  { id: "regulation", name: "Regulation", icon: Shield, color: "bg-red-500" },
  { id: "defi", name: "DeFi", icon: Building, color: "bg-indigo-500" },
  { id: "institutional", name: "Institutional", icon: Users, color: "bg-gray-600" },
  { id: "bitcoin", name: "Bitcoin", icon: TrendingUp, color: "bg-orange-500" },
  { id: "ethereum", name: "Ethereum", icon: Zap, color: "bg-blue-600" },
]

export default function CryptoNewsClient() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [news, setNews] = useState<NewsArticle[]>([])
  const [filteredNews, setFilteredNews] = useState<NewsArticle[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null)
  const [lastUpdated, setLastUpdated] = useState<string>("")
  const [isRefreshing, setIsRefreshing] = useState(false)

  const fetchNews = async (category = "all") => {
    try {
      setIsLoading(true)
      setError(null)

      const response = await fetch(`/api/crypto-news?category=${category}&limit=30`)
      const data: NewsResponse = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch news")
      }

      setNews(data.articles)
      setLastUpdated(data.lastUpdated)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch news")
      setNews([])
    } finally {
      setIsLoading(false)
      setIsRefreshing(false)
    }
  }

  const refreshNews = async () => {
    setIsRefreshing(true)
    await fetchNews(selectedCategory)
  }

  useEffect(() => {
    fetchNews(selectedCategory)
  }, [selectedCategory])

  useEffect(() => {
    let filtered = news

    if (searchTerm) {
      filtered = filtered.filter(
        (article) =>
          article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())),
      )
    }

    setFilteredNews(filtered)
  }, [news, searchTerm])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    if (diffInHours < 48) return "Yesterday"
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  }

  const formatLastUpdated = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
  }

  if (isLoading && news.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="animate-pulse">
          {/* Hero Section Skeleton */}
          <div className="bg-gradient-to-r from-blue-600 to-green-600 h-48">
            <FluidContainer>
              <div className="py-12 text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-6"></div>
                <div className="h-8 bg-white/20 rounded w-64 mx-auto mb-4"></div>
                <div className="h-6 bg-white/20 rounded w-96 mx-auto"></div>
              </div>
            </FluidContainer>
          </div>

          <FluidContainer>
            <div className="py-8">
              {/* Filter skeleton */}
              <div className="bg-white rounded-xl p-6 mb-8">
                <div className="h-12 bg-gray-200 rounded mb-4"></div>
                <div className="flex gap-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="h-10 bg-gray-200 rounded-full w-24"></div>
                  ))}
                </div>
              </div>

              {/* Articles skeleton */}
              <div className="space-y-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="md:flex">
                      <div className="md:w-1/3">
                        <div className="w-full h-48 bg-gray-200"></div>
                      </div>
                      <div className="md:w-2/3 p-6">
                        <div className="h-6 bg-gray-200 rounded w-full mb-3"></div>
                        <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                        <div className="flex gap-4">
                          <div className="h-4 bg-gray-200 rounded w-20"></div>
                          <div className="h-4 bg-gray-200 rounded w-16"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FluidContainer>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <FluidContainer>
          <div className="py-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Newspaper className="h-8 w-8" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Crypto News</h1>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Latest verified cryptocurrency and blockchain updates from trusted sources
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <div className="flex items-center bg-white/20 px-4 py-2 rounded-full">
                  <Globe className="h-4 w-4 mr-2" />4 Verified Sources
                </div>
                <div className="flex items-center bg-white/20 px-4 py-2 rounded-full">
                  <Shield className="h-4 w-4 mr-2" />
                  Real-time Updates
                </div>
                <div className="flex items-center bg-white/20 px-4 py-2 rounded-full">
                  <Clock className="h-4 w-4 mr-2" />
                  Last updated: {lastUpdated ? formatLastUpdated(lastUpdated) : "Loading..."}
                </div>
              </div>
            </div>
          </div>
        </FluidContainer>
      </div>

      <FluidContainer>
        <div className="py-8">
          {/* Search and Filter Bar */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
            <div className="flex flex-col lg:flex-row gap-4 mb-6">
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
              <div className="flex items-center gap-3">
                <button
                  onClick={refreshNews}
                  disabled={isRefreshing}
                  className="flex items-center px-4 py-3 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
                  Refresh
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {categories.map((category) => {
                const IconComponent = category.icon
                const isSelected = selectedCategory === category.id
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      isSelected
                        ? `${category.color} text-white shadow-lg transform scale-105`
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    <IconComponent className="h-4 w-4 mr-2" />
                    {category.name}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Error State */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <X className="h-5 w-5 text-red-400" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">Error loading news</h3>
                  <div className="mt-2 text-sm text-red-700">
                    <p>{error}</p>
                  </div>
                  <div className="mt-4">
                    <button
                      onClick={() => fetchNews(selectedCategory)}
                      className="bg-red-100 px-3 py-2 rounded-md text-sm font-medium text-red-800 hover:bg-red-200"
                    >
                      Try again
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* News Articles */}
          {filteredNews.length > 0 ? (
            <div className="space-y-6">
              {filteredNews.map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all group cursor-pointer"
                  onClick={() => setSelectedArticle(article)}
                >
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <img
                        src={article.imageUrl || "/placeholder.svg"}
                        alt={article.title}
                        className="w-full h-48 md:h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.style.display = "none"
                        }}
                      />
                    </div>
                    <div className="md:w-2/3 p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span
                          className={`px-3 py-1 text-xs font-medium rounded-full ${
                            categories.find((c) => c.id === article.category)?.color || "bg-gray-500"
                          } text-white`}
                        >
                          {categories.find((c) => c.id === article.category)?.name || article.category}
                        </span>
                        {article.verified && (
                          <span className="flex items-center px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                            <Shield className="h-3 w-3 mr-1" />
                            Verified
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">{article.summary}</p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-4">
                          <span className="font-medium text-blue-600">{article.source}</span>
                          <span className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {formatDate(article.publishedAt)}
                          </span>
                          <span>{article.readTime} min read</span>
                        </div>
                        <ExternalLink className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : !isLoading && !error ? (
            <div className="text-center py-12">
              <Newspaper className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No articles found</h3>
              <p className="text-gray-500">Try adjusting your search or category filter.</p>
            </div>
          ) : null}
        </div>
      </FluidContainer>

      {/* Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-4xl max-h-[90vh] overflow-y-auto w-full">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${
                      categories.find((c) => c.id === selectedArticle.category)?.color || "bg-gray-500"
                    } text-white`}
                  >
                    {categories.find((c) => c.id === selectedArticle.category)?.name || selectedArticle.category}
                  </span>
                  <span className="text-sm text-gray-500">{selectedArticle.source}</span>
                </div>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <img
                src={selectedArticle.imageUrl || "/placeholder.svg"}
                alt={selectedArticle.title}
                className="w-full h-64 object-cover rounded-lg mb-6"
              />

              <h1 className="text-3xl font-bold text-gray-900 mb-4">{selectedArticle.title}</h1>

              <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                <span className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {formatDate(selectedArticle.publishedAt)}
                </span>
                <span>{selectedArticle.readTime} min read</span>
                <a
                  href={selectedArticle.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="h-4 w-4 mr-1" />
                  Read original
                </a>
              </div>

              <div className="prose max-w-none">
                <p className="text-lg text-gray-700 mb-6 font-medium">{selectedArticle.summary}</p>
                <div className="text-gray-700 whitespace-pre-line leading-relaxed">{selectedArticle.content}</div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-500">
                  Source: <span className="font-medium">{selectedArticle.source}</span> | Image credit:{" "}
                  {selectedArticle.source}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
