"use client"

import { useState, useEffect } from "react"
import { FluidContainer } from "@/components/fluid-container"
import { TrendingUp, Shield, Building, Zap, Search, Bookmark, Bell, Globe, Users, Newspaper } from "lucide-react"

interface NewsArticle {
  id: string
  title: string
  summary: string
  content: string
  source: string
  sourceUrl: string
  publishedAt: string
  category: string
  imageUrl?: string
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
    content:
      "The cryptocurrency market witnessed a historic moment as Bitcoin ETFs recorded their largest single-day inflow of $2.1 billion, signaling unprecedented institutional adoption. BlackRock's IBIT fund led the charge with $1.2 billion in inflows, followed by Fidelity's FBTC with $450 million. This surge comes amid growing confidence in Bitcoin as a store of value and hedge against inflation. Financial advisors report increased client interest in cryptocurrency exposure through regulated investment vehicles. The total assets under management for Bitcoin ETFs now exceed $85 billion, representing a 340% increase from launch. Industry experts predict this trend will continue as more institutional investors seek cryptocurrency exposure through traditional investment channels.",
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
    content:
      "Ethereum's highly anticipated Dencun upgrade has successfully implemented EIP-4844, introducing 'proto-danksharding' that significantly reduces transaction costs on Layer 2 networks. Average transaction fees on Arbitrum and Optimism have dropped from $2.50 to under $0.25, representing a 90% reduction. This improvement makes DeFi protocols more accessible to retail users who were previously priced out by high gas fees. The upgrade introduces 'blob space' that allows Layer 2 networks to post transaction data more efficiently. Polygon, Base, and other L2 solutions are reporting similar cost reductions. DeFi protocols like Uniswap and Aave are seeing increased activity as users return to take advantage of lower fees. The successful implementation marks a crucial step toward Ethereum's scalability roadmap.",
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
  // Add more articles as needed...
]

export default function CryptoNewsClient() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredNews, setFilteredNews] = useState<NewsArticle[]>(mockNews)
  const [isLoading, setIsLoading] = useState(true)
  const [viewMode, setViewMode] = useState<"grid" | "list">("list")
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null)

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
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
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
          {/* Search and Filter Bar */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
            <div className="flex flex-col lg:flex-row gap-4">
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

          {/* Rest of the component with news articles, featured article, sidebar, etc. */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="space-y-6">
                {filteredNews.map((article) => (
                  <article
                    key={article.id}
                    className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all group cursor-pointer"
                    onClick={() => setSelectedArticle(article)}
                  >
                    <div className="md:flex">
                      {article.imageUrl && (
                        <div className="md:w-1/3">
                          <img
                            src={article.imageUrl || "/placeholder.svg"}
                            alt={article.title}
                            className="w-full h-48 md:h-full object-cover"
                          />
                        </div>
                      )}
                      <div className={`${article.imageUrl ? "md:w-2/3" : "w-full"} p-6`}>
                        <div className="flex items-center gap-2 mb-3">
                          <span
                            className={`px-2 py-1 text-xs font-medium rounded-full ${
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
                        <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-600 line-clamp-2">
                          {article.title}
                        </h3>
                        <p className="text-gray-600 mb-4 line-clamp-2">{article.summary}</p>
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <div className="flex items-center gap-3">
                            <span>{formatDate(article.publishedAt)}</span>
                            <span>{article.readTime} min read</span>
                            <span className="font-medium text-blue-600">{article.source}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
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
            </div>
          </div>
        </div>
      </FluidContainer>

      {/* Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900">{selectedArticle.title}</h1>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="prose max-w-none">
                <p className="text-lg text-gray-700 mb-6">{selectedArticle.summary}</p>
                <div className="text-gray-700 whitespace-pre-line">{selectedArticle.content}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
