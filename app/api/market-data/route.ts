import { NextResponse } from "next/server"

const COINGECKO = "https://api.coingecko.com/api/v3"
const COINPAPRIKA = "https://api.coinpaprika.com/v1"
const CRYPTOCOMPARE = "https://min-api.cryptocompare.com/data"

export const dynamic = "force-dynamic" // always fetch fresh data

// Fallback data in case all APIs fail
const FALLBACK_DATA = {
  coins: [
    {
      id: "bitcoin",
      name: "Bitcoin",
      symbol: "btc",
      current_price: 43250,
      market_cap: 850000000000,
      market_cap_rank: 1,
      price_change_percentage_24h: 2.5,
      price_change_percentage_7d: 8.2,
      total_volume: 28500000000,
      circulating_supply: 19650000,
      max_supply: 21000000,
      image: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png",
      sparkline_in_7d: { price: Array(168).fill(43250) },
    },
    {
      id: "ethereum",
      name: "Ethereum",
      symbol: "eth",
      current_price: 2650,
      market_cap: 320000000000,
      market_cap_rank: 2,
      price_change_percentage_24h: -1.2,
      price_change_percentage_7d: 5.8,
      total_volume: 15200000000,
      circulating_supply: 120000000,
      max_supply: null,
      image: "https://assets.coingecko.com/coins/images/279/large/ethereum.png",
      sparkline_in_7d: { price: Array(168).fill(2650) },
    },
    {
      id: "binancecoin",
      name: "BNB",
      symbol: "bnb",
      current_price: 315,
      market_cap: 48000000000,
      market_cap_rank: 3,
      price_change_percentage_24h: 2.77,
      price_change_percentage_7d: 5.2,
      total_volume: 1200000000,
      circulating_supply: 152000000,
      max_supply: null,
      image: "https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png",
      sparkline_in_7d: { price: Array(168).fill(315) },
    },
    {
      id: "solana",
      name: "Solana",
      symbol: "sol",
      current_price: 98,
      market_cap: 42000000000,
      market_cap_rank: 4,
      price_change_percentage_24h: 4.48,
      price_change_percentage_7d: 12.1,
      total_volume: 2800000000,
      circulating_supply: 428000000,
      max_supply: null,
      image: "https://assets.coingecko.com/coins/images/4128/large/solana.png",
      sparkline_in_7d: { price: Array(168).fill(98) },
    },
    {
      id: "cardano",
      name: "Cardano",
      symbol: "ada",
      current_price: 0.52,
      market_cap: 18000000000,
      market_cap_rank: 5,
      price_change_percentage_24h: 2.97,
      price_change_percentage_7d: 8.5,
      total_volume: 850000000,
      circulating_supply: 35000000000,
      max_supply: 45000000000,
      image: "https://assets.coingecko.com/coins/images/975/large/cardano.png",
      sparkline_in_7d: { price: Array(168).fill(0.52) },
    },
  ],
  global: {
    total_market_cap: { usd: 1700000000000 },
    total_volume: { usd: 85000000000 },
    market_cap_change_percentage_24h_usd: 2.1,
    active_cryptocurrencies: 12500,
  },
}

// CoinGecko API (Primary)
async function fetchFromCoinGecko() {
  console.log("🔄 Attempting CoinGecko API...")

  const [coinsRes, globalRes] = await Promise.all([
    fetch(
      `${COINGECKO}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=true&price_change_percentage=24h,7d`,
      {
        next: { revalidate: 300 },
        headers: {
          Accept: "application/json",
          "User-Agent": "VP-Investments/1.0",
        },
      },
    ),
    fetch(`${COINGECKO}/global`, {
      next: { revalidate: 300 },
      headers: {
        Accept: "application/json",
        "User-Agent": "VP-Investments/1.0",
      },
    }),
  ])

  if (!coinsRes.ok || !globalRes.ok) {
    throw new Error(`CoinGecko API error: ${coinsRes.status} / ${globalRes.status}`)
  }

  const [coins, globalRaw] = await Promise.all([coinsRes.json(), globalRes.json()])

  console.log("✅ CoinGecko API success")
  return {
    coins,
    global: globalRaw.data,
    source: "coingecko",
  }
}

// CoinPaprika API (Secondary)
async function fetchFromCoinPaprika() {
  console.log("🔄 Attempting CoinPaprika API...")

  const [tickersRes, globalRes] = await Promise.all([
    fetch(`${COINPAPRIKA}/tickers?limit=100`, {
      next: { revalidate: 300 },
      headers: {
        Accept: "application/json",
        "User-Agent": "VP-Investments/1.0",
      },
    }),
    fetch(`${COINPAPRIKA}/global`, {
      next: { revalidate: 300 },
      headers: {
        Accept: "application/json",
        "User-Agent": "VP-Investments/1.0",
      },
    }),
  ])

  if (!tickersRes.ok || !globalRes.ok) {
    throw new Error(`CoinPaprika API error: ${tickersRes.status} / ${globalRes.status}`)
  }

  const [tickers, globalData] = await Promise.all([tickersRes.json(), globalRes.json()])

  // Transform CoinPaprika data to match CoinGecko format
  const coins = tickers.map((ticker: any, index: number) => ({
    id: ticker.id,
    name: ticker.name,
    symbol: ticker.symbol.toLowerCase(),
    current_price: ticker.quotes?.USD?.price || 0,
    market_cap: ticker.quotes?.USD?.market_cap || 0,
    market_cap_rank: index + 1,
    price_change_percentage_24h: ticker.quotes?.USD?.percent_change_24h || 0,
    price_change_percentage_7d: ticker.quotes?.USD?.percent_change_7d || 0,
    total_volume: ticker.quotes?.USD?.volume_24h || 0,
    circulating_supply: ticker.circulating_supply || 0,
    max_supply: ticker.max_supply,
    image: `https://static.coinpaprika.com/coin/${ticker.id}/logo.png`,
    sparkline_in_7d: { price: Array(168).fill(ticker.quotes?.USD?.price || 0) },
  }))

  const global = {
    total_market_cap: { usd: globalData.market_cap_usd || 0 },
    total_volume: { usd: globalData.volume_24h_usd || 0 },
    market_cap_change_percentage_24h_usd: globalData.market_cap_change_24h || 0,
    active_cryptocurrencies: globalData.cryptocurrencies_number || 0,
  }

  console.log("✅ CoinPaprika API success")
  return {
    coins,
    global,
    source: "coinpaprika",
  }
}

