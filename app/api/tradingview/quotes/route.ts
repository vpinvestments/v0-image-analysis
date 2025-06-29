import { type NextRequest, NextResponse } from "next/server"

const QUOTES_URL = "https://quotes-gw.tradingview.com/v1/quotes/compact"
const SCANNER_URL = "https://scanner.tradingview.com/crypto/scan"
const COINGECKO_URL =
  "https://api.coingecko.com/api/v3/simple/price?vs_currencies=usd&include_24hr_change=true&include_24hr_vol=true&include_market_cap=true"
const COINPAPRIKA_URL = "https://api.coinpaprika.com/v1/tickers"
const UA = "VP-Investments/1.0 (+https://vp-investments.eu)"

/**
 * VERY-small in-memory cache to avoid hammering providers.
 * Cache key = comma-joined symbol list (already upper-cased in the handler)
 */
type CacheEntry = { d: any[]; source: string; expiry: number }
const cache = new Map<string, CacheEntry>()
const CACHE_TTL = 30_000 // 30 s

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const symbolsRaw = searchParams.get("symbols")?.trim()
  if (!symbolsRaw) {
    return NextResponse.json({ error: "No symbols supplied" }, { status: 400 })
  }

  const symbols = symbolsRaw.split(",").map((s) => s.trim().toUpperCase())
  const cacheKey = symbols.join(",")

  /** ------------- Quick return from cache ------------- */
  const hit = cache.get(cacheKey)
  if (hit && hit.expiry > Date.now()) {
    return NextResponse.json({ d: hit.d, source: hit.source, cached: true }, { status: 200 })
  }

  const tickers = symbols.map((s) => `BINANCE:${s}USDT`)
  const tickersParam = tickers.join(",")

  /* ---------- 1st attempt – TradingView quotes-gw ---------- */
  try {
    const r = await fetch(`${QUOTES_URL}?symbols=${encodeURIComponent(tickersParam)}`, {
      headers: {
        Accept: "application/json",
        "User-Agent": UA,
        Referer: "https://www.tradingview.com",
        Origin: "https://www.tradingview.com",
      },
      next: { revalidate: 0 },
    })

    if (r.ok && (r.headers.get("content-type") || "").includes("application/json")) {
      const j = await r.json()
      const d = normaliseQuotesResponse(j, symbols)
      return ok(d, "tradingview-quotes")
    }

    console.warn("⚠️ quotes-gw failed:", r.status)
  } catch (err) {
    console.warn("⚠️ quotes-gw fetch threw:", err)
  }

  /* ---------- 2nd attempt – TradingView scanner ---------- */
  try {
    const body = JSON.stringify({
      symbols: { tickers, query: { types: [] } },
      columns: ["close", "change", "change_percent", "volume", "market_cap_basic", "high", "low", "open"],
    })

    const r = await fetch(SCANNER_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "User-Agent": UA,
      },
      body,
      next: { revalidate: 0 },
    })

    if (r.ok) {
      const j = await r.json()
      const d =
        j.data?.map((it: any) => ({
          lp: it.d?.[0] ?? 0,
          ch: it.d?.[1] ?? 0,
          chp: it.d?.[2] ?? 0,
          volume: it.d?.[3] ?? 0,
          market_cap: it.d?.[4] ?? 0,
          high_price: it.d?.[5] ?? 0,
          low_price: it.d?.[6] ?? 0,
          open_price: it.d?.[7] ?? 0,
        })) || []
      return ok(d, "tradingview-scanner")
    }

    console.warn("⚠️ scanner failed:", r.status)
  } catch (err) {
    console.warn("⚠️ scanner fetch threw:", err)
  }

  /* ---------- 3rd attempt – CoinGecko fail-over ---------- */
  try {
    const ids = symbols.map(mapToCoinGeckoId).filter(Boolean)
    if (ids.length) {
      const url = `${COINGECKO_URL}&ids=${ids.join(",")}`
      const r = await fetch(url, {
        headers: { Accept: "application/json", "User-Agent": UA },
        next: { revalidate: 0 },
      })

      if (r.ok) {
        const j = await r.json()
        const d = symbols.map((sym) => toQuoteFromCoinGecko(sym, j[mapToCoinGeckoId(sym) || ""]))
        return ok(d, "coingecko")
      }

      console.warn("⚠️ CoinGecko failed:", r.status)
    }
  } catch (err) {
    console.warn("⚠️ CoinGecko fetch threw:", err)
  }

  /* ---------- 4th attempt – CoinPaprika fail-over ---------- */
  try {
    const ids = symbols.map(mapToCoinPaprikaId).filter(Boolean)
    if (ids.length) {
      const requests = await Promise.all(
        ids.map((id) =>
          fetch(`${COINPAPRIKA_URL}/${id}?quotes=USD`, {
            headers: { Accept: "application/json", "User-Agent": UA },
            next: { revalidate: 0 },
          }),
        ),
      )

      const results = await Promise.all(requests.map((r) => (r.ok ? r.json() : null).catch(() => null)))

      const idToJson: Record<string, any> = {}
      ids.forEach((id, idx) => {
        idToJson[id] = results[idx]
      })

      const d = symbols.map((sym) => toQuoteFromPaprika(sym, idToJson[mapToCoinPaprikaId(sym) || ""]))
      return ok(d, "coinpaprika")
    }
  } catch (err) {
    console.warn("⚠️ CoinPaprika fetch threw:", err)
  }

  /* ---------- Final fallback – Static data ---------- */
  console.log("🔄 Using static fallback data…")
  const d = symbols.map((s) => STATIC_FALLBACK[s] || STATIC_FALLBACK.DEFAULT)
  return ok(d, "static-fallback")
}

