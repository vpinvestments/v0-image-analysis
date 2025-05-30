"use client"

import { useState, useEffect } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Loader2, Calendar, User, Clock } from "lucide-react"
import type { NewsArticle } from "@/types/NewsArticle"

export default function CryptoNewsClient() {
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [categories, setCategories] = useState<string[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true)
        const response = await fetch(`/api/news?category=${selectedCategory}`)
        if (!response.ok) {
          throw new Error("Failed to fetch news")
        }
        const data = await response.json()
        setArticles(data.articles || [])

        // Extract unique categories if we're on the "all" tab
        if (selectedCategory === "all" && data.categories) {
          setCategories(["all", ...data.categories])
        }
      } catch (error) {
        console.error("Error fetching crypto news:", error)
        setError("Failed to load news articles. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [selectedCategory])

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
      </div>

      <Tabs defaultValue="all" value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
        <div className="flex justify-center">
          <TabsList className="mb-4 overflow-x-auto">
            <TabsTrigger value="all">All News</TabsTrigger>
            {categories
              .filter((cat) => cat !== "all")
              .map((category) => (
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
            </div>
          ) : error ? (
            <div className="mx-auto max-w-md rounded-lg bg-destructive/10 p-4 text-center text-destructive">
              <p>{error}</p>
            </div>
          ) : articles.length === 0 ? (
            <div className="mx-auto max-w-md rounded-lg bg-muted p-8 text-center">
              <p className="text-muted-foreground">No news articles found in this category.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <Card
                  key={article.id}
                  className="overflow-hidden transition-all hover:shadow-md"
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
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="capitalize">
                        {article.category || "General"}
                      </Badge>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="mr-1 h-3 w-3" />
                        {article.publishedAt ? getTimeAgo(article.publishedAt.toString()) : "Recently"}
                      </div>
                    </div>
                    <CardTitle className="line-clamp-2 cursor-pointer hover:text-primary">{article.title}</CardTitle>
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
                    {selectedArticle.publishedAt
                      ? formatDate(selectedArticle.publishedAt.toString())
                      : formatDate(selectedArticle.createdAt.toString())}
                  </span>
                  <span className="flex items-center text-xs text-muted-foreground">
                    <User className="mr-1 h-3 w-3" />
                    {selectedArticle.author || "VP Investments"}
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
