import { type NextRequest, NextResponse } from "next/server"

interface Message {
  id: string
  type: "user" | "assistant"
  content: string
  timestamp: Date
}

interface ChatRequest {
  message: string
  conversationHistory: Message[]
}

// Enhanced crypto-focused fallback responses
const cryptoResponses: Record<string, string> = {
  bitcoin_trading: `Bitcoin trading requires understanding key concepts:

**Technical Analysis:**
- Support/Resistance levels: Watch $30K-$35K support, $45K-$50K resistance
- RSI: Below 30 = oversold (buy signal), above 70 = overbought (sell signal)
- Moving averages: 50-day and 200-day MA crossovers indicate trend changes

**Trading Strategies:**
- Dollar-Cost Averaging (DCA): Buy fixed amounts regularly regardless of price
- Swing Trading: Hold positions for days/weeks based on technical patterns
- Scalping: Quick trades for small profits (requires experience)

**Risk Management:**
- Never invest more than 5-10% of portfolio in crypto
- Set stop-losses at 10-15% below entry price
- Take profits gradually (25%, 50%, 75% at different levels)

Remember: Bitcoin is highly volatile. Past performance doesn't guarantee future results.`,

  crypto_mining: `Crypto mining in 2024 requires careful consideration:

**Bitcoin Mining:**
- Hardware: ASIC miners (Antminer S19 Pro, Whatsminer M30S+)
- Profitability: ~$0.05-$0.10 per kWh electricity cost needed
- Pool mining recommended for consistent payouts
- Current difficulty: Very high, requires significant investment

**Alternative Mining Options:**
- Ethereum Classic (ETC): GPU mineable
- Ravencoin (RVN): ASIC-resistant, GPU friendly
- Monero (XMR): CPU mineable, privacy-focused

**Mining Considerations:**
- Electricity costs (biggest factor in profitability)
- Hardware depreciation and maintenance
- Pool fees (typically 1-3%)
- Tax implications of mining rewards

**Cloud Mining:** Generally not recommended due to high fees and potential scams.

Calculate profitability using tools like WhatToMine before investing in hardware.`,

  altcoins: `Top altcoins to consider in 2024:

**Large Cap Altcoins (Safer):**
- Ethereum (ETH): Smart contracts, DeFi ecosystem, ETH 2.0 staking
- Binance Coin (BNB): Exchange token, BSC ecosystem
- Cardano (ADA): Proof-of-stake, academic approach
- Solana (SOL): High-speed blockchain, growing DeFi

**Mid Cap Opportunities:**
- Polygon (MATIC): Ethereum scaling solution
- Chainlink (LINK): Oracle network, real-world data
- Avalanche (AVAX): Fast, low-cost smart contracts
- Polkadot (DOT): Interoperability between blockchains

**Research Factors:**
- Team and development activity
- Use case and adoption
- Tokenomics and supply schedule
- Community and partnerships

**Risk Warning:** Altcoins are more volatile than Bitcoin. Many projects fail. Only invest what you can afford to lose and diversify across multiple projects.`,

  defi: `DeFi (Decentralized Finance) opportunities and risks:

**Popular DeFi Protocols:**
- Uniswap: Decentralized exchange (DEX)
- Aave: Lending and borrowing platform
- Compound: Interest-earning protocol
- MakerDAO: Decentralized stablecoin (DAI)

**Yield Farming Strategies:**
- Liquidity provision: Earn fees by providing liquidity to DEX pools
- Lending: Earn interest by lending crypto assets
- Staking: Lock tokens to secure networks and earn rewards

**Risks to Consider:**
- Smart contract bugs and exploits
- Impermanent loss in liquidity pools
- High gas fees on Ethereum
- Regulatory uncertainty
- Rug pulls and exit scams

**Safety Tips:**
- Only use audited protocols
- Start with small amounts
- Understand impermanent loss
- Keep some funds in cold storage
- Don't chase unsustainable high yields (often ponzi schemes)`,

  technical_analysis: `Crypto technical analysis fundamentals:

**Key Indicators:**
- RSI (Relative Strength Index): Momentum oscillator (0-100)
- MACD: Moving Average Convergence Divergence
- Bollinger Bands: Volatility and support/resistance
- Volume: Confirms price movements

**Chart Patterns:**
- Head and Shoulders: Reversal pattern
- Double Top/Bottom: Reversal signals
- Triangles: Continuation patterns
- Cup and Handle: Bullish continuation

**Support and Resistance:**
- Previous highs often become resistance
- Previous lows often become support
- Round numbers (psychological levels)
- Moving averages act as dynamic support/resistance

**Timeframes:**
- 1H-4H: Day trading
- Daily: Swing trading
- Weekly: Position trading

**Remember:** TA is not foolproof. Combine with fundamental analysis and risk management.`,

  portfolio: `Crypto portfolio allocation strategies:

**Conservative Allocation (Low Risk):**
- 70% Bitcoin
- 20% Ethereum
- 10% Stablecoins (USDC, USDT)

**Moderate Allocation (Medium Risk):**
- 50% Bitcoin
- 30% Ethereum
- 15% Large-cap altcoins (BNB, ADA, SOL)
- 5% Stablecoins

**Aggressive Allocation (High Risk):**
- 40% Bitcoin
- 25% Ethereum
- 25% Mid-cap altcoins
- 10% Small-cap/new projects

**Rebalancing:**
- Monthly or quarterly rebalancing
- Take profits from outperformers
- Add to underperformers
- Maintain target allocations

**Security Best Practices:**
- Hardware wallets for long-term holdings
- Never share private keys
- Use 2FA on all exchanges
- Regular security audits of your setup`,

  default: `I'm your specialized Crypto & Investment AI Assistant! I can help you with:

**Cryptocurrency:**
- Trading strategies and technical analysis
- Mining operations and profitability
- DeFi protocols and yield farming
- Portfolio allocation and risk management
- Market analysis and price predictions

**Investment Topics:**
- Traditional portfolio diversification
- Risk assessment and management
- Market trends and economic analysis
- Asset allocation strategies

**What would you like to explore?** Ask me about specific cryptocurrencies, trading techniques, mining setups, or investment strategies. I'm here to provide detailed, actionable insights!

Remember: All investments carry risk. This is educational information, not financial advice. Always do your own research and consider consulting with qualified financial professionals.`,
}

