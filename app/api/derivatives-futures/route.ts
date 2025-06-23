import { NextResponse } from "next/server"

// Mock data generator for derivatives/futures metrics
function generateDerivativesData(interval: string) {
  const now = new Date()
  const days = interval === "1D" ? 1 : interval === "7D" ? 7 : interval === "30D" ? 30 : interval === "90D" ? 90 : 180

  // Generate time series data
  const timeSeriesData = []
  for (let i = days; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000)
    timeSeriesData.push({
      timestamp: date.toISOString(),
      date: date.toISOString().split("T")[0],
      openInterest: 2500000000 + Math.random() * 500000000,
      volume: 15000000000 + Math.random() * 5000000000,
      fundingRate: -0.01 + Math.random() * 0.02,
      longShortRatio: 0.4 + Math.random() * 0.2,
      liquidations: 50000000 + Math.random() * 100000000,
      basis: -50 + Math.random() * 100,
      volatility: 0.6 + Math.random() * 0.4,
      optionsVolume: 500000000 + Math.random() * 200000000,
    })
  }

  // Exchange data
  const exchanges = ["Binance", "OKX", "Bybit", "Deribit", "BitMEX", "FTX", "Huobi", "KuCoin"]
  const exchangeData = exchanges.map((exchange) => ({
    name: exchange,
    openInterest: 500000000 + Math.random() * 1000000000,
    volume24h: 2000000000 + Math.random() * 3000000000,
    fundingRate: -0.02 + Math.random() * 0.04,
    longShortRatio: 0.3 + Math.random() * 0.4,
    marketShare: 5 + Math.random() * 20,
    liquidations24h: 10000000 + Math.random() * 50000000,
  }))

  // Futures contracts
  const futuresContracts = [
    "BTCUSDT-PERP",
    "ETHUSDT-PERP",
    "ADAUSDT-PERP",
    "SOLUSDT-PERP",
    "DOTUSDT-PERP",
    "BTCUSD-0329",
    "ETHUSD-0329",
    "BTCUSD-0628",
    "ETHUSD-0628",
  ].map((contract) => ({
    symbol: contract,
    type: contract.includes("PERP") ? "Perpetual" : "Quarterly",
    openInterest: 100000000 + Math.random() * 500000000,
    volume24h: 500000000 + Math.random() * 1000000000,
    fundingRate: contract.includes("PERP") ? -0.01 + Math.random() * 0.02 : null,
    basis: contract.includes("PERP") ? null : -100 + Math.random() * 200,
    price: 45000 + Math.random() * 10000,
    change24h: -5 + Math.random() * 10,
    expiry: contract.includes("PERP") ? null : "2024-03-29",
  }))

  // Options data
  const optionsData = {
    totalVolume24h: 800000000 + Math.random() * 400000000,
    totalOpenInterest: 1200000000 + Math.random() * 600000000,
    putCallRatio: 0.6 + Math.random() * 0.8,
    impliedVolatility: 0.65 + Math.random() * 0.3,
    maxPain: 45000 + Math.random() * 5000,
    gammaExposure: -500000000 + Math.random() * 1000000000,
    deltaHedging: 200000000 + Math.random() * 400000000,
  }

  // Liquidation data
  const liquidationData = timeSeriesData.slice(-24).map((item, index) => ({
    timestamp: item.timestamp,
    hour: index,
    longLiquidations: 20000000 + Math.random() * 40000000,
    shortLiquidations: 15000000 + Math.random() * 35000000,
    totalLiquidations: 35000000 + Math.random() * 75000000,
  }))

  // Volatility surface data
  const strikes = [40000, 42000, 44000, 46000, 48000, 50000, 52000, 54000, 56000]
  const expiries = ["1W", "2W", "1M", "2M", "3M", "6M"]
  const volatilitySurface = expiries.map((expiry) => ({
    expiry,
    data: strikes.map((strike) => ({
      strike,
      callIV: 0.4 + Math.random() * 0.6,
      putIV: 0.45 + Math.random() * 0.6,
      callVolume: Math.random() * 10000000,
      putVolume: Math.random() * 10000000,
    })),
  }))

  return {
    interval,
    lastUpdated: now.toISOString(),
    summary: {
      totalOpenInterest: exchangeData.reduce((sum, ex) => sum + ex.openInterest, 0),
      totalVolume24h: exchangeData.reduce((sum, ex) => sum + ex.volume24h, 0),
      avgFundingRate: exchangeData.reduce((sum, ex) => sum + ex.fundingRate, 0) / exchangeData.length,
      totalLiquidations24h: exchangeData.reduce((sum, ex) => sum + ex.liquidations24h, 0),
      longShortRatio: exchangeData.reduce((sum, ex) => sum + ex.longShortRatio, 0) / exchangeData.length,
      optionsVolume24h: optionsData.totalVolume24h,
      fearGreedIndex: 45 + Math.random() * 30,
    },
    timeSeries: timeSeriesData,
    exchanges: exchangeData,
    contracts: futuresContracts,
    options: optionsData,
    liquidations: liquidationData,
    volatilitySurface,
    termStructure: [
      { expiry: "1W", rate: 0.05 + Math.random() * 0.1 },
      { expiry: "2W", rate: 0.06 + Math.random() * 0.1 },
      { expiry: "1M", rate: 0.08 + Math.random() * 0.1 },
      { expiry: "2M", rate: 0.1 + Math.random() * 0.1 },
      { expiry: "3M", rate: 0.12 + Math.random() * 0.1 },
      { expiry: "6M", rate: 0.15 + Math.random() * 0.1 },
    ],
    topMovers: [
      { symbol: "BTCUSDT-PERP", change: 5.2, volume: 2500000000 },
      { symbol: "ETHUSDT-PERP", change: -3.1, volume: 1800000000 },
      { symbol: "SOLUSDT-PERP", change: 8.7, volume: 450000000 },
      { symbol: "ADAUSDT-PERP", change: -2.4, volume: 320000000 },
    ],
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const interval = searchParams.get("interval") || "7D"

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const data = generateDerivativesData(interval)

    return NextResponse.json(data)
  } catch (error) {
    console.error("Error fetching derivatives data:", error)
    return NextResponse.json({ error: "Failed to fetch derivatives data" }, { status: 500 })
  }
}
