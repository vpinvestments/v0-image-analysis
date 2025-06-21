// TradingView API integration for cryptocurrency data

export interface TradingViewSymbol {
  symbol: string
  description: string
  type: string
  exchange: string
  currency_code: string
  currency_id: string
  base_currency_id: string
  base_currency_logoid: string
  update_mode: string
  pricescale: number
  minmov: number
  fractional: boolean
  minmove2: number
  has_intraday: boolean
  has_no_volume: boolean
  has_weekly_and_monthly: boolean
  has_empty_bars: boolean
  has_daily: boolean
  intraday_multipliers: string[]
  supported_resolutions: string[]
  volume_precision: number
  data_status: string
  expired: boolean
  expiration_date: number
  sector: string
  industry: string
  currency_logoid: string
  logoid: string
  country_code: string
  provider_id: string
}

export interface TradingViewQuote {
  symbol: string
  price: number
  change: number
  change_percent: number
  volume: number
  market_cap?: number
  high_24h?: number
  low_24h?: number
  open?: number
  previous_close?: number
  last_update: number
}

export interface TradingViewMarketData {
  total_market_cap: number
  total_volume: number
  btc_dominance: number
  active_cryptocurrencies: number
  market_cap_change_24h: number
}

class TradingViewAPI {
  private baseUrl = "https://scanner.tradingview.com"
  private symbolSearchUrl = "https://symbol-search.tradingview.com"
  private quotesUrl = "https://quotes-gw.tradingview.com"

  // Search for cryptocurrency symbols
  async searchSymbols(query: string, limit = 50): Promise<TradingViewSymbol[]> {
    try {
      const response = await fetch(
        `${this.symbolSearchUrl}/symbol_search/?text=${encodeURIComponent(query)}&type=crypto&exchange=BINANCE&lang=en`,
        {
          headers: {
            Accept: "application/json",
            "User-Agent": "VP-Investments/1.0",
          },
          cache: "no-store",
        },
      )

      if (!response.ok) {
        throw new Error(`TradingView API error: ${response.status}`)
      }

      const data = await response.json()
      return data.symbols?.slice(0, limit) || []
    } catch (error) {
      console.error("Error searching TradingView symbols:", error)
      return this.getFallbackSymbols()
    }
  }

  // Get quotes for multiple symbols
  async getQuotes(symbols: string[]): Promise<TradingViewQuote[]> {
    try {
      const symbolsParam = symbols.map((s) => `BINANCE:${s}USDT`).join(",")
      const response = await fetch(`${this.quotesUrl}/v1/quotes/compact?symbols=${symbolsParam}`, {
        headers: {
          Accept: "application/json",
          "User-Agent": "VP-Investments/1.0",
        },
        cache: "no-store",
      })

      if (!response.ok) {
        throw new Error(`TradingView quotes API error: ${response.status}`)
      }

      const data = await response.json()
      return this.parseQuotesResponse(data, symbols)
    } catch (error) {
      console.error("Error fetching TradingView quotes:", error)
      return this.getFallbackQuotes(symbols)
    }
  }

  // Get market scanner data for top cryptocurrencies
  async getTopCryptos(limit = 100): Promise<TradingViewQuote[]> {
    try {
      const scannerData = {
        filter: [
          {
            left: "type",
            operation: "equal",
            right: "crypto",
          },
          {
            left: "subtype",
            operation: "equal",
            right: "spot",
          },
        ],
        options: {
          lang: "en",
        },
        markets: ["crypto"],
        symbols: {
          query: {
            types: [],
          },
          tickers: [],
        },
        columns: ["name", "close", "change", "change_percent", "volume", "market_cap_basic", "high", "low", "open"],
        sort: {
          sortBy: "market_cap_basic",
          sortOrder: "desc",
        },
        range: [0, limit],
      }

      const response = await fetch(`${this.baseUrl}/crypto/scan`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "User-Agent": "VP-Investments/1.0",
        },
        body: JSON.stringify(scannerData),
        cache: "no-store",
      })

