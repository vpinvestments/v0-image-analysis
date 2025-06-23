import { NextResponse } from "next/server"

interface OnChainMetrics {
  network: string
  transactions24h: number
  activeAddresses: number
  hashRate?: string
  difficulty?: string
  blockTime: number
  fees: {
    average: number
    median: number
    high: number
  }
  tvl?: number
  dexVolume24h?: number
  nftVolume24h?: number
  stakingRatio?: number
  validatorCount?: number
  exchangeInflows: number
  exchangeOutflows: number
  whaleTransactions: number
  socialSentiment: number
  networkValue: number
  realizedCap?: number
  mvrv?: number
  dormancy?: number
}

interface DeFiProtocol {
  name: string
  tvl: number
  change24h: number
  category: string
  chain: string
}

interface WhaleTransaction {
  hash: string
  value: number
  from: string
  to: string
  timestamp: number
  type: "exchange_deposit" | "exchange_withdrawal" | "whale_to_whale" | "unknown"
}

// Simulated real-time data - in production, this would fetch from multiple APIs
const generateNetworkMetrics = (network: string): OnChainMetrics => {
  const baseMetrics = {
    bitcoin: {
      transactions24h: 285000 + Math.floor(Math.random() * 50000),
      activeAddresses: 850000 + Math.floor(Math.random() * 100000),
      hashRate: `${(380 + Math.random() * 40).toFixed(1)} EH/s`,
      difficulty: `${(62.5 + Math.random() * 5).toFixed(2)}T`,
      blockTime: 9.8 + Math.random() * 0.4,
      fees: {
        average: 15 + Math.random() * 10,
        median: 8 + Math.random() * 5,
        high: 45 + Math.random() * 20,
      },
      exchangeInflows: 12500 + Math.random() * 5000,
      exchangeOutflows: 8900 + Math.random() * 3000,
      whaleTransactions: 145 + Math.floor(Math.random() * 50),
      socialSentiment: 0.65 + Math.random() * 0.2,
      networkValue: 850000000000 + Math.random() * 100000000000,
      realizedCap: 450000000000 + Math.random() * 50000000000,
      mvrv: 1.85 + Math.random() * 0.3,
      dormancy: 0.45 + Math.random() * 0.1,
    },
    ethereum: {
      transactions24h: 1200000 + Math.floor(Math.random() * 200000),
      activeAddresses: 450000 + Math.floor(Math.random() * 80000),
      blockTime: 12.1 + Math.random() * 0.3,
      fees: {
        average: 25 + Math.random() * 15,
        median: 18 + Math.random() * 8,
        high: 85 + Math.random() * 30,
      },
      tvl: 45000000000 + Math.random() * 10000000000,
      dexVolume24h: 2800000000 + Math.random() * 500000000,
      nftVolume24h: 15000000 + Math.random() * 5000000,
      stakingRatio: 0.22 + Math.random() * 0.03,
      validatorCount: 850000 + Math.floor(Math.random() * 50000),
      exchangeInflows: 185000 + Math.random() * 30000,
      exchangeOutflows: 142000 + Math.random() * 25000,
      whaleTransactions: 320 + Math.floor(Math.random() * 80),
      socialSentiment: 0.72 + Math.random() * 0.15,
      networkValue: 320000000000 + Math.random() * 50000000000,
    },
    binance: {
      transactions24h: 8500000 + Math.floor(Math.random() * 1500000),
      activeAddresses: 1200000 + Math.floor(Math.random() * 200000),
      blockTime: 3.0 + Math.random() * 0.1,
      fees: {
        average: 0.15 + Math.random() * 0.1,
        median: 0.12 + Math.random() * 0.05,
        high: 0.45 + Math.random() * 0.2,
      },
      tvl: 8500000000 + Math.random() * 2000000000,
      dexVolume24h: 1200000000 + Math.random() * 300000000,
      validatorCount: 21,
      exchangeInflows: 95000 + Math.random() * 15000,
      exchangeOutflows: 78000 + Math.random() * 12000,
      whaleTransactions: 180 + Math.floor(Math.random() * 40),
      socialSentiment: 0.68 + Math.random() * 0.18,
      networkValue: 48000000000 + Math.random() * 8000000000,
    },
    solana: {
      transactions24h: 25000000 + Math.floor(Math.random() * 5000000),
      activeAddresses: 380000 + Math.floor(Math.random() * 60000),
      blockTime: 0.4 + Math.random() * 0.1,
      fees: {
        average: 0.0005 + Math.random() * 0.0003,
        median: 0.0003 + Math.random() * 0.0002,
        high: 0.002 + Math.random() * 0.001,
      },
      tvl: 1800000000 + Math.random() * 400000000,
      dexVolume24h: 450000000 + Math.random() * 100000000,
      nftVolume24h: 2500000 + Math.random() * 800000,
      stakingRatio: 0.68 + Math.random() * 0.05,
      validatorCount: 1850 + Math.floor(Math.random() * 150),
      exchangeInflows: 25000 + Math.random() * 8000,
      exchangeOutflows: 18500 + Math.random() * 5000,
      whaleTransactions: 95 + Math.floor(Math.random() * 25),
      socialSentiment: 0.75 + Math.random() * 0.12,
      networkValue: 42000000000 + Math.random() * 8000000000,
    },
    polygon: {
      transactions24h: 3200000 + Math.floor(Math.random() * 800000),
      activeAddresses: 285000 + Math.floor(Math.random() * 45000),
      blockTime: 2.1 + Math.random() * 0.2,
      fees: {
        average: 0.02 + Math.random() * 0.01,
        median: 0.015 + Math.random() * 0.008,
        high: 0.08 + Math.random() * 0.03,
      },
      tvl: 1200000000 + Math.random() * 300000000,
      dexVolume24h: 85000000 + Math.random() * 25000000,
      validatorCount: 100,
      exchangeInflows: 8500 + Math.random() * 2000,
      exchangeOutflows: 6200 + Math.random() * 1500,
      whaleTransactions: 45 + Math.floor(Math.random() * 15),
      socialSentiment: 0.71 + Math.random() * 0.14,
      networkValue: 9500000000 + Math.random() * 2000000000,
    },
  }

  const metrics = baseMetrics[network as keyof typeof baseMetrics] || baseMetrics.bitcoin
  return {
    network,
    ...metrics,
  }
}

