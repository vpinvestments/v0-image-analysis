import { type NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 })
    }

    // For now, return basic stats - these would be calculated from various sources
    const stats = {
      totalPortfolioValue: 0, // This will be calculated from portfolio API
      totalChange24h: 0,
      changePercentage: 0,
      activeWallets: 0, // From wallet API
      tradingPnL: 0, // From trading API
      referralEarnings: 0, // From referral API
      referralCount: 0, // From referral API
    }

    // Try to get portfolio value from transactions
    try {
      const portfolioQuery = `
        SELECT 
          SUM(
            CASE 
              WHEN type = 'buy' THEN quantity 
              WHEN type = 'sell' THEN -quantity 
              ELSE 0 
            END
          ) as total_quantity,
          symbol,
          AVG(
            CASE 
              WHEN type = 'buy' THEN price 
              ELSE NULL 
            END
          ) as avg_buy_price
        FROM portfolio_transactions 
        WHERE user_id = $1 
        GROUP BY symbol
        HAVING SUM(
          CASE 
            WHEN type = 'buy' THEN quantity 
            WHEN type = 'sell' THEN -quantity 
            ELSE 0 
          END
        ) > 0
      `

      const portfolioResults = await sql(portfolioQuery, [userId])

      // Calculate total cost basis
      let totalCost = 0
      for (const asset of portfolioResults) {
        totalCost += (asset.total_quantity || 0) * (asset.avg_buy_price || 0)
      }

      stats.totalPortfolioValue = totalCost
    } catch (error) {
      console.warn("Could not calculate portfolio value:", error)
    }

    // Try to get wallet count
    try {
      const walletQuery = `SELECT COUNT(*) as wallet_count FROM wallets WHERE user_id = $1`
      const walletResults = await sql(walletQuery, [userId])
      stats.activeWallets = walletResults[0]?.wallet_count || 0
    } catch (error) {
      console.warn("Could not get wallet count:", error)
    }

    // Try to get referral stats
    try {
      const referralQuery = `
        SELECT 
          COUNT(*) as referral_count,
          COALESCE(SUM(earnings), 0) as total_earnings
        FROM referrals 
        WHERE referrer_id = $1
      `
      const referralResults = await sql(referralQuery, [userId])
      if (referralResults.length > 0) {
        stats.referralCount = referralResults[0].referral_count || 0
        stats.referralEarnings = Number.parseFloat(referralResults[0].total_earnings) || 0
      }
    } catch (error) {
      console.warn("Could not get referral stats:", error)
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error("Dashboard stats error:", error)
    return NextResponse.json({ error: "Failed to fetch dashboard stats" }, { status: 500 })
  }
}