      if (!response.ok) {
        throw new Error(`TradingView scanner API error: ${response.status}`)
      }

      const data = await response.json()
      return this.parseScannerResponse(data)
    } catch (error) {
      console.error("Error fetching TradingView scanner data:", error)
      return this.getFallbackTopCryptos()
    }
  }

  // Get global market data
  async getGlobalMarketData(): Promise<TradingViewMarketData> {
    try {
      // TradingView doesn't have a direct global market endpoint
      // We'll calculate from top cryptocurrencies
      const topCryptos = await this.getTopCryptos(100)

      const totalMarketCap = topCryptos.reduce((sum, crypto) => sum + (crypto.market_cap || 0), 0)
      const totalVolume = topCryptos.reduce((sum, crypto) => sum + crypto.volume, 0)

      // Find Bitcoin for dominance calculation
      const bitcoin = topCryptos.find((crypto) => crypto.symbol.includes("BTC"))
      const btcDominance = bitcoin?.market_cap ? (bitcoin.market_cap / totalMarketCap) * 100 : 0

      // Calculate 24h market cap change (approximation)
      const marketCapChange24h = topCryptos.reduce((sum, crypto) => {
        const marketCap = crypto.market_cap || 0
        const changePercent = crypto.change_percent || 0
        return sum + (marketCap * changePercent) / 100
      }, 0)

      return {
        total_market_cap: totalMarketCap,
        total_volume: totalVolume,
        btc_dominance: btcDominance,
        active_cryptocurrencies: topCryptos.length,
        market_cap_change_24h: (marketCapChange24h / totalMarketCap) * 100,
      }
    } catch (error) {
      console.error("Error calculating global market data:", error)
      return this.getFallbackGlobalData()
    }
  }

  // Parse scanner response
  private parseScannerResponse(data: any): TradingViewQuote[] {
    if (!data.data) return []

    return data.data.map((item: any) => ({
      symbol: item.s || "",
      price: item.d?.[1] || 0,
      change: item.d?.[2] || 0,
      change_percent: item.d?.[3] || 0,
      volume: item.d?.[4] || 0,
      market_cap: item.d?.[5] || 0,
      high_24h: item.d?.[6] || 0,
      low_24h: item.d?.[7] || 0,
      open: item.d?.[8] || 0,
      previous_close: (item.d?.[1] || 0) - (item.d?.[2] || 0),
      last_update: Date.now(),
    }))
  }

  // Parse quotes response
  private parseQuotesResponse(data: any, symbols: string[]): TradingViewQuote[] {
    if (!data.d) return []

    return symbols.map((symbol, index) => {
      const quoteData = data.d[index]
      return {
        symbol,
        price: quoteData?.lp || 0,
        change: quoteData?.ch || 0,
        change_percent: quoteData?.chp || 0,
        volume: quoteData?.volume || 0,
        market_cap: quoteData?.market_cap || 0,
        high_24h: quoteData?.high_price || 0,
        low_24h: quoteData?.low_price || 0,
        open: quoteData?.open_price || 0,
        previous_close: (quoteData?.lp || 0) - (quoteData?.ch || 0),
        last_update: Date.now(),
      }
    })
  }

  // Fallback data when API is unavailable
  private getFallbackSymbols(): TradingViewSymbol[] {
    return [
      {
        symbol: "BTCUSDT",
        description: "Bitcoin / TetherUS",
        type: "crypto",
        exchange: "BINANCE",
        currency_code: "USDT",
        currency_id: "USDT",
        base_currency_id: "BTC",
        base_currency_logoid: "crypto/XTVCBTC",
        update_mode: "streaming",
        pricescale: 100,
        minmov: 1,
        fractional: false,
        minmove2: 0,
        has_intraday: true,
        has_no_volume: false,
        has_weekly_and_monthly: true,
        has_empty_bars: false,
        has_daily: true,
        intraday_multipliers: ["1", "3", "5", "15", "30", "45", "60", "120", "180", "240"],
        supported_resolutions: ["1", "3", "5", "15", "30", "45", "60", "120", "180", "240", "1D", "1W", "1M"],
        volume_precision: 5,
        data_status: "streaming",
        expired: false,
        expiration_date: 0,
        sector: "",
        industry: "",
        currency_logoid: "crypto/XTVCUSDT",
        logoid: "crypto/XTVCBTC",
        country_code: "",
        provider_id: "binance",
      },
    ]
  }

  private getFallbackQuotes(symbols: string[]): TradingViewQuote[] {
    const fallbackData: Record<string, Partial<TradingViewQuote>> = {
      BTC: { price: 43250, change: 1250, change_percent: 2.98, volume: 28500000000, market_cap: 850000000000 },
      ETH: { price: 2650, change: -45, change_percent: -1.67, volume: 15200000000, market_cap: 320000000000 },
      BNB: { price: 315, change: 8.5, change_percent: 2.77, volume: 1200000000, market_cap: 48000000000 },
      SOL: { price: 98, change: 4.2, change_percent: 4.48, volume: 2800000000, market_cap: 42000000000 },
      ADA: { price: 0.52, change: 0.015, change_percent: 2.97, volume: 850000000, market_cap: 18000000000 },
    }

    return symbols.map((symbol) => ({
      symbol,
      price: fallbackData[symbol]?.price || 100,
      change: fallbackData[symbol]?.change || 0,
      change_percent: fallbackData[symbol]?.change_percent || 0,
      volume: fallbackData[symbol]?.volume || 1000000,
      market_cap: fallbackData[symbol]?.market_cap || 10000000,
      high_24h: (fallbackData[symbol]?.price || 100) * 1.05,
      low_24h: (fallbackData[symbol]?.price || 100) * 0.95,
      open: fallbackData[symbol]?.price || 100,
      previous_close: (fallbackData[symbol]?.price || 100) - (fallbackData[symbol]?.change || 0),
      last_update: Date.now(),
    }))
  }

  private getFallbackTopCryptos(): TradingViewQuote[] {
    return [
      {
        symbol: "BINANCE:BTCUSDT",
        price: 43250,
        change: 1250,
        change_percent: 2.98,
        volume: 28500000000,
        market_cap: 850000000000,
        high_24h: 44000,
        low_24h: 42000,
        open: 42000,
        previous_close: 42000,
        last_update: Date.now(),
      },
      {
        symbol: "BINANCE:ETHUSDT",
        price: 2650,
        change: -45,
        change_percent: -1.67,
        volume: 15200000000,
        market_cap: 320000000000,
        high_24h: 2720,
        low_24h: 2580,
        open: 2695,
        previous_close: 2695,
        last_update: Date.now(),
      },
    ]
  }

  private getFallbackGlobalData(): TradingViewMarketData {
    return {
      total_market_cap: 1750000000000,
      total_volume: 85000000000,
      btc_dominance: 48.5,
      active_cryptocurrencies: 100,
      market_cap_change_24h: 2.1,
    }
  }
}

// Export singleton instance
export const tradingViewAPI = new TradingViewAPI()

// Utility functions
export const formatTradingViewSymbol = (symbol: string): string => {
  return symbol.replace("BINANCE:", "").replace("USDT", "")
}

export const getTradingViewChartUrl = (symbol: string): string => {
  return `https://www.tradingview.com/chart/?symbol=BINANCE:${symbol}USDT`
}

export const getTradingViewWidgetScript = (symbol: string, containerId: string): string => {
  return `
    new TradingView.widget({
      "width": "100%",
      "height": 400,
      "symbol": "BINANCE:${symbol}USDT",
      "interval": "D",
      "timezone": "Etc/UTC",
      "theme": "light",
      "style": "1",
      "locale": "en",
      "toolbar_bg": "#f1f3f6",
      "enable_publishing": false,
      "allow_symbol_change": true,
      "container_id": "${containerId}"
    });
  `
}
