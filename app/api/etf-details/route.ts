import { type NextRequest, NextResponse } from "next/server"

interface ETFDetails {
  ticker: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap: string
  nav: number
  premium: number
  aum: string
  expenseRatio: string
  inceptionDate: string
  ytdReturn: string
  oneYearReturn: string
  threeYearReturn: string
  holdings: Array<{
    name: string
    weight: number
    shares?: number
  }>
  fundFacts: {
    cusip: string
    isin: string
    exchange: string
    currency: string
    dividendYield: string
    peRatio: string
    beta: string
  }
  description: string
  strategy: string
  risks: string[]
  fees: {
    managementFee: string
    totalExpenseRatio: string
    creationRedemptionFee: string
  }
  performance: {
    oneDay: string
    oneWeek: string
    oneMonth: string
    threeMonth: string
    sixMonth: string
    ytd: string
    oneYear: string
    threeYear: string
    fiveYear: string
  }
  lastUpdated: string
}

// Mock data that simulates real API responses
const etfData: Record<string, ETFDetails> = {
  BITO: {
    ticker: "BITO",
    name: "ProShares Bitcoin Strategy ETF",
    price: 28.45,
    change: 1.23,
    changePercent: 4.52,
    volume: 2847392,
    marketCap: "$1.2B",
    nav: 28.42,
    premium: 0.11,
    aum: "$1.2B",
    expenseRatio: "0.95%",
    inceptionDate: "2021-10-19",
    ytdReturn: "+45.2%",
    oneYearReturn: "+38.7%",
    threeYearReturn: "+12.4%",
    holdings: [
      { name: "Bitcoin Futures (Front Month)", weight: 65.2 },
      { name: "Bitcoin Futures (Second Month)", weight: 28.1 },
      { name: "Cash and Cash Equivalents", weight: 4.8 },
      { name: "T-Bills (3-Month)", weight: 1.9 },
    ],
    fundFacts: {
      cusip: "74347B854",
      isin: "US74347B8540",
      exchange: "NYSE Arca",
      currency: "USD",
      dividendYield: "0.00%",
      peRatio: "N/A",
      beta: "1.85",
    },
    description:
      "The ProShares Bitcoin Strategy ETF seeks investment results that correspond to the performance of bitcoin. The fund invests in bitcoin futures contracts and does not invest directly in bitcoin.",
    strategy:
      'The fund uses a "rolling" strategy where it invests in near-month bitcoin futures contracts and rolls them forward before expiration to maintain exposure.',
    risks: [
      "High volatility and potential for significant losses",
      "Futures contango and backwardation effects",
      "Regulatory and legal risks",
      "Counterparty risk from futures contracts",
      "Limited operating history",
    ],
    fees: {
      managementFee: "0.95%",
      totalExpenseRatio: "0.95%",
      creationRedemptionFee: "0.00%",
    },
    performance: {
      oneDay: "+4.52%",
      oneWeek: "+8.21%",
      oneMonth: "+12.45%",
      threeMonth: "+18.92%",
      sixMonth: "+28.73%",
      ytd: "+45.2%",
      oneYear: "+38.7%",
      threeYear: "+12.4%",
      fiveYear: "N/A",
    },
    lastUpdated: new Date().toISOString(),
  },
  GBTC: {
    ticker: "GBTC",
    name: "Grayscale Bitcoin Trust",
    price: 42.18,
    change: 2.87,
    changePercent: 7.31,
    volume: 8472639,
    marketCap: "$8.1B",
    nav: 42.15,
    premium: 0.07,
    aum: "$8.1B",
    expenseRatio: "1.50%",
    inceptionDate: "2013-09-25",
    ytdReturn: "+38.7%",
    oneYearReturn: "+42.1%",
    threeYearReturn: "+15.8%",
    holdings: [
      { name: "Bitcoin", weight: 99.8, shares: 635040 },
      { name: "Cash and Cash Equivalents", weight: 0.2 },
    ],
    fundFacts: {
      cusip: "389132104",
      isin: "US3891321047",
      exchange: "OTC Markets",
      currency: "USD",
      dividendYield: "0.00%",
      peRatio: "N/A",
      beta: "1.92",
    },
    description:
      "Grayscale Bitcoin Trust is a digital currency investment product that enables investors to gain exposure to the price movement of bitcoin through a traditional investment vehicle.",
    strategy:
      "The trust holds bitcoin and issues shares on a quarterly basis. Each share represents a fractional undivided beneficial interest in the bitcoin held by the trust.",
    risks: [
      "Extreme price volatility of bitcoin",
      "Regulatory uncertainty",
      "Security risks and potential theft",
      "Limited liquidity and trading premium/discount",
      "No guarantee of correlation with bitcoin price",
    ],
    fees: {
      managementFee: "1.50%",
      totalExpenseRatio: "1.50%",
      creationRedemptionFee: "0.00%",
    },
    performance: {
      oneDay: "+7.31%",
      oneWeek: "+12.84%",
      oneMonth: "+15.67%",
      threeMonth: "+22.41%",
      sixMonth: "+31.28%",
      ytd: "+38.7%",
      oneYear: "+42.1%",
      threeYear: "+15.8%",
      fiveYear: "+28.4%",
    },
    lastUpdated: new Date().toISOString(),
  },
  FBTC: {
    ticker: "FBTC",
    name: "Fidelity Wise Origin Bitcoin Fund",
    price: 51.23,
    change: 3.45,
    changePercent: 7.22,
    volume: 4829374,
    marketCap: "$2.8B",
    nav: 51.21,
    premium: 0.04,
    aum: "$2.8B",
    expenseRatio: "0.25%",
    inceptionDate: "2024-01-11",
    ytdReturn: "+52.1%",
    oneYearReturn: "N/A",
    threeYearReturn: "N/A",
    holdings: [
      { name: "Bitcoin", weight: 99.9, shares: 178950 },
      { name: "Cash and Cash Equivalents", weight: 0.1 },
    ],
    fundFacts: {
      cusip: "31635V109",
      isin: "US31635V1008",
      exchange: "Cboe BZX",
      currency: "USD",
      dividendYield: "0.00%",
      peRatio: "N/A",
      beta: "1.88",
    },
    description:
      "The Fidelity Wise Origin Bitcoin Fund seeks to provide investment returns that correspond to the performance of bitcoin by holding bitcoin directly.",
    strategy:
      "The fund invests directly in bitcoin and uses a custodial model to securely store the digital assets. It aims to track the price of bitcoin minus fees and expenses.",
    risks: [
      "High volatility of bitcoin prices",
      "Cybersecurity and custody risks",
      "Regulatory and legal uncertainties",
      "Market manipulation risks",
      "Technology and operational risks",
    ],
    fees: {
      managementFee: "0.25%",
      totalExpenseRatio: "0.25%",
      creationRedemptionFee: "0.00%",
    },
    performance: {
      oneDay: "+7.22%",
      oneWeek: "+11.45%",
      oneMonth: "+18.92%",
      threeMonth: "+28.73%",
      sixMonth: "+41.28%",
      ytd: "+52.1%",
      oneYear: "N/A",
      threeYear: "N/A",
      fiveYear: "N/A",
    },
    lastUpdated: new Date().toISOString(),
  },
  DAPP: {
    ticker: "DAPP",
    name: "VanEck Digital Transformation ETF",
    price: 18.92,
    change: 0.87,
    changePercent: 4.82,
    volume: 156789,
    marketCap: "$45M",
    nav: 18.89,
    premium: 0.16,
    aum: "$45M",
    expenseRatio: "0.65%",
    inceptionDate: "2021-04-20",
    ytdReturn: "+22.1%",
    oneYearReturn: "+19.8%",
    threeYearReturn: "+8.4%",
    holdings: [
      { name: "Coinbase Global Inc", weight: 8.7 },
      { name: "MicroStrategy Inc", weight: 7.2 },
      { name: "Block Inc", weight: 6.8 },
      { name: "NVIDIA Corporation", weight: 6.1 },
      { name: "Taiwan Semiconductor", weight: 5.9 },
      { name: "Advanced Micro Devices", weight: 5.4 },
      { name: "PayPal Holdings", weight: 4.8 },
      { name: "Shopify Inc", weight: 4.2 },
    ],
    fundFacts: {
      cusip: "92189F409",
      isin: "US92189F4097",
      exchange: "Nasdaq",
      currency: "USD",
      dividendYield: "0.45%",
      peRatio: "28.4",
      beta: "1.34",
    },
    description:
      "The VanEck Digital Transformation ETF seeks to replicate the price and yield performance of the MVIS Global Digital Assets Equity Index.",
    strategy:
      "The fund invests in companies that derive at least 50% of their revenues from digital assets, blockchain technology, or digital transformation activities.",
    risks: [
      "Concentration in technology sector",
      "Volatility of digital asset markets",
      "Regulatory changes affecting blockchain",
      "Competition and technological obsolescence",
      "Small and mid-cap company risks",
    ],
    fees: {
      managementFee: "0.65%",
      totalExpenseRatio: "0.65%",
      creationRedemptionFee: "0.00%",
    },
    performance: {
      oneDay: "+4.82%",
      oneWeek: "+7.23%",
      oneMonth: "+9.84%",
      threeMonth: "+14.67%",
      sixMonth: "+18.92%",
      ytd: "+22.1%",
      oneYear: "+19.8%",
      threeYear: "+8.4%",
      fiveYear: "N/A",
    },
    lastUpdated: new Date().toISOString(),
  },
  BLOK: {
    ticker: "BLOK",
    name: "Amplify Transformational Data Sharing ETF",
    price: 24.67,
    change: 1.12,
    changePercent: 4.75,
    volume: 287456,
    marketCap: "$180M",
    nav: 24.64,
    premium: 0.12,
    aum: "$180M",
    expenseRatio: "0.71%",
    inceptionDate: "2018-01-17",
    ytdReturn: "+18.9%",
    oneYearReturn: "+16.7%",
    threeYearReturn: "+12.3%",
    holdings: [
      { name: "Marathon Digital Holdings", weight: 9.2 },
      { name: "Riot Platforms Inc", weight: 8.4 },
      { name: "Coinbase Global Inc", weight: 7.8 },
      { name: "MicroStrategy Inc", weight: 6.9 },
      { name: "CleanSpark Inc", weight: 5.7 },
      { name: "Hut 8 Mining Corp", weight: 4.8 },
      { name: "Bitfarms Ltd", weight: 4.2 },
      { name: "Core Scientific Inc", weight: 3.9 },
    ],
    fundFacts: {
      cusip: "032108108",
      isin: "US0321081088",
      exchange: "NYSE Arca",
      currency: "USD",
      dividendYield: "0.12%",
      peRatio: "35.7",
      beta: "1.67",
    },
    description:
      "The Amplify Transformational Data Sharing ETF is an actively managed ETF that seeks to provide investment results that correspond to the performance of companies actively involved in the development and utilization of transformational data sharing technologies.",
    strategy:
      "The fund uses fundamental analysis to invest in companies involved in blockchain technology, including cryptocurrency mining, blockchain infrastructure, and digital payment systems.",
    risks: [
      "Active management risk",
      "Concentration in blockchain sector",
      "Cryptocurrency market volatility",
      "Regulatory and legal risks",
      "Technology and cybersecurity risks",
    ],
    fees: {
      managementFee: "0.71%",
      totalExpenseRatio: "0.71%",
      creationRedemptionFee: "0.00%",
    },
    performance: {
      oneDay: "+4.75%",
      oneWeek: "+8.92%",
      oneMonth: "+11.34%",
      threeMonth: "+15.78%",
      sixMonth: "+17.45%",
      ytd: "+18.9%",
      oneYear: "+16.7%",
      threeYear: "+12.3%",
      fiveYear: "+24.8%",
    },
    lastUpdated: new Date().toISOString(),
  },
  BKCH: {
    ticker: "BKCH",
    name: "Global X Blockchain ETF",
    price: 12.84,
    change: 0.58,
    changePercent: 4.73,
    volume: 89234,
    marketCap: "$25M",
    nav: 12.82,
    premium: 0.16,
    aum: "$25M",
    expenseRatio: "0.50%",
    inceptionDate: "2021-07-14",
    ytdReturn: "+15.3%",
    oneYearReturn: "+13.8%",
    threeYearReturn: "+6.2%",
    holdings: [
      { name: "Canaan Inc", weight: 12.4 },
      { name: "Hut 8 Mining Corp", weight: 10.8 },
      { name: "Bitfarms Ltd", weight: 9.7 },
      { name: "Core Scientific Inc", weight: 8.9 },
      { name: "Marathon Digital Holdings", weight: 8.2 },
      { name: "Riot Platforms Inc", weight: 7.6 },
      { name: "CleanSpark Inc", weight: 6.4 },
      { name: "Cipher Mining Inc", weight: 5.8 },
    ],
    fundFacts: {
      cusip: "37954Y847",
      isin: "US37954Y8473",
      exchange: "Nasdaq",
      currency: "USD",
      dividendYield: "0.00%",
      peRatio: "42.1",
      beta: "1.89",
    },
    description:
      "The Global X Blockchain ETF seeks to invest in companies that are positioned to benefit from the increased adoption of blockchain technology.",
    strategy:
      "The fund tracks the Solactive Blockchain Index, which includes companies involved in blockchain technology development, cryptocurrency mining, and digital asset infrastructure.",
    risks: [
      "Concentration in emerging technology",
      "High volatility and beta",
      "Regulatory uncertainty",
      "Competition and technological change",
      "Small-cap company risks",
    ],
    fees: {
      managementFee: "0.50%",
      totalExpenseRatio: "0.50%",
      creationRedemptionFee: "0.00%",
    },
    performance: {
      oneDay: "+4.73%",
      oneWeek: "+7.89%",
      oneMonth: "+10.23%",
      threeMonth: "+12.67%",
      sixMonth: "+14.92%",
      ytd: "+15.3%",
      oneYear: "+13.8%",
      threeYear: "+6.2%",
      fiveYear: "N/A",
    },
    lastUpdated: new Date().toISOString(),
  },
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const ticker = searchParams.get("ticker")

  if (!ticker) {
    return NextResponse.json({ error: "Ticker parameter is required" }, { status: 400 })
  }

  const etf = etfData[ticker.toUpperCase()]

  if (!etf) {
    return NextResponse.json({ error: "ETF not found" }, { status: 404 })
  }

  // Simulate real-time price updates
  const priceVariation = (Math.random() - 0.5) * 0.1 // ±5% variation
  const updatedPrice = etf.price * (1 + priceVariation)
  const change = updatedPrice - etf.price
  const changePercent = (change / etf.price) * 100

  const updatedETF = {
    ...etf,
    price: Number(updatedPrice.toFixed(2)),
    change: Number(change.toFixed(2)),
    changePercent: Number(changePercent.toFixed(2)),
    lastUpdated: new Date().toISOString(),
  }

  return NextResponse.json(updatedETF)
}
