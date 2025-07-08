// Real-time cryptocurrency data integration with multiple free APIs

export interface CryptoPrice {
  symbol: string
  price: number
  change24h: number
  changePercent24h: number
  volume24h: number
  marketCap: number
  high24h: number
  low24h: number
  lastUpdate: number
}

export interface TechnicalIndicatorData {
  rsi: number
  sma20: number
  sma50: number
  ema12: number
  ema26: number
  macd: {
    macd: number
    signal: number
    histogram: number
  }
  bollinger: {
    upper: number
    middle: number
    lower: number
  }
}

export interface SocialSentimentData {
  overall: number
  reddit: number
  news: number
  mentions: number
  positiveRatio: number
  negativeRatio: number
  neutralRatio: number
  trendingScore: number
  sources: string[]
}

class CryptoDataAPI {
  private coingeckoBase = "https://api.coingecko.com/api/v3"
  private alphaVantageBase = "https://www.alphavantage.co/query"
  private newsApiBase = "https://newsapi.org/v2"
  private redditBase = "https://www.reddit.com"
  private cryptoCompareBase = "https://min-api.cryptocompare.com/data"
  private finnhubBase = "https://finnhub.io/api/v1"

  // Get real-time price data from CoinGecko (free, no API key required)
  async getCryptoPrices(symbols: string[]): Promise<Record<string, CryptoPrice>> {
    try {
      const coinIds = this.symbolsToCoinGeckoIds(symbols)
      const response = await fetch(
        `${this.coingeckoBase}/coins/markets?vs_currency=usd&ids=${coinIds.join(",")}&order=market_cap_desc&per_page=50&page=1&sparkline=false&price_change_percentage=24h`,
        {
          headers: {
            Accept: "application/json",
          },
          next: { revalidate: 60 }, // Cache for 1 minute
        },
      )

      if (!response.ok) {
        throw new Error(`CoinGecko API error: ${response.status}`)
      }

      const data = await response.json()
      const prices: Record<string, CryptoPrice> = {}

      data.forEach((coin: any) => {
        const symbol = this.coinGeckoIdToSymbol(coin.id)
        if (symbol) {
          prices[symbol] = {
            symbol,
            price: coin.current_price || 0,
            change24h: coin.price_change_24h || 0,
            changePercent24h: coin.price_change_percentage_24h || 0,
            volume24h: coin.total_volume || 0,
            marketCap: coin.market_cap || 0,
            high24h: coin.high_24h || 0,
            low24h: coin.low_24h || 0,
            lastUpdate: Date.now(),
          }
        }
      })

      return prices
    } catch (error) {
      console.error("Error fetching crypto prices:", error)
      return {}
    }
  }

  // Get historical data for technical indicators from CoinGecko
  async getHistoricalData(symbol: string, days = 30): Promise<number[]> {
    try {
      const coinId = this.symbolToCoinGeckoId(symbol)
      const response = await fetch(
        `${this.coingeckoBase}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}&interval=daily`,
        {
          headers: {
            Accept: "application/json",
          },
          next: { revalidate: 300 }, // Cache for 5 minutes
        },
      )

      if (!response.ok) {
        throw new Error(`CoinGecko historical data error: ${response.status}`)
      }

      const data = await response.json()
      return data.prices?.map((price: [number, number]) => price[1]) || []
    } catch (error) {
      console.error("Error fetching historical data:", error)
      return []
    }
  }

  // Calculate technical indicators from historical data
  calculateTechnicalIndicators(prices: number[]): TechnicalIndicatorData {
    if (prices.length < 50) {
      throw new Error("Insufficient data for technical analysis")
    }

    const currentPrice = prices[prices.length - 1]

    // Calculate RSI
    const rsi = this.calculateRSI(prices, 14)

    // Calculate Simple Moving Averages
    const sma20 = this.calculateSMA(prices, 20)
    const sma50 = this.calculateSMA(prices, 50)

    // Calculate Exponential Moving Averages
    const ema12 = this.calculateEMA(prices, 12)
    const ema26 = this.calculateEMA(prices, 26)

    // Calculate MACD
    const macd = this.calculateMACD(prices)

    // Calculate Bollinger Bands
    const bollinger = this.calculateBollingerBands(prices, 20, 2)

    return {
      rsi,
      sma20,
      sma50,
      ema12,
      ema26,
      macd,
      bollinger,
    }
  }