export async function POST(request: NextRequest) {
  try {
    const { symbols } = await request.json()

    if (!symbols || !Array.isArray(symbols)) {
      return NextResponse.json({ error: "Invalid symbols array" }, { status: 400 })
    }

    console.log("TradingView API called with symbols:", symbols)

    // For now, return mock data since TradingView API requires special setup
    // In production, you would integrate with TradingView's real API
    const mockPrices: Record<string, { price: number; changePercent24h: number }> = {
      BTC: { price: 43250.5, changePercent24h: 2.45 },
      ETH: { price: 2650.75, changePercent24h: 1.85 },
      BNB: { price: 315.2, changePercent24h: -0.75 },
      SOL: { price: 98.45, changePercent24h: 3.2 },
      ADA: { price: 0.485, changePercent24h: 1.15 },
      XRP: { price: 0.625, changePercent24h: -1.25 },
      DOT: { price: 7.85, changePercent24h: 0.95 },
      DOGE: { price: 0.085, changePercent24h: 4.5 },
      AVAX: { price: 38.75, changePercent24h: 2.1 },
      MATIC: { price: 0.875, changePercent24h: 1.75 },
      LINK: { price: 15.25, changePercent24h: 0.85 },
      UNI: { price: 6.45, changePercent24h: -0.45 },
      LTC: { price: 72.5, changePercent24h: 1.25 },
      BCH: { price: 245.75, changePercent24h: 0.65 },
      ATOM: { price: 10.85, changePercent24h: 2.35 },
      FTM: { price: 0.325, changePercent24h: 3.85 },
      ALGO: { price: 0.185, changePercent24h: 1.45 },
      VET: { price: 0.0285, changePercent24h: 2.75 },
      ICP: { price: 12.45, changePercent24h: -0.85 },
      NEAR: { price: 2.85, changePercent24h: 1.95 },
    }

    const quotes: Record<string, { price: number; changePercent24h: number }> = {}

    symbols.forEach((symbol: string) => {
      if (mockPrices[symbol]) {
        quotes[symbol] = mockPrices[symbol]
      } else {
        // Generate realistic mock data for unknown symbols
        const basePrice = Math.random() * 1000 + 1
        const change = (Math.random() - 0.5) * 10 // -5% to +5%
        quotes[symbol] = {
          price: Math.round(basePrice * 100) / 100,
          changePercent24h: Math.round(change * 100) / 100,
        }
      }
    })

    console.log("Returning TradingView quotes:", quotes)

    return NextResponse.json({ quotes })
  } catch (error) {
    console.error("TradingView API error:", error)
    return NextResponse.json({ error: "Failed to fetch quotes" }, { status: 500 })
  }
}

/* ======================================================== */
/* =================== Helper utilities =================== */
/* ======================================================== */

