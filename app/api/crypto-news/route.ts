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
  imageUrl?: string
  readTime: number
  verified: boolean
  tags: string[]
  author?: string
}

// Reliable crypto news sources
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

async function fetchRSSFeed(url: string): Promise<any[]> {
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "VP-Investments-News-Aggregator/1.0",
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const xmlText = await response.text()

    // Parse RSS XML (simplified parser)
    const items: any[] = []
    const itemRegex = /<item>([\s\S]*?)<\/item>/g
    let match

    while ((match = itemRegex.exec(xmlText)) !== null) {
      const itemXml = match[1]

      const getTagContent = (tag: string) => {
        const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i")
        const match = itemXml.match(regex)
        return match ? match[1].replace(/<!\[CDATA\[(.*?)\]\]>/g, "$1").trim() : ""
      }

      const title = getTagContent("title")
      const description = getTagContent("description")
      const link = getTagContent("link")
      const pubDate = getTagContent("pubDate")
      const category = getTagContent("category") || "general"

      // Extract image from description or media:content
      const imageRegex = /<img[^>]+src="([^">]+)"/i
      const imageMatch = description.match(imageRegex)
      const imageUrl = imageMatch ? imageMatch[1] : undefined

      if (title && description && link) {
        items.push({
          title,
          description,
          link,
          pubDate,
          category,
          imageUrl,
        })
      }
    }

    return items
  } catch (error) {
    console.error(`Error fetching RSS from ${url}:`, error)
    return []
  }
}

async function fetchArticleContent(url: string): Promise<string> {
  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": "VP-Investments-News-Aggregator/1.0",
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const html = await response.text()

    // Extract main content (simplified extraction)
    const contentRegex = /<article[^>]*>([\s\S]*?)<\/article>/i
    const match = html.match(contentRegex)

    if (match) {
      // Clean HTML tags and return text content
      return match[1]
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .substring(0, 2000) // Limit content length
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
  if (text.includes("defi") || text.includes("decentralized")) return "defi"
  if (text.includes("nft") || text.includes("token")) return "nft"
  if (text.includes("regulation") || text.includes("sec") || text.includes("government")) return "regulation"
  if (text.includes("trading") || text.includes("price") || text.includes("market")) return "market"
  if (text.includes("technology") || text.includes("blockchain")) return "technology"
  if (text.includes("institutional") || text.includes("bank")) return "institutional"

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

    // Fetch from all sources
    for (const source of CRYPTO_NEWS_SOURCES) {
      try {
        console.log(`Fetching from ${source.name}...`)
        const rssItems = await fetchRSSFeed(source.rss)

        for (const item of rssItems.slice(0, 5)) {
          // Limit per source
          // Only include articles with images
          if (!item.imageUrl) continue

          const content = await fetchArticleContent(item.link)
          if (!content) continue // Skip if we can't get content

          const articleCategory = categorizeArticle(item.title, item.description)

          // Filter by category if specified
          if (category !== "all" && articleCategory !== category) continue

          const article: NewsArticle = {
            id: `${source.name.toLowerCase().replace(/\s+/g, "-")}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            title: item.title,
            summary: item.description.replace(/<[^>]+>/g, "").substring(0, 200) + "...",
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

          allArticles.push(article)
        }
      } catch (error) {
        console.error(`Error processing ${source.name}:`, error)
      }
    }

    // Sort by publication date (newest first)
    allArticles.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())

    // Limit results
    const limitedArticles = allArticles.slice(0, limit)

    console.log(`Successfully fetched ${limitedArticles.length} verified articles`)

    return NextResponse.json({
      articles: limitedArticles,
      total: limitedArticles.length,
      sources: CRYPTO_NEWS_SOURCES.map((s) => s.name),
      lastUpdated: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error in crypto news API:", error)
    return NextResponse.json(
      { error: "Failed to fetch crypto news", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 },
    )
  }
}