function getCryptoResponse(message: string): string {
  const lowerMessage = message.toLowerCase()

  // Bitcoin and trading
  if (
    lowerMessage.includes("bitcoin") &&
    (lowerMessage.includes("trading") ||
      lowerMessage.includes("trade") ||
      lowerMessage.includes("buy") ||
      lowerMessage.includes("sell"))
  ) {
    return cryptoResponses.bitcoin_trading
  }

  // Mining related
  if (
    lowerMessage.includes("mining") ||
    lowerMessage.includes("mine") ||
    lowerMessage.includes("miner") ||
    lowerMessage.includes("hash")
  ) {
    return cryptoResponses.crypto_mining
  }

  // Altcoins
  if (
    lowerMessage.includes("altcoin") ||
    lowerMessage.includes("ethereum") ||
    lowerMessage.includes("solana") ||
    lowerMessage.includes("cardano") ||
    lowerMessage.includes("which crypto")
  ) {
    return cryptoResponses.altcoins
  }

  // DeFi
  if (
    lowerMessage.includes("defi") ||
    lowerMessage.includes("yield") ||
    lowerMessage.includes("staking") ||
    lowerMessage.includes("liquidity")
  ) {
    return cryptoResponses.defi
  }

  // Technical analysis
  if (
    lowerMessage.includes("technical") ||
    lowerMessage.includes("chart") ||
    lowerMessage.includes("rsi") ||
    lowerMessage.includes("analysis") ||
    lowerMessage.includes("indicator")
  ) {
    return cryptoResponses.technical_analysis
  }

  // Portfolio
  if (lowerMessage.includes("portfolio") || lowerMessage.includes("allocation") || lowerMessage.includes("diversif")) {
    return cryptoResponses.portfolio
  }

  return cryptoResponses.default
}

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory }: ChatRequest = await request.json()

    // Try to use Groq API if available
    const groqApiKey = process.env.GROQ_API_KEY

    if (groqApiKey) {
      try {
        const systemPrompt = `You are an expert Cryptocurrency and Investment AI Assistant for VP Investments. You specialize in:

CRYPTOCURRENCY EXPERTISE:
- Bitcoin and altcoin trading strategies
- Technical analysis and chart reading
- Crypto mining operations and profitability
- DeFi protocols, yield farming, and staking
- Blockchain technology and tokenomics
- Market analysis and price predictions
- Security best practices and wallet management

TRADING KNOWLEDGE:
- Technical indicators (RSI, MACD, Bollinger Bands, etc.)
- Chart patterns and trend analysis
- Risk management and position sizing
- Trading psychology and market sentiment
- Futures, options, and derivatives
- Market making and arbitrage strategies

MINING EXPERTISE:
- ASIC vs GPU mining comparison
- Mining pool selection and optimization
- Profitability calculations and ROI analysis
- Hardware recommendations and setup
- Electricity costs and efficiency optimization
- Alternative consensus mechanisms (PoS, DPoS, etc.)

INVESTMENT GUIDANCE:
- Portfolio allocation and diversification
- Risk assessment and management
- Traditional vs crypto asset allocation
- Long-term vs short-term strategies
- Tax implications and optimization
- Regulatory considerations

COMMUNICATION STYLE:
- Provide detailed, actionable advice
- Include specific examples and numbers when relevant
- Always mention risks and disclaimers
- Use clear explanations for complex concepts
- Offer multiple perspectives and strategies
- Stay current with market conditions

IMPORTANT DISCLAIMERS:
- Always emphasize that crypto is highly volatile and risky
- Remind users to only invest what they can afford to lose
- Stress the importance of doing their own research (DYOR)
- Mention that this is educational content, not financial advice
- Encourage consulting with qualified financial professionals for personalized advice

Provide comprehensive, expert-level responses while maintaining a helpful and educational tone.`

        const messages = [
          { role: "system", content: systemPrompt },
          ...conversationHistory.slice(-6).map((msg) => ({
            role: msg.type === "user" ? "user" : "assistant",
            content: msg.content,
          })),
          { role: "user", content: message },
        ]

        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${groqApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "llama3-8b-8192",
            messages,
            max_tokens: 1500,
            temperature: 0.7,
          }),
        })

        if (response.ok) {
          const data = await response.json()
          return NextResponse.json({
            response: data.choices[0].message.content,
            source: "groq",
          })
        }
      } catch (error) {
        console.error("Groq API error:", error)
      }
    }

    // Fallback to enhanced crypto responses
    const fallbackResponse = getCryptoResponse(message)

    return NextResponse.json({
      response: fallbackResponse,
      source: "fallback",
    })
  } catch (error) {
    console.error("Chat API error:", error)

    return NextResponse.json(
      {
        response:
          "I'm experiencing some technical difficulties right now. Please try again in a moment. In the meantime, feel free to ask about crypto trading strategies, mining operations, or investment principles.",
        source: "error_fallback",
      },
      { status: 500 },
    )
  }
}