// CryptoCompare API (Tertiary)
async function fetchFromCryptoCompare() {
  console.log("🔄 Attempting CryptoCompare API...")

  // Get top coins list first
  const topListRes = await fetch(`${CRYPTOCOMPARE}/top/mktcapfull?limit=50&tsym=USD`, {
    next: { revalidate: 300 },
    headers: {
      Accept: "application/json",
      "User-Agent": "VP-Investments/1.0",
    },
  })

  if (!topListRes.ok) {
    throw new Error(`CryptoCompare API error: ${topListRes.status}`)
  }

  const topListData = await topListRes.json()

  if (!topListData.Data) {
    throw new Error("CryptoCompare: Invalid response format")
  }

  // Transform CryptoCompare data to match CoinGecko format
  const coins = topListData.Data.map((item: any, index: number) => {
    const coinInfo = item.CoinInfo
    const usdData = item.RAW?.USD || item.DISPLAY?.USD || {}

    return {
      id: coinInfo.Name?.toLowerCase() || `coin-${index}`,
      name: coinInfo.FullName || coinInfo.Name || "Unknown",
      symbol: coinInfo.Name?.toLowerCase() || "unknown",
      current_price: usdData.PRICE || 0,
      market_cap: usdData.MKTCAP || 0,
      market_cap_rank: index + 1,
      price_change_percentage_24h: usdData.CHANGEPCT24HOUR || 0,
      price_change_percentage_7d: usdData.CHANGEPCT7D || 0,
      total_volume: usdData.VOLUME24HOUR || 0,
      circulating_supply: usdData.SUPPLY || 0,
      max_supply: null,
      image: coinInfo.ImageUrl ? `https://www.cryptocompare.com${coinInfo.ImageUrl}` : "",
      sparkline_in_7d: { price: Array(168).fill(usdData.PRICE || 0) },
    }
  })

  // Estimate global data from top coins
  const totalMarketCap = coins.reduce((sum: number, coin: any) => sum + (coin.market_cap || 0), 0)
  const totalVolume = coins.reduce((sum: number, coin: any) => sum + (coin.total_volume || 0), 0)

  const global = {
    total_market_cap: { usd: totalMarketCap * 2 }, // Estimate total market
    total_volume: { usd: totalVolume },
    market_cap_change_percentage_24h_usd: 2.1, // Default estimate
    active_cryptocurrencies: 12500, // Default estimate
  }

  console.log("✅ CryptoCompare API success")
  return {
    coins,
    global,
    source: "cryptocompare",
  }
}

export async function GET() {
  const startTime = Date.now()

  try {
    // Try CoinGecko first (primary source)
    try {
      const result = await fetchFromCoinGecko()
      const duration = Date.now() - startTime
      console.log(`✅ Market data fetched successfully from ${result.source} in ${duration}ms`)

      return NextResponse.json({
        ...result,
        success: true,
        fetchTime: duration,
        timestamp: new Date().toISOString(),
      })
    } catch (coinGeckoError) {
      console.warn("⚠️ CoinGecko failed:", coinGeckoError)
    }

    // Try CoinPaprika (secondary source)
    try {
      const result = await fetchFromCoinPaprika()
      const duration = Date.now() - startTime
      console.log(`✅ Market data fetched successfully from ${result.source} in ${duration}ms`)

      return NextResponse.json({
        ...result,
        success: true,
        fetchTime: duration,
        timestamp: new Date().toISOString(),
      })
    } catch (coinPaprikaError) {
      console.warn("⚠️ CoinPaprika failed:", coinPaprikaError)
    }

    // Try CryptoCompare (tertiary source)
    try {
      const result = await fetchFromCryptoCompare()
      const duration = Date.now() - startTime
      console.log(`✅ Market data fetched successfully from ${result.source} in ${duration}ms`)

      return NextResponse.json({
        ...result,
        success: true,
        fetchTime: duration,
        timestamp: new Date().toISOString(),
      })
    } catch (cryptoCompareError) {
      console.warn("⚠️ CryptoCompare failed:", cryptoCompareError)
    }

    // All APIs failed, use fallback data
    console.warn("⚠️ All APIs failed, using fallback data")
    const duration = Date.now() - startTime

    return NextResponse.json({
      ...FALLBACK_DATA,
      success: true,
      source: "fallback",
      fetchTime: duration,
      timestamp: new Date().toISOString(),
      warning: "Using fallback data - all external APIs unavailable",
    })
  } catch (error) {
    console.error("❌ Market data proxy completely failed:", error)
    const duration = Date.now() - startTime

    // Return fallback data even on complete failure
    return NextResponse.json(
      {
        ...FALLBACK_DATA,
        success: false,
        source: "fallback",
        fetchTime: duration,
        timestamp: new Date().toISOString(),
        error: "All data sources failed",
        warning: "Using fallback data due to complete API failure",
      },
      { status: 200 },
    ) // Return 200 to prevent frontend errors
  }
}