const generateDeFiProtocols = (): DeFiProtocol[] => {
  return [
    {
      name: "Uniswap V3",
      tvl: 4200000000 + Math.random() * 800000000,
      change24h: -2.5 + Math.random() * 10,
      category: "DEX",
      chain: "Ethereum",
    },
    {
      name: "Aave V3",
      tvl: 6800000000 + Math.random() * 1200000000,
      change24h: 1.2 + Math.random() * 8,
      category: "Lending",
      chain: "Multi-chain",
    },
    {
      name: "Compound",
      tvl: 2100000000 + Math.random() * 400000000,
      change24h: -0.8 + Math.random() * 6,
      category: "Lending",
      chain: "Ethereum",
    },
    {
      name: "PancakeSwap",
      tvl: 2800000000 + Math.random() * 500000000,
      change24h: 3.1 + Math.random() * 7,
      category: "DEX",
      chain: "BSC",
    },
    {
      name: "Curve Finance",
      tvl: 3500000000 + Math.random() * 600000000,
      change24h: 0.5 + Math.random() * 5,
      category: "DEX",
      chain: "Multi-chain",
    },
    {
      name: "Lido",
      tvl: 15200000000 + Math.random() * 2000000000,
      change24h: 2.8 + Math.random() * 4,
      category: "Staking",
      chain: "Ethereum",
    },
    {
      name: "MakerDAO",
      tvl: 5800000000 + Math.random() * 800000000,
      change24h: -1.2 + Math.random() * 6,
      category: "CDP",
      chain: "Ethereum",
    },
    {
      name: "Raydium",
      tvl: 450000000 + Math.random() * 100000000,
      change24h: 4.2 + Math.random() * 8,
      category: "DEX",
      chain: "Solana",
    },
  ]
}

const generateWhaleTransactions = (): WhaleTransaction[] => {
  const transactions: WhaleTransaction[] = []
  const types: WhaleTransaction["type"][] = ["exchange_deposit", "exchange_withdrawal", "whale_to_whale", "unknown"]

  for (let i = 0; i < 20; i++) {
    transactions.push({
      hash: `0x${Math.random().toString(16).substr(2, 64)}`,
      value: 1000000 + Math.random() * 50000000,
      from: `0x${Math.random().toString(16).substr(2, 40)}`,
      to: `0x${Math.random().toString(16).substr(2, 40)}`,
      timestamp: Date.now() - Math.floor(Math.random() * 86400000),
      type: types[Math.floor(Math.random() * types.length)],
    })
  }

  return transactions.sort((a, b) => b.timestamp - a.timestamp)
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const network = searchParams.get("network") || "all"

    if (network === "all") {
      // Return data for all networks
      const networks = ["bitcoin", "ethereum", "binance", "solana", "polygon"]
      const allMetrics = networks.map((net) => generateNetworkMetrics(net))

      return NextResponse.json({
        networks: allMetrics,
        defiProtocols: generateDeFiProtocols(),
        whaleTransactions: generateWhaleTransactions(),
        totalTVL: 45000000000 + Math.random() * 10000000000,
        totalDEXVolume: 3500000000 + Math.random() * 800000000,
        totalNFTVolume: 18000000 + Math.random() * 6000000,
        fearGreedIndex: 65 + Math.floor(Math.random() * 20),
        lastUpdated: Date.now(),
      })
    } else {
      // Return data for specific network
      const metrics = generateNetworkMetrics(network)
      return NextResponse.json({
        network: metrics,
        whaleTransactions: generateWhaleTransactions().slice(0, 10),
        lastUpdated: Date.now(),
      })
    }
  } catch (error) {
    console.error("Error fetching on-chain analytics:", error)
    return NextResponse.json({ error: "Failed to fetch on-chain analytics" }, { status: 500 })
  }
}
