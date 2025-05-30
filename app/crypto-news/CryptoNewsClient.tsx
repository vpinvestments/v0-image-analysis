"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { FluidContainer } from "@/components/fluid-container"
import {
  TrendingUp,
  Shield,
  Building,
  Zap,
  Search,
  Bookmark,
  Bell,
  Globe,
  Users,
  Newspaper,
  X,
  ExternalLink,
  CheckCircle,
  Clock,
  RefreshCw,
} from "lucide-react"

interface NewsSource {
  name: string
  url: string
  verified: boolean
  reliability: number
}

interface NewsArticle {
  id: string
  title: string
  summary: string
  content: string
  sources: NewsSource[]
  sourceUrls: string[]
  publishedAt: string
  category: string
  imageUrl: string
  readTime: number
  verified: boolean
  tags: string[]
  author?: string
  verificationCount: number
}

const categories = [
  { id: "all", name: "All News", icon: Newspaper, color: "bg-blue-500", count: 24 },
  { id: "market", name: "Market", icon: TrendingUp, color: "bg-green-500", count: 8 },
  { id: "technology", name: "Tech", icon: Zap, color: "bg-purple-500", count: 6 },
  { id: "regulation", name: "Regulation", icon: Shield, color: "bg-red-500", count: 4 },
  { id: "defi", name: "DeFi", icon: Building, color: "bg-indigo-500", count: 3 },
  { id: "institutional", name: "Institutional", icon: Users, color: "bg-gray-600", count: 3 },
]

