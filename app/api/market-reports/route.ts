import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // Simulate fetching CoinGecko reports
    // In a real implementation, you would scrape https://www.coingecko.com/en/publications/reports

    const mockReports = [
      {
        id: "q4-2024-report",
        title: "Q4 2024 Cryptocurrency Market Report",
        publishDate: "2024-01-15",
        summary:
          "Comprehensive analysis of Q4 2024 cryptocurrency market performance, institutional adoption trends, and regulatory developments.",
        keyMetrics: {
          totalMarketCap: "$1.7T",
          bitcoinDominance: "52.3%",
          defiTvl: "$45.2B",
          nftVolume: "$2.1B",
        },
        insights: [
          "Bitcoin ETF approvals drove institutional adoption",
          "Ethereum staking reached new all-time highs",
          "DeFi protocols showed resilience despite market volatility",
          "Regulatory clarity improved in major jurisdictions",
        ],
      },
      {
        id: "institutional-adoption-2024",
        title: "Institutional Cryptocurrency Adoption Report 2024",
        publishDate: "2024-01-10",
        summary:
          "Analysis of institutional cryptocurrency adoption patterns, corporate treasury allocations, and investment trends.",
        keyMetrics: {
          institutionalInflows: "$12.4B",
          corporateHoldings: "$8.7B",
          etfAssets: "$15.2B",
          stakingRewards: "$3.1B",
        },
        insights: [
          "Fortune 500 companies increased crypto allocations by 45%",
          "Pension funds began exploring cryptocurrency investments",
          "Central bank digital currencies gained momentum",
          "Staking services became mainstream institutional products",
        ],
      },
    ]

    return NextResponse.json({
      success: true,
      reports: mockReports,
      lastUpdated: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error fetching market reports:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch market reports" }, { status: 500 })
  }
}
