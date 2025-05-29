import { type NextRequest, NextResponse } from "next/server"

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

// Reliable crypto news sources with RSS feeds
const CRYPTO_NEWS_SOURCES = [
  {
    name: "CoinDesk",
    url: "https://www.coindesk.com",
    rss: "https://www.coindesk.com/arc/outboundfeeds/rss/",
    verified: true,
  },
  {
    name: "CoinTelegraph",
    url: "https://cointelegraph.com",
    rss: "https://cointelegraph.com/rss",
    verified: true,
  },
  {
    name: "The Block",
    url: "https://www.theblock.co",
    rss: "https://www.theblock.co/rss.xml",
    verified: true,
  },
  {
    name: "Decrypt",
    url: "https://decrypt.co",
    rss: "https://decrypt.co/feed",
    verified: true,
  },
]

async function fetchRSSFeed(source: (typeof CRYPTO_NEWS_SOURCES)[0]): Promise<any[]> {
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
        // Remove CDATA wrapper if present
        content = content.replace(/<!\[CDATA\[(.*?)\]\]>/g, "$1")
        // Decode HTML entities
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

      // Extract image from description, media:content, or enclosure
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
        // Clean description of HTML tags for summary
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
          source: source.name,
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

      return content.substring(0, 3000) // Limit content length
    }

    return ""
  } catch (error) {
    console.error(`Error fetching content from ${url}:`, error)
    return ""
  }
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

    const allArticles: NewsArticle[] = []

    // Fetch from all sources in parallel
    const sourcePromises = CRYPTO_NEWS_SOURCES.map(async (source) => {
      try {
        console.log(`Fetching from ${source.name}...`)
        const rssItems = await fetchRSSFeed(source)

        const articlePromises = rssItems.slice(0, 8).map(async (item) => {
          try {
            // Fetch full article content
            const content = await fetchArticleContent(item.link)
            if (!content || content.length < 200) {
              return null // Skip articles without sufficient content
            }

            const articleCategory = categorizeArticle(item.title, item.description)

            // Filter by category if specified
            if (category !== "all" && articleCategory !== category) {
              return null
            }

            const article: NewsArticle = {
              id: `${source.name.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
              title: item.title,
              summary: item.description.substring(0, 300) + (item.description.length > 300 ? "..." : ""),
              content: content,
              source: source.name,
              sourceUrl: item.link,
              publishedAt: item.pubDate || new Date().toISOString(),
              category: articleCategory,
              imageUrl: item.imageUrl,
              readTime: calculateReadTime(content),
              verified: source.verified,
              tags: [articleCategory, source.name.toLowerCase()],
              author: source.name,
            }

            return article
          } catch (error) {
            console.error(`Error processing article from ${source.name}:`, error)
            return null
          }
        })

        const articles = await Promise.all(articlePromises)
        return articles.filter(Boolean) as NewsArticle[]
      } catch (error) {
        console.error(`Error processing ${source.name}:`, error)
        return []
      }
    })

    const sourceResults = await Promise.all(sourcePromises)
    sourceResults.forEach((articles) => allArticles.push(...articles))

    // Sort by publication date (newest first)
    allArticles.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())

    // Limit results
    const limitedArticles = allArticles.slice(0, limit)

    console.log(`Successfully fetched ${limitedArticles.length} verified articles with images`)

    return NextResponse.json({
      articles: limitedArticles,
      total: limitedArticles.length,
      sources: CRYPTO_NEWS_SOURCES.map((s) => s.name),
      lastUpdated: new Date().toISOString(),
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