  // Get social sentiment from multiple sources
  async getSocialSentiment(symbol: string): Promise<SocialSentimentData> {
    const results = await Promise.allSettled([
      this.getRedditSentiment(symbol),
      this.getNewsSentiment(symbol),
      this.getCryptoCompareSocial(symbol),
    ])

    let redditSentiment = 0.5
    let newsSentiment = 0.5
    let mentions = 0
    let trendingScore = 0
    const sources: string[] = []

    // Process Reddit sentiment
    if (results[0].status === "fulfilled" && results[0].value) {
      redditSentiment = results[0].value.sentiment
      mentions += results[0].value.mentions
      sources.push("Reddit")
    }

    // Process News sentiment
    if (results[1].status === "fulfilled" && results[1].value) {
      newsSentiment = results[1].value.sentiment
      mentions += results[1].value.mentions
      sources.push("News")
    }

    // Process CryptoCompare social data
    if (results[2].status === "fulfilled" && results[2].value) {
      trendingScore = results[2].value.trendingScore
      sources.push("CryptoCompare")
    }

    const overall = (redditSentiment + newsSentiment) / 2

    // Calculate sentiment ratios (simplified)
    const positiveRatio = Math.max(0, overall - 0.1)
    const negativeRatio = Math.max(0, 0.9 - overall)
    const neutralRatio = 1 - positiveRatio - negativeRatio

    return {
      overall,
      reddit: redditSentiment,
      news: newsSentiment,
      mentions,
      positiveRatio,
      negativeRatio,
      neutralRatio,
      trendingScore,
      sources,
    }
  }

  // Get Reddit sentiment (free API)
  private async getRedditSentiment(symbol: string): Promise<{ sentiment: number; mentions: number } | null> {
    try {
      const subreddits = ["cryptocurrency", "bitcoin", "ethereum", "cryptomarkets"]
      const query = `${symbol} OR ${this.getFullCoinName(symbol)}`

      const response = await fetch(
        `${this.redditBase}/r/${subreddits[0]}/search.json?q=${encodeURIComponent(query)}&sort=new&limit=25&t=day`,
        {
          headers: {
            "User-Agent": "VP-Investments/1.0",
          },
          next: { revalidate: 300 }, // Cache for 5 minutes
        },
      )

      if (!response.ok) {
        throw new Error(`Reddit API error: ${response.status}`)
      }

      const data = await response.json()
      const posts = data.data?.children || []

      if (posts.length === 0) {
        return null
      }

      // Simple sentiment analysis based on keywords
      let positiveCount = 0
      let negativeCount = 0
      let totalCount = 0

      const positiveKeywords = [
        "bullish",
        "moon",
        "pump",
        "buy",
        "hodl",
        "green",
        "up",
        "rise",
        "gain",
        "profit",
        "bull",
        "rocket",
      ]
      const negativeKeywords = [
        "bearish",
        "dump",
        "sell",
        "crash",
        "red",
        "down",
        "fall",
        "loss",
        "bear",
        "drop",
        "dip",
        "panic",
      ]

      posts.forEach((post: any) => {
        const text = `${post.data.title} ${post.data.selftext}`.toLowerCase()
        let postSentiment = 0

        positiveKeywords.forEach((keyword) => {
          if (text.includes(keyword)) postSentiment += 1
        })

        negativeKeywords.forEach((keyword) => {
          if (text.includes(keyword)) postSentiment -= 1
        })

        if (postSentiment > 0) positiveCount++
        else if (postSentiment < 0) negativeCount++

        totalCount++
      })

      const sentiment = totalCount > 0 ? (positiveCount - negativeCount) / totalCount / 2 + 0.5 : 0.5

      return {
        sentiment: Math.max(0, Math.min(1, sentiment)),
        mentions: totalCount,
      }
    } catch (error) {
      console.error("Error fetching Reddit sentiment:", error)
      return null
    }
  }

