import { NextResponse } from "next/server"

const COINGECKO = "https://api.coingecko.com/api/v3"

export const dynamic = "force-dynamic" // always fetch fresh data

export async function GET() {
  try {
    // fetch top-100 coins & global data in parallel
    const [coinsRes, globalRes] = await Promise.all([
      fetch(
        `${COINGECKO}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=true&price_change_percentage=24h,7d`,
        { next: { revalidate: 300 } }, // 5-min edge-cache
      ),
      fetch(`${COINGECKO}/global`, { next: { revalidate: 300 } }),
    ])

    if (!coinsRes.ok || !globalRes.ok) {
      throw new Error("CoinGecko returned a bad response")
    }

    const [coins, globalRaw] = await Promise.all([coinsRes.json(), globalRes.json()])

    return NextResponse.json({
      coins,
      global: globalRaw.data,
      success: true,
    })
  } catch (err) {
    console.error("Market-data proxy failed:", err)
    return NextResponse.json({ success: false, message: "Unable to fetch market data." }, { status: 500 })
  }
}
