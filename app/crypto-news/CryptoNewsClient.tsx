"use client"

import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Loader2, Calendar, User, Clock, CheckCircle, RefreshCw } from "lucide-react"
import type { NewsArticle } from "@/types/NewsArticle"

interface NewsResponse {
  articles: NewsArticle[]
  total: number
  categories: string[]
  sources: string[]
  lastUpdated: string
  verificationInfo: {
    minimumSources: number
    totalSourcesChecked: number
    averageVerificationCount: number
    timeframe: string
    verificationCriteria: string
  }
}

export default function CryptoNewsClient() {
  const [newsData, setNewsData] = useState<NewsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  const fetchNews = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch(`/api/crypto-news?category=${selectedCategory}&limit=20&t=${Date.now()}`)
      if (!response.ok) {
        throw new Error("Failed to fetch news")
      }
      const data: NewsResponse = await response.json()
      setNewsData(data)
    } catch (error) {
      console.error("Error fetching crypto news:", error)
      setError("Failed to load news articles. Please try again later.")
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchNews()
  }, [selectedCategory])

  const handleRefresh = async () => {
    setRefreshing(true)
    await fetchNews()
  }

  const handleArticleClick = (article: NewsArticle) => {
    setSelectedArticle(article)
    setDialogOpen(true)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const getTimeAgo = (dateString: string) => {
    const now = new Date()
    const publishedDate = new Date(dateString)
    const diffInSeconds = Math.floor((now.getTime() - publishedDate.getTime()) / 1000)

    if (diffInSeconds < 60) {
      return `${diffInSeconds} seconds ago`
    } else if (diffInSeconds < 3600) {
      return `${Math.floor(diffInSeconds / 60)} minutes ago`
    } else if (diffInSeconds < 86400) {
      return `${Math.floor(diffInSeconds / 3600)} hours ago`
    } else {
      return `${Math.floor(diffInSeconds / 86400)} days ago`
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-3xl font-bold md:text-4xl">Cryptocurrency News</h1>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          Stay updated with the latest cryptocurrency and blockchain news from verified sources.
        </p>

        {/* Verification Info Banner */}
        {newsData?.verificationInfo && (
          <div className="mx-auto mt-4 max-w-4xl rounded-lg bg-green-50 border border-green-200 p-4">
            <div className="flex items-center justify-center gap-2 mb-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <span className="font-semibold text-green-800">Verified News Sources</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-green-700">
              <div className="text-center">
                <div className="font-medium">{newsData.verificationInfo.minimumSources}+ Sources</div>
                <div className="text-xs">Per Article</div>
              </div>
              <div className="text-center">
                <div className="font-medium">{newsData.verificationInfo.timeframe}</div>
                <div className="text-xs">Fresh Content</div>
              </div>
              <div className="text-center">
                <div className="font-medium">{newsData.verificationInfo.totalSourcesChecked} Sources</div>
                <div className="text-xs">Cross-Referenced</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Refresh Button */}
      <div className="mb-6 flex justify-between items-center">
        <div className="text-sm text-muted-foreground">
          {newsData?.lastUpdated && <>Last updated: {formatDate(newsData.lastUpdated)}</>}
        </div>
        <Button onClick={handleRefresh} disabled={refreshing} variant="outline" size="sm">
          <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      <Tabs defaultValue="all" value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
        <div className="flex justify-center">
          <TabsList className="mb-4 overflow-x-auto">
            <TabsTrigger value="all">All News ({newsData?.total || 0})</TabsTrigger>
            {newsData?.categories?.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value={selectedCategory}>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="ml-2">Loading verified news...</span>
            </div>
          ) : error ? (
            <div className="mx-auto max-w-md rounded-lg bg-destructive/10 p-4 text-center text-destructive">
              <p>{error}</p>
            </div>
          ) : !newsData?.articles || newsData.articles.length === 0 ? (
            <div className="mx-auto max-w-md rounded-lg bg-muted p-8 text-center">
              <p className="text-muted-foreground">
                No verified news articles found in the last 24 hours for this category.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {newsData.articles.map((article) => (
                <Card
                  key={article.id}
                  className="overflow-hidden transition-all hover:shadow-md cursor-pointer"
                  onClick={() => handleArticleClick(article)}
                >
                  <div className="aspect-video overflow-hidden bg-muted">
                    {article.imageUrl ? (
                      <img
                        src={article.imageUrl || "/placeholder.svg"}
                        alt={article.title}
                        className="h-full w-full object-cover transition-transform hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-4 text-center">
                        <p className="text-lg font-medium text-blue-800">{article.category || "Cryptocurrency News"}</p>
                      </div>
                    )}
                  </div>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="capitalize">
                        {article.category || "General"}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3 text-green-600" />
                        <span className="text-xs text-green-600">{article.verificationCount} sources</span>
                      </div>
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground mb-2">
                      <Clock className="mr-1 h-3 w-3" />
                      {getTimeAgo(article.publishedAt)}
                    </div>
                    <CardTitle className="line-clamp-2 hover:text-primary">{article.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="pb-2">
                    <CardDescription className="line-clamp-3">{article.summary}</CardDescription>
                  </CardContent>
                  <CardFooter className="flex items-center justify-between pt-0">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <User className="mr-1 h-3 w-3" />
                      {article.author || "VP Investments"}
                    </div>
                    <Button variant="ghost" size="sm" className="text-xs">
                      Read More
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Article Detail Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[700px]">
          {selectedArticle && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl font-bold sm:text-2xl">{selectedArticle.title}</DialogTitle>
                <DialogDescription className="flex flex-wrap items-center gap-2 pt-2">
                  <Badge variant="outline" className="capitalize">
                    {selectedArticle.category || "General"}
                  </Badge>
                  <span className="flex items-center text-xs text-muted-foreground">
                    <Calendar className="mr-1 h-3 w-3" />
                    {formatDate(selectedArticle.publishedAt)}
                  </span>
                  <span className="flex items-center text-xs text-muted-foreground">
                    <User className="mr-1 h-3 w-3" />
                    {selectedArticle.author || "VP Investments"}
                  </span>
                  <span className="flex items-center text-xs text-green-600">
                    <CheckCircle className="mr-1 h-3 w-3" />
                    Verified by {selectedArticle.verificationCount} sources
                  </span>
                </DialogDescription>
              </DialogHeader>

              {selectedArticle.imageUrl && (
                <div className="mb-4 overflow-hidden rounded-md">
                  <img
                    src={selectedArticle.imageUrl || "/placeholder.svg"}
                    alt={selectedArticle.title}
                    className="h-auto w-full object-cover"
                  />
                </div>
              )}

              <div className="prose prose-sm max-w-none dark:prose-invert sm:prose-base">
                {selectedArticle.content.split("\n\n").map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <Separator className="my-4" />

              {/* Source Verification */}
              <div className="mb-4">
                <h4 className="font-semibold mb-2 flex items-center">
                  <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
                  Verified Sources
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  {selectedArticle.sources?.map((source, index) => (
                    <div key={index} className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      {source.name}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {selectedArticle.tags?.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
