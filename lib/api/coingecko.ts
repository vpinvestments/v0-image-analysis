// CoinGecko API utilities for fetching real cryptocurrency data
const COINGECKO_BASE_URL = "https://api.coingecko.com/api/v3"

// Simple retry helper for 429 / network errors.
async function fetchWithRetry(url: string, options: RequestInit = {}, retries = 3, backoff = 1000): Promise<Response> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(url, options).catch(() => null)

    // Success.
    if (res && res.ok) return res

    // If we got a rate-limit (429) or network failure, wait then retry.
    if (attempt < retries && (res?.status === 429 || !res)) {
      await new Promise((r) => setTimeout(r, backoff * 2 ** attempt))
      continue
    }

    // Other HTTP errors – just return so caller can throw.
    if (res) return res as Response

    throw new Error("Network error fetching " + url)
  }

  // should never hit.
  throw new Error("Exceeded retries for " + url)
}

export interface CoinData {
  id: string
  symbol: string
  name: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  fully_diluted_valuation: number
  total_volume: number
  high_24h: number
  low_24h: number
  price_change_24h: number
  price_change_percentage_24h: number
  market_cap_change_24h: number
  market_cap_change_percentage_24h: number
  circulating_supply: number
  total_supply: number
  max_supply: number
  ath: number
  ath_change_percentage: number
  ath_date: string
  atl: number
  atl_change_percentage: number
  atl_date: string
  last_updated: string
  sparkline_in_7d?: {
    price: number[]
  }
}

export interface TrendingCoin {
  id: string
  coin_id: number
  name: string
  symbol: string
  market_cap_rank: number
  thumb: string
  small: string
  large: string
  slug: string
  price_btc: number
  score: number
}

export interface GlobalMarketData {
  active_cryptocurrencies: number
  upcoming_icos: number
  ongoing_icos: number
  ended_icos: number
  markets: number
  total_market_cap: { [key: string]: number }
  total_volume: { [key: string]: number }
  market_cap_percentage: { [key: string]: number }
  market_cap_change_percentage_24h_usd: number
  updated_at: number
}

// Fetch top cryptocurrencies by market cap
export async function getTopCoins(
  vs_currency = "usd",
  order = "market_cap_desc",
  per_page = 100,
  page = 1,
  sparkline = false,
  price_change_percentage = "24h",
): Promise<CoinData[]> {
  try {
    const params = new URLSearchParams({
      vs_currency,
      order,
      per_page: per_page.toString(),
      page: page.toString(),
      sparkline: sparkline.toString(),
      price_change_percentage,
    })

    const response = await fetchWithRetry(`${COINGECKO_BASE_URL}/coins/markets?${params}`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error("Error fetching top coins:", error)
    throw error
  }
}

// Fetch specific coin data
export async function getCoinData(
  id: string,
  vs_currency = "usd",
  include_market_cap = true,
  include_24hr_vol = true,
  include_24hr_change = true,
  include_last_updated_at = true,
): Promise<any> {
  try {
    const params = new URLSearchParams({
      ids: id,
      vs_currencies: vs_currency,
      include_market_cap: include_market_cap.toString(),
      include_24hr_vol: include_24hr_vol.toString(),
      include_24hr_change: include_24hr_change.toString(),
      include_last_updated_at: include_last_updated_at.toString(),
    })

    const response = await fetchWithRetry(`${COINGECKO_BASE_URL}/simple/price?${params}`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error("Error fetching coin data:", error)
    throw error
  }
}

// Fetch trending coins
export async function getTrendingCoins(): Promise<{ coins: TrendingCoin[] }> {
  try {
    const response = await fetchWithRetry(`${COINGECKO_BASE_URL}/search/trending`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error("Error fetching trending coins:", error)
    throw error
  }
}

// Fetch global market data
export async function getGlobalMarketData(): Promise<{ data: GlobalMarketData }> {
  try {
    const response = await fetchWithRetry(`${COINGECKO_BASE_URL}/global`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error("Error fetching global market data:", error)
    throw error
  }
}

// Fetch historical market data for a coin
export async function getCoinHistory(
  id: string,
  vs_currency = "usd",
  days = "7",
  interval?: string,
): Promise<{
  prices: [number, number][]
  market_caps: [number, number][]
  total_volumes: [number, number][]
}> {
  try {
    const params = new URLSearchParams({
      vs_currency,
      days,
      ...(interval && { interval }),
    })

    const response = await fetchWithRetry(`${COINGECKO_BASE_URL}/coins/${id}/market_chart?${params}`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error("Error fetching coin history:", error)
    throw error
  }
}

// Search for coins
export async function searchCoins(query: string): Promise<{
  coins: Array<{
    id: string
    name: string
    symbol: string
    market_cap_rank: number
    thumb: string
    large: string
  }>
}> {
  try {
    const response = await fetchWithRetry(`${COINGECKO_BASE_URL}/search?query=${encodeURIComponent(query)}`)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error("Error searching coins:", error)
    throw error
  }
}

// Fetch fear and greed index (alternative API)
export async function getFearGreedIndex(): Promise<{
  name: string
  data: Array<{
    value: string
    value_classification: string
    timestamp: string
    time_until_update: string
  }>
}> {
  try {
    const response = await fetchWithRetry("https://api.alternative.me/fng/")

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error("Error fetching fear and greed index:", error)
    throw error
  }
}

// Calculate technical indicators (simple implementations)
export function calculateRSI(prices: number[], period = 14): number {
  if (prices.length < period + 1) return 50

  let gains = 0
  let losses = 0

  // Calculate initial average gain and loss
  for (let i = 1; i <= period; i++) {
    const change = prices[i] - prices[i - 1]
    if (change > 0) {
      gains += change
    } else {
      losses += Math.abs(change)
    }
  }

  const avgGain = gains / period
  const avgLoss = losses / period

  if (avgLoss === 0) return 100

  const rs = avgGain / avgLoss
  const rsi = 100 - 100 / (1 + rs)

  return Math.round(rsi * 10) / 10
}

export function calculateSMA(prices: number[], period: number): number {
  if (prices.length < period) return prices[prices.length - 1] || 0

  const sum = prices.slice(-period).reduce((acc, price) => acc + price, 0)
  return sum / period
}

export function calculateVolatility(prices: number[], period = 30): number {
  if (prices.length < 2) return 0

  const returns = []
  for (let i = 1; i < Math.min(prices.length, period + 1); i++) {
    returns.push((prices[i] - prices[i - 1]) / prices[i - 1])
  }

  const mean = returns.reduce((acc, ret) => acc + ret, 0) / returns.length
  const variance = returns.reduce((acc, ret) => acc + Math.pow(ret - mean, 2), 0) / returns.length

  return Math.sqrt(variance) * Math.sqrt(365) * 100 // Annualized volatility as percentage
}
