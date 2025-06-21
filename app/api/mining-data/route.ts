import { NextResponse } from "next/server"

const COINGECKO = "https://api.coingecko.com/api/v3"

export const dynamic = "force-dynamic"

interface MiningData {
  coin: string
  symbol: string
  algorithm: string
  price: number
  difficulty: number
  blockReward: number
  networkHashrate: string
  profitability: number
  dailyRevenue: number
  monthlyRevenue: number
  yearlyRevenue: number
  breakEvenDays: number
  roi: number
}

export async function GET() {
  try {
    // Fetch real cryptocurrency prices from CoinGecko
    const response = await fetch(
      `${COINGECKO}/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,litecoin,dogecoin,monero&order=market_cap_desc&per_page=10&page=1&sparkline=false&price_change_percentage=24h`,
      { next: { revalidate: 300 } }, // Cache for 5 minutes
    )

    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status}`)
    }

    const coinData = await response.json()

    // Create a mapping of coin data
    const coinMap = coinData.reduce((acc: any, coin: any) => {
      acc[coin.id] = coin
      return acc
    }, {})

    // Calculate mining profitability based on current prices
    const calculateMiningMetrics = (price: number, baseHashrate: number, basePower: number) => {
      // Simplified mining profitability calculation
      // In reality, this would involve complex difficulty adjustments and network hashrate
      const dailyRevenue = price * 0.00028 * (baseHashrate / 100) // Rough estimate
      const electricityCost = (basePower / 1000) * 24 * 0.12 // $0.12/kWh
      const dailyProfit = dailyRevenue - electricityCost
      const profitability = Math.max(0, Math.min(100, (dailyProfit / dailyRevenue) * 100))

      return {
        dailyRevenue: Math.max(0, dailyRevenue),
        monthlyRevenue: Math.max(0, dailyRevenue * 30),
        yearlyRevenue: Math.max(0, dailyRevenue * 365),
        profitability: Math.round(profitability),
        breakEvenDays: dailyProfit > 0 ? Math.round(2500 / dailyProfit) : 999,
        roi: dailyProfit > 0 ? Math.round(((dailyRevenue * 365) / 2500) * 100) : 0,
      }
    }

    const miningData: MiningData[] = [
      {
        coin: "Bitcoin",
        symbol: "BTC",
        algorithm: "SHA-256",
        price: coinMap.bitcoin?.current_price || 0,
        difficulty: 67957790298897,
        blockReward: 6.25,
        networkHashrate: "450 EH/s",
        ...calculateMiningMetrics(coinMap.bitcoin?.current_price || 0, 110, 3250),
      },
      {
        coin: "Ethereum",
        symbol: "ETH",
        algorithm: "Ethash",
        price: coinMap.ethereum?.current_price || 0,
        difficulty: 0,
        blockReward: 0,
        networkHashrate: "0 TH/s",
        profitability: 0,
        dailyRevenue: 0,
        monthlyRevenue: 0,
        yearlyRevenue: 0,
        breakEvenDays: 0,
        roi: 0,
      },
      {
        coin: "Litecoin",
        symbol: "LTC",
        algorithm: "Scrypt",
        price: coinMap.litecoin?.current_price || 0,
        difficulty: 26742304,
        blockReward: 12.5,
        networkHashrate: "850 TH/s",
        ...calculateMiningMetrics(coinMap.litecoin?.current_price || 0, 9500, 3425),
      },
      {
        coin: "Dogecoin",
        symbol: "DOGE",
        algorithm: "Scrypt",
        price: coinMap.dogecoin?.current_price || 0,
        difficulty: 9654321,
        blockReward: 10000,
        networkHashrate: "650 TH/s",
        ...calculateMiningMetrics(coinMap.dogecoin?.current_price || 0, 9500, 3425),
      },
      {
        coin: "Monero",
        symbol: "XMR",
        algorithm: "RandomX",
        price: coinMap.monero?.current_price || 0,
        difficulty: 285432109876,
        blockReward: 0.6,
        networkHashrate: "2.8 GH/s",
        ...calculateMiningMetrics(coinMap.monero?.current_price || 0, 50, 2000),
      },
    ]

    return NextResponse.json({
      miningData,
      lastUpdated: new Date().toISOString(),
      success: true,
    })
  } catch (error) {
    console.error("Error fetching mining data:", error)

    // Return fallback data with current timestamp
    const fallbackData: MiningData[] = [
      {
        coin: "Bitcoin",
        symbol: "BTC",
        algorithm: "SHA-256",
        price: 43250,
        difficulty: 67957790298897,
        blockReward: 6.25,
        networkHashrate: "450 EH/s",
        profitability: 85,
        dailyRevenue: 12.45,
        monthlyRevenue: 373.5,
        yearlyRevenue: 4542,
        breakEvenDays: 180,
        roi: 15.2,
      },
      {
        coin: "Ethereum",
        symbol: "ETH",
        algorithm: "Ethash",
        price: 2650,
        difficulty: 0,
        blockReward: 0,
        networkHashrate: "0 TH/s",
        profitability: 0,
        dailyRevenue: 0,
        monthlyRevenue: 0,
        yearlyRevenue: 0,
        breakEvenDays: 0,
        roi: 0,
      },
      {
        coin: "Litecoin",
        symbol: "LTC",
        algorithm: "Scrypt",
        price: 72,
        difficulty: 26742304,
        blockReward: 12.5,
        networkHashrate: "850 TH/s",
        profitability: 65,
        dailyRevenue: 8.2,
        monthlyRevenue: 246,
        yearlyRevenue: 2993,
        breakEvenDays: 220,
        roi: 12.8,
      },
      {
        coin: "Dogecoin",
        symbol: "DOGE",
        algorithm: "Scrypt",
        price: 0.08,
        difficulty: 9654321,
        blockReward: 10000,
        networkHashrate: "650 TH/s",
        profitability: 45,
        dailyRevenue: 5.8,
        monthlyRevenue: 174,
        yearlyRevenue: 2117,
        breakEvenDays: 280,
        roi: 8.5,
      },
      {
        coin: "Monero",
        symbol: "XMR",
        algorithm: "RandomX",
        price: 155,
        difficulty: 285432109876,
        blockReward: 0.6,
        networkHashrate: "2.8 GH/s",
        profitability: 55,
        dailyRevenue: 6.9,
        monthlyRevenue: 207,
        yearlyRevenue: 2518,
        breakEvenDays: 240,
        roi: 10.2,
      },
    ]

    return NextResponse.json({
      miningData: fallbackData,
      lastUpdated: new Date().toISOString(),
      success: false,
      message: "Using fallback data due to API error",
    })
  }
}
