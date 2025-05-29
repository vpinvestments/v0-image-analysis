"use client"

import { useState, useEffect } from "react"
import { FluidContainer } from "@/components/fluid-container"
import { TrendingUp, Shield, Building, Zap, Search, Bookmark, Bell, Globe, Users, Newspaper } from "lucide-react"
import type { NewsArticle } from "@/types/NewsArticle"
import { fetchCryptoNews } from "@/lib/fetchCryptoNews"
import NewsCard from "@/components/NewsCard"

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
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadNews = async () => {
      try {
        setIsLoading(true)
        const newsData = await fetchCryptoNews()
        setNews(newsData)
        setFilteredNews(newsData)
      } catch (err) {
        setError("Failed to load news. Please try again later.")
        console.error("Error fetching news:", err)
      } finally {
        setIsLoading(false)
      }
    }

    loadNews()
  }, [])

  useEffect(() => {
    let filtered = news

    if (selectedCategory !== "all") {
      filtered = filtered.filter((article) => article.category?.toLowerCase() === selectedCategory.toLowerCase())
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (article) =>
          article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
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

  if (isLoading) {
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

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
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
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Crypto News</h1>
              <p className="text-blue-100 text-lg max-w-2xl mx-auto">
                Stay updated with the latest verified cryptocurrency and blockchain news from trusted sources
              </p>
            </div>
            <div className="flex justify-center mt-8">
              <div className="flex items-center space-x-6 text-sm">
                <div className="flex items-center bg-white/20 px-4 py-2 rounded-lg">
                  <Globe className="h-4 w-4 mr-2" />
                  Verified Sources
                </div>
                <div className="flex items-center bg-white/20 px-4 py-2 rounded-lg">
                  <Shield className="h-4 w-4 mr-2" />
                  Real-time Updates
                </div>
                <div className="flex items-center bg-white/20 px-4 py-2 rounded-lg">
                  <Newspaper className="h-4 w-4 mr-2" />
                  {news.length} Articles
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
                  </button>
                )
              })}
            </div>
          </div>

          {/* News Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.length > 0 ? (
              filteredNews.map((article, index) => <NewsCard key={article.url || index} article={article} />)
            ) : (
              <div className="col-span-full text-center py-12">
                <Newspaper className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No articles found</h3>
                <p className="text-gray-500">
                  {searchTerm || selectedCategory !== "all"
                    ? "Try adjusting your search or filter criteria"
                    : "Check back later for new articles"}
                </p>
              </div>
            )}
          </div>
        </div>
      </FluidContainer>
    </div>
  )
}