  // Get news sentiment (requires NewsAPI key - free tier available)
  private async getNewsSentiment(symbol: string): Promise<{ sentiment: number; mentions: number } | null> {
    try {
      // Use CoinDesk API with your provided key
      const coinDeskApiKey = "362b4187ed5ce6c9a05867e9013c80cf196b9f3586c6e1a31ccc130ac77667e6"

      // CoinDesk API endpoint for news search
      const query = `${symbol} ${this.getFullCoinName(symbol)} cryptocurrency`
      const response = await fetch(
        `https://api.coindesk.com/v1/news/search?q=${encodeURIComponent(query)}&limit=20&sort=publishedAt`,
        {
          headers: {
            Authorization: `Bearer ${coinDeskApiKey}`,
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          next: { revalidate: 300 }, // Cache for 5 minutes
        },
      )

      if (!response.ok) {
        console.warn(`CoinDesk API error: ${response.status}, falling back to RSS`)
        return this.getAlternativeNewsSentiment(symbol)
      }

      const data = await response.json()
      const articles = data.articles || data.data || []

      if (articles.length === 0) {
        return this.getAlternativeNewsSentiment(symbol)
      }

      // Enhanced sentiment analysis with more sophisticated keywords
      let positiveCount = 0
      let negativeCount = 0
      let neutralCount = 0

      const strongPositiveWords = ["surge", "rally", "boom", "skyrocket", "breakthrough", "adoption", "bullish", "moon"]
      const positiveWords = ["gain", "rise", "increase", "growth", "positive", "up", "green", "profit", "buy", "invest"]
      const strongNegativeWords = ["crash", "plunge", "collapse", "dump", "panic", "bearish", "disaster"]
      const negativeWords = ["fall", "drop", "decline", "loss", "negative", "down", "red", "sell", "concern", "risk"]

      articles.forEach((article: any) => {
        const text = `${article.title || ""} ${article.description || article.summary || ""}`.toLowerCase()
        let articleSentiment = 0

        // Strong positive indicators
        strongPositiveWords.forEach((word) => {
          if (text.includes(word)) articleSentiment += 2
        })

        // Regular positive indicators
        positiveWords.forEach((word) => {
          if (text.includes(word)) articleSentiment += 1
        })

        // Strong negative indicators
        strongNegativeWords.forEach((word) => {
          if (text.includes(word)) articleSentiment -= 2
        })

        // Regular negative indicators
        negativeWords.forEach((word) => {
          if (text.includes(word)) articleSentiment -= 1
        })

        // Categorize article sentiment
        if (articleSentiment > 1) positiveCount++
        else if (articleSentiment < -1) negativeCount++
        else neutralCount++
      })

      // Calculate weighted sentiment score
      const totalArticles = articles.length
      const sentiment =
        totalArticles > 0 ? (positiveCount * 0.8 + neutralCount * 0.5 + negativeCount * 0.2) / totalArticles : 0.5

      console.log(
        `📰 CoinDesk News Analysis: ${positiveCount} positive, ${negativeCount} negative, ${neutralCount} neutral articles`,
      )

      return {
        sentiment: Math.max(0, Math.min(1, sentiment)),
        mentions: totalArticles,
      }
    } catch (error) {
      console.error("Error fetching CoinDesk news sentiment:", error)
      return this.getAlternativeNewsSentiment(symbol)
    }
  }

  // Enhanced alternative news sentiment using CoinDesk RSS (completely free backup)
  private async getAlternativeNewsSentiment(symbol: string): Promise<{ sentiment: number; mentions: number } | null> {
    try {
      console.log(`📰 Using CoinDesk RSS fallback for ${symbol}`)

      // Use CoinDesk RSS feed as alternative
      const response = await fetch("https://www.coindesk.com/arc/outboundfeeds/rss/", {
        next: { revalidate: 600 },
      })

      if (!response.ok) {
        console.warn("CoinDesk RSS also failed, using NewsAPI fallback")
        return this.getNewsAPIFallback(symbol)
      }

      const xmlText = await response.text()
      const articles = this.parseRSSFeed(xmlText)

      // Filter articles mentioning the symbol or coin name
      const coinName = this.getFullCoinName(symbol).toLowerCase()
      const relevantArticles = articles.filter((article) => {
        const text = `${article.title} ${article.description}`.toLowerCase()
        return text.includes(symbol.toLowerCase()) || text.includes(coinName)
      })

      if (relevantArticles.length === 0) {
        return null
      }

      // Enhanced sentiment analysis
      let totalSentiment = 0
      const positiveWords = ["surge", "rally", "gain", "rise", "bull", "positive", "growth", "adoption", "breakthrough"]
      const negativeWords = [
        "crash",
        "fall",
        "drop",
        "bear",
        "negative",
        "decline",
        "loss",
        "concern",
        "risk",
        "regulation",
      ]

      relevantArticles.forEach((article) => {
        const text = `${article.title} ${article.description}`.toLowerCase()
        let articleSentiment = 0.5 // Start neutral

        positiveWords.forEach((word) => {
          if (text.includes(word)) articleSentiment += 0.1
        })

        negativeWords.forEach((word) => {
          if (text.includes(word)) articleSentiment -= 0.1
        })

        totalSentiment += Math.max(0, Math.min(1, articleSentiment))
      })

      const averageSentiment = totalSentiment / relevantArticles.length

      console.log(`📰 CoinDesk RSS Analysis: ${relevantArticles.length} relevant articles found`)

      return {
        sentiment: averageSentiment,
        mentions: relevantArticles.length,
      }
    } catch (error) {
      console.error("Error fetching CoinDesk RSS sentiment:", error)
      return null
    }
  }

  // Final fallback using NewsAPI
  private async getNewsAPIFallback(symbol: string): Promise<{ sentiment: number; mentions: number } | null> {
    try {
      const query = `${symbol} cryptocurrency`
      const response = await fetch(
        `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&sortBy=publishedAt&pageSize=10&language=en&apiKey=demo`,
        {
          headers: { Accept: "application/json" },
          next: { revalidate: 600 },
        },
      )

      if (!response.ok) {
        return { sentiment: 0.5, mentions: 0 } // Neutral fallback
      }

      const data = await response.json()
      const articles = data.articles || []

      if (articles.length === 0) {
        return { sentiment: 0.5, mentions: 0 }
      }

      // Basic sentiment analysis
      let sentiment = 0.5
      const positiveWords = ["surge", "rally", "gain", "rise", "positive"]
      const negativeWords = ["crash", "fall", "drop", "negative", "decline"]

      articles.forEach((article: any) => {
        const text = `${article.title} ${article.description}`.toLowerCase()
        positiveWords.forEach((word) => {
          if (text.includes(word)) sentiment += 0.05
        })
        negativeWords.forEach((word) => {
          if (text.includes(word)) sentiment -= 0.05
        })
      })

      return {
        sentiment: Math.max(0, Math.min(1, sentiment)),
        mentions: articles.length,
      }
    } catch (error) {
      console.error("NewsAPI fallback failed:", error)
      return { sentiment: 0.5, mentions: 0 }
    }
  }

  // Get social data from CryptoCompare (free)
  private async getCryptoCompareSocial(symbol: string): Promise<{ trendingScore: number } | null> {
    try {
      const response = await fetch(`${this.cryptoCompareBase}/social/coin/latest?coinId=${symbol}`, {
        next: { revalidate: 300 },
      })

      if (!response.ok) {
        return null
      }

      const data = await response.json()
      const socialData = data.Data

      if (!socialData) {
        return null
      }

      // Calculate trending score based on social metrics
      const trendingScore = Math.min(100, (socialData.General?.Points || 0) / 1000)

      return { trendingScore }
    } catch (error) {
      console.error("Error fetching CryptoCompare social data:", error)
      return null
    }
  }

  // Technical indicator calculations
  private calculateRSI(prices: number[], period = 14): number {
    if (prices.length < period + 1) return 50

    let gains = 0
    let losses = 0

    // Calculate initial average gain and loss
    for (let i = 1; i <= period; i++) {
      const change = prices[i] - prices[i - 1]
      if (change > 0) gains += change
      else losses -= change
    }

    let avgGain = gains / period
    let avgLoss = losses / period

    // Calculate RSI for remaining periods
    for (let i = period + 1; i < prices.length; i++) {
      const change = prices[i] - prices[i - 1]
      const gain = change > 0 ? change : 0
      const loss = change < 0 ? -change : 0

      avgGain = (avgGain * (period - 1) + gain) / period
      avgLoss = (avgLoss * (period - 1) + loss) / period
    }

    if (avgLoss === 0) return 100
    const rs = avgGain / avgLoss
    return 100 - 100 / (1 + rs)
  }

  private calculateSMA(prices: number[], period: number): number {
    if (prices.length < period) return prices[prices.length - 1]
    const sum = prices.slice(-period).reduce((a, b) => a + b, 0)
    return sum / period
  }

  private calculateEMA(prices: number[], period: number): number {
    if (prices.length < period) return prices[prices.length - 1]

    const multiplier = 2 / (period + 1)
    let ema = this.calculateSMA(prices.slice(0, period), period)

    for (let i = period; i < prices.length; i++) {
      ema = (prices[i] - ema) * multiplier + ema
    }

    return ema
  }

  private calculateMACD(prices: number[]): { macd: number; signal: number; histogram: number } {
    const ema12 = this.calculateEMA(prices, 12)
    const ema26 = this.calculateEMA(prices, 26)
    const macd = ema12 - ema26

    // Calculate signal line (9-period EMA of MACD)
    const macdValues = []
    for (let i = 26; i < prices.length; i++) {
      const ema12_i = this.calculateEMA(prices.slice(0, i + 1), 12)
      const ema26_i = this.calculateEMA(prices.slice(0, i + 1), 26)
      macdValues.push(ema12_i - ema26_i)
    }

    const signal = this.calculateEMA(macdValues, 9)
    const histogram = macd - signal

    return { macd, signal, histogram }
  }

  private calculateBollingerBands(
    prices: number[],
    period: number,
    stdDev: number,
  ): { upper: number; middle: number; lower: number } {
    const middle = this.calculateSMA(prices, period)
    const recentPrices = prices.slice(-period)

    // Calculate standard deviation
    const variance = recentPrices.reduce((sum, price) => sum + Math.pow(price - middle, 2), 0) / period
    const standardDeviation = Math.sqrt(variance)

    const upper = middle + standardDeviation * stdDev
    const lower = middle - standardDeviation * stdDev

    return { upper, middle, lower }
  }

  // Helper methods for symbol mapping
  private symbolsToCoinGeckoIds(symbols: string[]): string[] {
    const mapping: Record<string, string> = {
      BTC: "bitcoin",
      ETH: "ethereum",
      BNB: "binancecoin",
      SOL: "solana",
      ADA: "cardano",
      XRP: "ripple",
      DOT: "polkadot",
      DOGE: "dogecoin",
      AVAX: "avalanche-2",
      MATIC: "matic-network",
    }

    return symbols.map((symbol) => mapping[symbol] || symbol.toLowerCase())
  }

  private symbolToCoinGeckoId(symbol: string): string {
    const mapping: Record<string, string> = {
      BTC: "bitcoin",
      ETH: "ethereum",
      BNB: "binancecoin",
      SOL: "solana",
      ADA: "cardano",
      XRP: "ripple",
      DOT: "polkadot",
      DOGE: "dogecoin",
      AVAX: "avalanche-2",
      MATIC: "matic-network",
    }

    return mapping[symbol] || symbol.toLowerCase()
  }

  private coinGeckoIdToSymbol(id: string): string | null {
    const mapping: Record<string, string> = {
      bitcoin: "BTC",
      ethereum: "ETH",
      binancecoin: "BNB",
      solana: "SOL",
      cardano: "ADA",
      ripple: "XRP",
      polkadot: "DOT",
      dogecoin: "DOGE",
      "avalanche-2": "AVAX",
      "matic-network": "MATIC",
    }

    return mapping[id] || null
  }

  private getFullCoinName(symbol: string): string {
    const names: Record<string, string> = {
      BTC: "Bitcoin",
      ETH: "Ethereum",
      BNB: "Binance",
      SOL: "Solana",
      ADA: "Cardano",
      XRP: "Ripple",
      DOT: "Polkadot",
      DOGE: "Dogecoin",
      AVAX: "Avalanche",
      MATIC: "Polygon",
    }

    return names[symbol] || symbol
  }

  private parseRSSFeed(xmlText: string): Array<{ title: string; description: string }> {
    // Simple RSS parsing (in production, use a proper XML parser)
    const articles: Array<{ title: string; description: string }> = []
    const titleMatches = xmlText.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>/g) || []
    const descMatches = xmlText.match(/<description><!\[CDATA\[(.*?)\]\]><\/description>/g) || []

    for (let i = 0; i < Math.min(titleMatches.length, descMatches.length); i++) {
      const title = titleMatches[i].replace(/<title><!\[CDATA\[/, "").replace(/\]\]><\/title>/, "")
      const description = descMatches[i].replace(/<description><!\[CDATA\[/, "").replace(/\]\]><\/description>/, "")

      articles.push({ title, description })
    }

    return articles
  }
}

// Export singleton instance
export const cryptoDataAPI = new CryptoDataAPI()
