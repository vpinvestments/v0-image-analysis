import { NextResponse } from "next/server"

const QUOTES_URL = "https://quotes-gw.tradingview.com/v1/quotes/compact"
const SCANNER_URL = "https://scanner.tradingview.com/crypto/scan"
const COINGECKO_URL = "https://api.coingecko.com/api/v3/simple/price"
const UA = "VP-Investments/1.0 (+https://vp-investments.eu)"

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const symbolsRaw = searchParams.get("symbols")?.trim()
  if (!symbolsRaw) {
    return NextResponse.json({ error: "No symbols supplied" }, { status: 400 })
  }

  const symbols = symbolsRaw.split(",").map((s) => s.trim().toUpperCase())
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

    const ct = r.headers.get("content-type") || ""
    if (r.ok && ct.includes("application/json")) {
      const j = await r.json()
      console.log("✅ TradingView quotes-gw success")
      return NextResponse.json(j, { status: 200 })
    }

    console.warn("⚠️ quotes-gw failed, status:", r.status, "ctype:", ct)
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

      // Normalize to quotes format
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

      console.log("✅ TradingView scanner success")
      return NextResponse.json({ d }, { status: 200 })
    }

    console.warn("⚠️ scanner failed, status:", r.status)
  } catch (err) {
    console.warn("⚠️ scanner fetch threw:", err)
  }

  /* ---------- 3rd attempt – CoinGecko failover ---------- */
  try {
    console.log("🔄 Falling back to CoinGecko API...")

    // Map crypto symbols to CoinGecko IDs
    const coinGeckoIds = symbols.map(mapToCoinGeckoId).filter(Boolean)

    if (coinGeckoIds.length === 0) {
      throw new Error("No valid CoinGecko IDs found")
    }

    const idsParam = coinGeckoIds.join(",")
    const url = `${COINGECKO_URL}?ids=${idsParam}&vs_currencies=usd&include_24hr_change=true&include_24hr_vol=true&include_market_cap=true`

    const r = await fetch(url, {
      headers: {
        Accept: "application/json",
        "User-Agent": UA,
      },
      next: { revalidate: 0 },
    })

    if (!r.ok) {
      throw new Error(`CoinGecko responded ${r.status}`)
    }

    const coinGeckoData = await r.json()

    // Convert CoinGecko data to TradingView format
    const d = symbols.map((symbol) => {
      const geckoId = mapToCoinGeckoId(symbol)
      const data = geckoId ? coinGeckoData[geckoId] : null

      if (!data) {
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
      }

      const price = data.usd || 0
      const changePercent = data.usd_24h_change || 0
      const change = (price * changePercent) / 100
      const volume = data.usd_24h_vol || 0
      const marketCap = data.usd_market_cap || 0

      return {
        lp: price,
        ch: change,
        chp: changePercent,
        volume: volume,
        market_cap: marketCap,
        high_price: price * 1.02, // Approximate high
        low_price: price * 0.98, // Approximate low
        open_price: price - change, // Approximate open
      }
    })

    console.log("✅ CoinGecko failover success")
    return NextResponse.json({ d, source: "coingecko" }, { status: 200 })
  } catch (err) {
    console.error("❌ CoinGecko failover failed:", err)
  }

  /* ---------- Final fallback – Static data ---------- */
  console.log("🔄 Using static fallback data...")

  const fallbackData: Record<string, any> = {
    BTC: { lp: 43250, ch: 1250, chp: 2.98, volume: 28500000000, market_cap: 850000000000 },
    ETH: { lp: 2650, ch: -45, chp: -1.67, volume: 15200000000, market_cap: 320000000000 },
    BNB: { lp: 315, ch: 8.5, chp: 2.77, volume: 1200000000, market_cap: 48000000000 },
    SOL: { lp: 98, ch: 4.2, chp: 4.48, volume: 2800000000, market_cap: 42000000000 },
    ADA: { lp: 0.52, ch: 0.015, chp: 2.97, volume: 850000000, market_cap: 18000000000 },
  }

  const d = symbols.map((symbol) => {
    const data = fallbackData[symbol] || { lp: 100, ch: 0, chp: 0, volume: 1000000, market_cap: 10000000 }
    return {
      lp: data.lp,
      ch: data.ch,
      chp: data.chp,
      volume: data.volume,
      market_cap: data.market_cap,
      high_price: data.lp * 1.05,
      low_price: data.lp * 0.95,
      open_price: data.lp - data.ch,
    }
  })

  console.log("✅ Static fallback data served")
  return NextResponse.json({ d, source: "fallback" }, { status: 200 })
}

// Map crypto symbols to CoinGecko IDs
function mapToCoinGeckoId(symbol: string): string | null {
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
    SHIB: "shiba-inu",
    MATIC: "matic-network",
    LTC: "litecoin",
    UNI: "uniswap",
    LINK: "chainlink",
    ATOM: "cosmos",
    ETC: "ethereum-classic",
    XLM: "stellar",
    BCH: "bitcoin-cash",
    ALGO: "algorand",
    VET: "vechain",
    ICP: "internet-computer",
    FIL: "filecoin",
    TRX: "tron",
    EOS: "eos",
    AAVE: "aave",
    XTZ: "tezos",
    THETA: "theta-token",
    AXS: "axie-infinity",
    SAND: "the-sandbox",
    MANA: "decentraland",
    CRO: "crypto-com-chain",
    NEAR: "near",
    FTM: "fantom",
    GRT: "the-graph",
    LRC: "loopring",
    ENJ: "enjincoin",
    BAT: "basic-attention-token",
    COMP: "compound-governance-token",
    YFI: "yearn-finance",
    SUSHI: "sushi",
    SNX: "havven",
    MKR: "maker",
    DASH: "dash",
    ZEC: "zcash",
    XMR: "monero",
  }

  return mapping[symbol.toUpperCase()] || null
}
