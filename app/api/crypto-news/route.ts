import { type NextRequest, NextResponse } from "next/server"

interface NewsSource {
  name: string
  url: string
  rss: string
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

// Reliable crypto news sources with RSS feeds
const CRYPTO_NEWS_SOURCES: NewsSource[] = [
  {
    name: "CoinDesk",
    url: "https://www.coindesk.com",
    rss: "https://www.coindesk.com/arc/outboundfeeds/rss/",
    verified: true,
    reliability: 95,
  },
  {
    name: "CoinTelegraph",
    url: "https://cointelegraph.com",
    rss: "https://cointelegraph.com/rss",
    verified: true,
    reliability: 90,
  },
  {
    name: "The Block",
    url: "https://www.theblock.co",
    rss: "https://www.theblock.co/rss.xml",
    verified: true,
    reliability: 95,
  },
  {
    name: "Decrypt",
    url: "https://decrypt.co",
    rss: "https://decrypt.co/feed",
    verified: true,
    reliability: 88,
  },
  {
    name: "Bitcoin Magazine",
    url: "https://bitcoinmagazine.com",
    rss: "https://bitcoinmagazine.com/feed",
    verified: true,
    reliability: 92,
  },
  {
    name: "CryptoSlate",
    url: "https://cryptoslate.com",
    rss: "https://cryptoslate.com/feed/",
    verified: true,
    reliability: 85,
  },
]

async function fetchRSSFeed(source: NewsSource): Promise<any[]> {
  try {
    const response = await fetch(source.rss, {
      headers: {
        "User-Agent": "VP-Investments-News-Aggregator/1.0",
        Accept: "application/rss+xml, application/xml, text/xml",
      },
      next: { revalidate: 300 }, // Cache for 5 minutes
    })

    if (!response.ok) {
      console.error(`Failed to fetch ${source.name}: ${response.status}`)
      return []
    }

    const xmlText = await response.text()
    const items: any[] = []

    // Parse RSS XML
    const itemRegex = /<item>([\s\S]*?)<\/item>/g
    let match

    while ((match = itemRegex.exec(xmlText)) !== null) {
      const itemXml = match[1]

      const getTagContent = (tag: string) => {
        const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i")
        const match = itemXml.match(regex)
        if (!match) return ""

        let content = match[1]
        content = content.replace(/<!\[CDATA\[(.*?)\]\]>/g, "$1")
        content = content
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/&amp;/g, "&")
          .replace(/&quot;/g, '"')
        return content.trim()
      }

      const title = getTagContent("title")
      const description = getTagContent("description")
      const link = getTagContent("link")
      const pubDate = getTagContent("pubDate")
      const category = getTagContent("category") || "general"

      // Extract image from multiple sources
      let imageUrl = ""

      // Try media:content first
      const mediaMatch = itemXml.match(/<media:content[^>]+url="([^"]+)"/i)
      if (mediaMatch) {
        imageUrl = mediaMatch[1]
      } else {
        // Try img tag in description
        const imgMatch = description.match(/<img[^>]+src="([^"]+)"/i)
        if (imgMatch) {
          imageUrl = imgMatch[1]
        } else {
          // Try enclosure
          const enclosureMatch = itemXml.match(/<enclosure[^>]+url="([^"]+)"[^>]+type="image/i)
          if (enclosureMatch) {
            imageUrl = enclosureMatch[1]
          }
        }
      }

      // Only include articles with images and valid content
      if (title && description && link && imageUrl) {
        const cleanDescription = description
          .replace(/<[^>]+>/g, " ")
          .replace(/\s+/g, " ")
          .trim()

        items.push({
          title,
          description: cleanDescription,
          link,
          pubDate,
          category,
          imageUrl,
          source: source,
        })
      }
    }

    return items
  } catch (error) {
    console.error(`Error fetching RSS from ${source.name}:`, error)
    return []
  }
}

async function fetchArticleContent(url: string): Promise<string> {
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "VP-Investments-News-Aggregator/1.0",
      },
      next: { revalidate: 3600 }, // Cache for 1 hour
    })

    if (!response.ok) {
      return ""
    }

    const html = await response.text()

    // Extract main content using multiple strategies
    let content = ""

    // Try article tag first
    const articleMatch = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i)
    if (articleMatch) {
      content = articleMatch[1]
    } else {
      // Try main content div patterns
      const contentPatterns = [
        /<div[^>]*class="[^"]*content[^"]*"[^>]*>([\s\S]*?)<\/div>/i,
        /<div[^>]*class="[^"]*post[^"]*"[^>]*>([\s\S]*?)<\/div>/i,
        /<div[^>]*class="[^"]*entry[^"]*"[^>]*>([\s\S]*?)<\/div>/i,
      ]

      for (const pattern of contentPatterns) {
        const match = html.match(pattern)
        if (match) {
          content = match[1]
          break
        }
      }
    }

    if (content) {
      // Clean HTML and extract text
      content = content
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
        .replace(/<nav[^>]*>[\s\S]*?<\/nav>/gi, "")
        .replace(/<footer[^>]*>[\s\S]*?<\/footer>/gi, "")
        .replace(/<aside[^>]*>[\s\S]*?<\/aside>/gi, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim()

      return content.substring(0, 5000) // Limit content length
    }

    return ""
  } catch (error) {
    console.error(`Error fetching content from ${url}:`, error)
    return ""
  }
}

