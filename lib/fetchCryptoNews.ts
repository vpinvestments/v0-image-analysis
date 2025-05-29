import type { NewsArticle } from "@/types/NewsArticle"

// This is a mock function that simulates fetching news from an API
export async function fetchCryptoNews(): Promise<NewsArticle[]> {
  // In a real implementation, this would fetch from an API
  // For now, we'll return mock data
  return [
    {
      title: "Bitcoin Surges Past $60,000 as Institutional Adoption Accelerates",
      description:
        "Bitcoin has surged past $60,000 as institutional investors continue to pour money into the cryptocurrency market, with major companies adding BTC to their balance sheets.",
      url: "https://example.com/bitcoin-surge",
      imageUrl: "/placeholder.svg?height=300&width=500&text=Bitcoin+Surge",
      source: "CoinDesk",
      publishedAt: new Date().toISOString(),
      author: "John Smith",
      category: "Markets",
      tags: ["Bitcoin", "Institutional", "Price"],
    },
    {
      title: "Ethereum's Dencun Upgrade Successfully Reduces Layer 2 Transaction Costs",
      description:
        "Ethereum's latest upgrade has dramatically reduced costs for Layer 2 solutions, making DeFi more accessible to retail users worldwide.",
      url: "https://example.com/ethereum-upgrade",
      imageUrl: "/placeholder.svg?height=300&width=500&text=Ethereum+Upgrade",
      source: "The Block",
      publishedAt: new Date().toISOString(),
      author: "Jane Doe",
      category: "Technology",
      tags: ["Ethereum", "Layer 2", "DeFi"],
    },
    {
      title: "SEC Approves Spot Ethereum ETF Applications from Multiple Issuers",
      description:
        "The Securities and Exchange Commission has approved applications for spot Ethereum ETFs from multiple issuers, opening the door for institutional investment in ETH.",
      url: "https://example.com/ethereum-etf",
      imageUrl: "/placeholder.svg?height=300&width=500&text=Ethereum+ETF",
      source: "Bloomberg",
      publishedAt: new Date().toISOString(),
      author: "Michael Johnson",
      category: "Regulation",
      tags: ["Ethereum", "ETF", "SEC"],
    },
    {
      title: "Solana DeFi Ecosystem Surpasses $10 Billion in Total Value Locked",
      description:
        "Solana's DeFi ecosystem has reached a significant milestone, surpassing $10 billion in total value locked as users flock to its high-speed, low-cost blockchain.",
      url: "https://example.com/solana-defi",
      imageUrl: "/placeholder.svg?height=300&width=500&text=Solana+DeFi",
      source: "Decrypt",
      publishedAt: new Date().toISOString(),
      author: "Sarah Williams",
      category: "DeFi",
      tags: ["Solana", "DeFi", "TVL"],
    },
    {
      title: "Central Banks Accelerate CBDC Development as Digital Currency Adoption Grows",
      description:
        "Central banks worldwide are accelerating their development of Central Bank Digital Currencies (CBDCs) as digital payment adoption continues to grow globally.",
      url: "https://example.com/cbdc-development",
      imageUrl: "/placeholder.svg?height=300&width=500&text=CBDC+Development",
      source: "Financial Times",
      publishedAt: new Date().toISOString(),
      author: "Robert Brown",
      category: "CBDC",
      tags: ["CBDC", "Central Banks", "Digital Currency"],
    },
    {
      title: "NFT Market Shows Signs of Recovery as Trading Volume Increases 40%",
      description:
        "The NFT market is showing signs of recovery after a prolonged downturn, with trading volume increasing by 40% month-over-month across major marketplaces.",
      url: "https://example.com/nft-recovery",
      imageUrl: "/placeholder.svg?height=300&width=500&text=NFT+Market+Recovery",
      source: "The Block",
      publishedAt: new Date().toISOString(),
      author: "Emily Chen",
      category: "NFTs",
      tags: ["NFT", "Trading Volume", "Digital Art"],
    },
  ]
}