/** Respond, store in cache */
function ok(d: any[], source: string) {
  const key = d.map((_, i) => i).join(",") // symbols order preserved in outer closure
  cache.set(key, { d, source, expiry: Date.now() + CACHE_TTL })
  return NextResponse.json({ d, source }, { status: 200 })
}

/** TradingView quotes-gw returns {d:[…]} */
function normaliseQuotesResponse(j: any, symbols: string[]) {
  const raw = j.d || j.data || []
  return symbols.map((_, idx) => raw[idx] || {})
}

function toQuoteFromCoinGecko(symbol: string, coin: any) {
  if (!coin)
    return {
      lp: 0,
      ch: 0,
      chp: 0,
      volume: 0,
      market_cap: 0,
      high_price: 0,
      low_price: 0,
      open_price: 0,
    }

  const price = coin.usd || 0
  const chp = coin.usd_24h_change || 0
  const ch = (price * chp) / 100
  return {
    lp: price,
    ch,
    chp,
    volume: coin.usd_24h_vol || 0,
    market_cap: coin.usd_market_cap || 0,
    high_price: price * 1.02,
    low_price: price * 0.98,
    open_price: price - ch,
  }
}

function toQuoteFromPaprika(symbol: string, coin: any) {
  if (!coin || !coin.quotes?.USD)
    return {
      lp: 0,
      ch: 0,
      chp: 0,
      volume: 0,
      market_cap: 0,
      high_price: 0,
      low_price: 0,
      open_price: 0,
    }

  const p = coin.quotes.USD
  return {
    lp: p.price,
    ch: p.price_change_24h,
    chp: p.percent_change_24h,
    volume: p.volume_24h,
    market_cap: p.market_cap,
    high_price: p.ath_price ?? p.price * 1.02,
    low_price: p.atl_price ?? p.price * 0.98,
    open_price: p.price - p.price_change_24h,
  }
}

/* ----------- ID mapping helpers ----------- */
function mapToCoinGeckoId(symbol: string): string | null {
  return COINGECKO_MAP[symbol] || null
}
const COINGECKO_MAP: Record<string, string> = {
  BTC: "bitcoin",
  ETH: "ethereum",
  BNB: "binancecoin",
  SOL: "solana",
  ADA: "cardano",
  XRP: "ripple",
  DOT: "polkadot",
  DOGE: "dogecoin",
  AVAX: "avalanche-2",
  SHIB: "shiba-inu",
  MATIC: "matic-network",
  LTC: "litecoin",
  LINK: "chainlink",
  UNI: "uniswap",
  BCH: "bitcoin-cash",
  ATOM: "cosmos",
  FTM: "fantom",
  ALGO: "algorand",
  VET: "vechain",
  ICP: "internet-computer",
  NEAR: "near-protocol",
  // add more as needed
}

function mapToCoinPaprikaId(symbol: string): string | null {
  return PAPRIKA_MAP[symbol] || null
}
const PAPRIKA_MAP: Record<string, string> = {
  BTC: "btc-bitcoin",
  ETH: "eth-ethereum",
  BNB: "bnb-binance-coin",
  SOL: "sol-solana",
  ADA: "ada-cardano",
  XRP: "xrp-xrp",
  DOT: "dot-polkadot",
  DOGE: "doge-dogecoin",
  AVAX: "avax-avalanche",
  SHIB: "shib-shiba-inu",
  MATIC: "matic-polygon",
  LTC: "ltc-litecoin",
  LINK: "link-chainlink",
  UNI: "uni-uniswap",
  BCH: "bch-bitcoin-cash",
  ATOM: "atom-cosmos",
  FTM: "ftm-fantom",
  ALGO: "algo-algorand",
  VET: "vet-vechain",
  ICP: "icp-internet-computer",
  NEAR: "near-near-protocol",
  // add more as needed
}

/* ----------- Minimal static fallback ----------- */
const STATIC_FALLBACK: Record<string, any> = {
  BTC: { lp: 43250, ch: 1250, chp: 2.98, volume: 28500000000, market_cap: 850000000000 },
  ETH: { lp: 2650, ch: -45, chp: -1.67, volume: 15200000000, market_cap: 320000000000 },
  DEFAULT: { lp: 100, ch: 0, chp: 0, volume: 1000000, market_cap: 10000000 },
}