function findSimilarArticles(articles: any[], targetTitle: string, threshold = 0.6): any[] {
  const targetWords = targetTitle.toLowerCase().split(/\s+/)
  const similar: any[] = []

  for (const article of articles) {
    const articleWords = article.title.toLowerCase().split(/\s+/)
    let matchCount = 0

    for (const word of targetWords) {
      if (word.length > 3 && articleWords.some((w) => w.includes(word) || word.includes(w))) {
        matchCount++
      }
    }

    const similarity = matchCount / Math.max(targetWords.length, articleWords.length)
    if (similarity >= threshold) {
      similar.push({ ...article, similarity })
    }
  }

  return similar.sort((a, b) => b.similarity - a.similarity)
}

function categorizeArticle(title: string, description: string): string {
  const text = (title + " " + description).toLowerCase()

  if (text.includes("bitcoin") || text.includes("btc")) return "bitcoin"
  if (text.includes("ethereum") || text.includes("eth")) return "ethereum"
  if (text.includes("defi") || text.includes("decentralized finance")) return "defi"
  if (text.includes("nft") || text.includes("non-fungible")) return "nft"
  if (text.includes("regulation") || text.includes("sec") || text.includes("government") || text.includes("legal"))
    return "regulation"
  if (text.includes("trading") || text.includes("price") || text.includes("market") || text.includes("exchange"))
    return "market"
  if (text.includes("technology") || text.includes("blockchain") || text.includes("protocol")) return "technology"
  if (text.includes("institutional") || text.includes("bank") || text.includes("etf")) return "institutional"

  return "general"
}

function calculateReadTime(content: string): number {
  const wordsPerMinute = 200
  const wordCount = content.split(/\s+/).length
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute))
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category") || "all"
    const limit = Number.parseInt(searchParams.get("limit") || "20")

    console.log("Fetching crypto news from verified sources...")

    // Fetch from all sources in parallel
    const sourcePromises = CRYPTO_NEWS_SOURCES.map(async (source) => {
      try {
        console.log(`Fetching from ${source.name}...`)
        const rssItems = await fetchRSSFeed(source)
        return rssItems.slice(0, 10) // Limit per source
      } catch (error) {
        console.error(`Error processing ${source.name}:`, error)
        return []
      }
    })

    const sourceResults = await Promise.all(sourcePromises)
    const allRawArticles = sourceResults.flat()

    console.log(`Found ${allRawArticles.length} raw articles`)

    // Group similar articles and verify from multiple sources
    const verifiedArticles: NewsArticle[] = []
    const processedTitles = new Set<string>()

    for (const article of allRawArticles) {
      if (processedTitles.has(article.title)) continue

      // Find similar articles from other sources
      const similarArticles = findSimilarArticles(allRawArticles, article.title, 0.5)

      // Only include articles verified by at least 3 sources
      if (similarArticles.length >= 3) {
        try {
          // Fetch full content from the primary source
          const content = await fetchArticleContent(article.link)
          if (!content || content.length < 300) continue

          const articleCategory = categorizeArticle(article.title, article.description)

          // Filter by category if specified
          if (category !== "all" && articleCategory !== category) continue

          // Create verified article with multiple sources
          const verifiedArticle: NewsArticle = {
            id: `verified-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            title: article.title,
            summary: article.description.substring(0, 300) + (article.description.length > 300 ? "..." : ""),
            content: content,
            sources: similarArticles.map((a) => a.source).slice(0, 5), // Up to 5 sources
            sourceUrls: similarArticles.map((a) => a.link).slice(0, 5),
            publishedAt: article.pubDate || new Date().toISOString(),
            category: articleCategory,
            imageUrl: article.imageUrl,
            readTime: calculateReadTime(content),
            verified: true,
            tags: [articleCategory, ...similarArticles.map((a) => a.source.name.toLowerCase())],
            author: article.source.name,
            verificationCount: similarArticles.length,
          }

          verifiedArticles.push(verifiedArticle)

          // Mark all similar titles as processed
          similarArticles.forEach((a) => processedTitles.add(a.title))
        } catch (error) {
          console.error(`Error processing article: ${article.title}`, error)
        }
      }
    }

    // Sort by verification count and publication date
    verifiedArticles.sort((a, b) => {
      if (a.verificationCount !== b.verificationCount) {
        return b.verificationCount - a.verificationCount
      }
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    })

    // Limit results
    const limitedArticles = verifiedArticles.slice(0, limit)

    console.log(`Successfully verified ${limitedArticles.length} articles from multiple sources`)

    return NextResponse.json({
      articles: limitedArticles,
      total: limitedArticles.length,
      sources: CRYPTO_NEWS_SOURCES.map((s) => s.name),
      lastUpdated: new Date().toISOString(),
      verificationInfo: {
        minimumSources: 3,
        totalSourcesChecked: CRYPTO_NEWS_SOURCES.length,
        averageVerificationCount:
          limitedArticles.length > 0
            ? Math.round(limitedArticles.reduce((sum, a) => sum + a.verificationCount, 0) / limitedArticles.length)
            : 0,
      },
    })
  } catch (error) {
    console.error("Error in crypto news API:", error)
    return NextResponse.json(
      {
        error: "Failed to fetch crypto news",
        details: error instanceof Error ? error.message : "Unknown error",
        articles: [],
        total: 0,
        sources: [],
        lastUpdated: new Date().toISOString(),
      },
      { status: 500 },
    )
  }
}