export default function CryptoNewsClient() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [news, setNews] = useState<NewsArticle[]>([])
  const [filteredNews, setFilteredNews] = useState<NewsArticle[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null)
  const [verificationInfo, setVerificationInfo] = useState<any>(null)
  const [lastUpdated, setLastUpdated] = useState<string>("")
  const [nextUpdate, setNextUpdate] = useState<number>(0)

  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const countdownRef = useRef<NodeJS.Timeout | null>(null)

  const loadNews = useCallback(
    async (isManualRefresh = false) => {
      try {
        if (isManualRefresh) {
          setIsRefreshing(true)
        } else if (news.length === 0) {
          setIsLoading(true)
        }

        setError(null)

        const response = await fetch("/api/crypto-news", {
          cache: "no-store",
          headers: {
            "Cache-Control": "no-cache",
          },
        })

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }

        const data = await response.json()

        if (data.error) {
          throw new Error(data.error)
        }

        setNews(data.articles || [])
        setVerificationInfo(data.verificationInfo)
        setLastUpdated(new Date().toLocaleTimeString())
        setNextUpdate(Date.now() + 5 * 60 * 1000) // 5 minutes from now

        console.log(`Loaded ${data.articles?.length || 0} verified articles`)
      } catch (err) {
        console.error("Error fetching news:", err)
        setError(err instanceof Error ? err.message : "Failed to load verified news. Please try again later.")
      } finally {
        setIsLoading(false)
        setIsRefreshing(false)
      }
    },
    [news.length],
  )

  // Auto-refresh every 5 minutes
  useEffect(() => {
    // Initial load
    loadNews()

    // Set up auto-refresh interval
    intervalRef.current = setInterval(
      () => {
        console.log("Auto-refreshing news...")
        loadNews()
      },
      5 * 60 * 1000,
    ) // 5 minutes

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      if (countdownRef.current) {
        clearInterval(countdownRef.current)
      }
    }
  }, [loadNews])

  // Countdown timer for next update
  useEffect(() => {
    if (nextUpdate > 0) {
      countdownRef.current = setInterval(() => {
        const now = Date.now()
        if (now >= nextUpdate) {
          setNextUpdate(0)
          if (countdownRef.current) {
            clearInterval(countdownRef.current)
          }
        }
      }, 1000)

      return () => {
        if (countdownRef.current) {
          clearInterval(countdownRef.current)
        }
      }
    }
  }, [nextUpdate])

  // Filter news based on category and search
  useEffect(() => {
    let filtered = news

    if (selectedCategory !== "all") {
      filtered = filtered.filter((article) => article.category?.toLowerCase() === selectedCategory.toLowerCase())
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (article) =>
          article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.tags?.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())),
      )
    }

    setFilteredNews(filtered)
  }, [selectedCategory, searchTerm, news])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`
    return date.toLocaleDateString()
  }

  const getTimeUntilNextUpdate = () => {
    if (nextUpdate === 0) return ""
    const remaining = Math.max(0, nextUpdate - Date.now())
    const minutes = Math.floor(remaining / 60000)
    const seconds = Math.floor((remaining % 60000) / 1000)
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  }

  const handleManualRefresh = () => {
    if (!isRefreshing && !isLoading) {
      loadNews(true)
    }
  }

  if (isLoading && news.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="animate-pulse">
          <div className="bg-gradient-to-r from-blue-600 to-green-600 h-32"></div>
          <FluidContainer>
            <div className="py-8 space-y-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          </FluidContainer>
        </div>
      </div>
    )
  }

  if (error && news.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => loadNews(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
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
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Verified Crypto News</h1>
              <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-6">
                Multi-source verified cryptocurrency news with complete transparency and source attribution
              </p>
              {verificationInfo && (
                <div className="flex justify-center">
                  <div className="bg-white/20 px-6 py-3 rounded-lg">
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Min. {verificationInfo.minimumSources} Sources
                      </div>
                      <div className="flex items-center">
                        <Shield className="h-4 w-4 mr-2" />
                        {verificationInfo.totalSourcesChecked} Sources Checked
                      </div>
                      <div className="flex items-center">
                        <Globe className="h-4 w-4 mr-2" />
                        Avg. {verificationInfo.averageVerificationCount} Verifications
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </FluidContainer>
      </div>

      <FluidContainer>
        <div className="py-8">
          {/* Status Bar with Refresh Button */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  Last updated: {lastUpdated}
                </div>
                {nextUpdate > 0 && (
                  <div className="flex items-center">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Next update in: {getTimeUntilNextUpdate()}
                  </div>
                )}
                <div className="flex items-center">
                  <Newspaper className="h-4 w-4 mr-2" />
                  {news.length} verified articles
                </div>
              </div>
              <button
                onClick={handleManualRefresh}
                disabled={isRefreshing || isLoading}
                className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isRefreshing || isLoading
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-blue-50 text-blue-600 hover:bg-blue-100"
                }`}
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
                {isRefreshing ? "Refreshing..." : "Refresh Now"}
              </button>
            </div>
            {error && (
              <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}
          </div>

          {/* Search and Filter Bar */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
            <div className="flex flex-col lg:flex-row gap-4 mb-6">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search verified news, cryptocurrencies, or topics..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500"
                  />
                </div>
              </div>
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

            <div className="flex flex-wrap gap-3">
              {categories.map((category) => {
                const IconComponent = category.icon
                const categoryCount = news.filter(
                  (article) => category.id === "all" || article.category?.toLowerCase() === category.id.toLowerCase(),
                ).length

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
                    <span className="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">{categoryCount}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* News Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.length > 0 ? (
              filteredNews.map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all group cursor-pointer"
                  onClick={() => setSelectedArticle(article)}
                >
                  <div className="relative">
                    <img
                      src={article.imageUrl || "/placeholder.svg?height=300&width=500&text=Crypto+News"}
                      alt={article.title}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = "/placeholder.svg?height=300&width=500&text=" + encodeURIComponent(article.title)
                      }}
                    />
                    <div className="absolute top-3 left-3 flex items-center bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      {article.verificationCount} Sources
                    </div>
                    <div className="absolute top-3 right-3 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                      {article.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{article.summary}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {formatDate(article.publishedAt)}
                        </div>
                        <span>{article.readTime} min read</span>
                      </div>
                      <div className="flex items-center text-green-600 font-medium">
                        <Shield className="h-3 w-3 mr-1" />
                        Verified
                      </div>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <Newspaper className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No verified articles found</h3>
                <p className="text-gray-500">
                  {searchTerm || selectedCategory !== "all"
                    ? "Try adjusting your search or filter criteria"
                    : "Check back later for new verified articles"}
                </p>
              </div>
            )}
          </div>
        </div>
      </FluidContainer>

      {/* Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-200 flex-shrink-0">
              <div className="flex items-start justify-between">
                <div className="flex-1 pr-4">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex items-center">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Verified by {selectedArticle.verificationCount} sources
                    </span>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                      {selectedArticle.category}
                    </span>
                  </div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{selectedArticle.title}</h1>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{formatDate(selectedArticle.publishedAt)}</span>
                    <span>{selectedArticle.readTime} min read</span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto">
              {/* Article Image */}
              <div className="relative h-64 bg-gray-100">
                <img
                  src={selectedArticle.imageUrl || "/placeholder.svg?height=300&width=600&text=Crypto+News"}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src =
                      "/placeholder.svg?height=300&width=600&text=" + encodeURIComponent(selectedArticle.title)
                  }}
                />
              </div>

              {/* Article Content */}
              <div className="p-6">
                <div className="prose max-w-none mb-8">
                  <p className="text-lg text-gray-700 mb-6 font-medium">{selectedArticle.summary}</p>
                  <div className="text-gray-700 whitespace-pre-line leading-relaxed">{selectedArticle.content}</div>
                </div>

                {/* Sources Section */}
                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                    <Shield className="h-5 w-5 mr-2 text-green-500" />
                    Verified Sources ({selectedArticle.sources.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedArticle.sources.map((source, index) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-gray-900">{source.name}</h4>
                            <p className="text-sm text-gray-500">Reliability: {source.reliability}%</p>
                          </div>
                          {selectedArticle.sourceUrls[index] && (
                            <a
                              href={selectedArticle.sourceUrls[index]}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:text-blue-800 p-2 rounded-lg hover:bg-blue-50"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>Verification Process:</strong> This article has been cross-referenced and verified across{" "}
                      {selectedArticle.verificationCount} independent sources to ensure accuracy and reliability.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
