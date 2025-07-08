export const testUser = {
  // Personal Information
  id: "user_12345",
  firstName: "Alexandra",
  lastName: "Chen",
  email: "alexandra.chen@example.com",
  phone: "+1 (555) 123-4567",
  company: "Quantum Capital LLC",
  avatar: "/placeholder.svg?height=80&width=80",

  // Account Details
  plan: "Professional",
  planType: "monthly",
  joinDate: "March 2024",
  lastLogin: "2024-12-07T10:30:00Z",
  timezone: "America/New_York",
  isVerified: true,

  // Portfolio & Performance
  portfolioValue: "$247,850.32",
  totalReturn: "+34.7%",
  totalReturnValue: "+$63,420.18",
  monthlyReturn: "+8.2%",
  yearlyReturn: "+34.7%",
  activeStrategies: 12,
  winRate: "89.3%",
  sharpeRatio: "2.14",
  maxDrawdown: "-4.2%",

  // Trading Statistics
  totalTrades: 1247,
  winningTrades: 1113,
  losingTrades: 134,
  avgWinAmount: "$1,240.50",
  avgLossAmount: "$-380.25",
  bestTrade: "+$8,450.00",
  worstTrade: "-$1,200.00",

  // Asset Allocation
  assetAllocation: {
    stocks: { percentage: 45, value: "$111,532.64" },
    crypto: { percentage: 25, value: "$61,962.58" },
    bonds: { percentage: 15, value: "$37,177.55" },
    commodities: { percentage: 10, value: "$24,785.03" },
    cash: { percentage: 5, value: "$12,392.52" },
  },

  // Top Holdings
  topHoldings: [
    { symbol: "AAPL", name: "Apple Inc.", value: "$18,450.32", percentage: "7.4%", change: "+2.3%" },
    { symbol: "MSFT", name: "Microsoft Corp.", value: "$15,230.18", percentage: "6.1%", change: "+1.8%" },
    { symbol: "BTC", name: "Bitcoin", value: "$24,785.03", percentage: "10.0%", change: "+5.2%" },
    { symbol: "ETH", name: "Ethereum", value: "$18,588.77", percentage: "7.5%", change: "+3.7%" },
    { symbol: "GOOGL", name: "Alphabet Inc.", value: "$12,392.52", percentage: "5.0%", change: "+1.2%" },
  ],

  // Tool Usage Data
  toolUsage: {
    aiStrategyBuilder: {
      status: "Active",
      usage: "15 strategies",
      lastUsed: "2024-12-07T09:15:00Z",
      totalStrategies: 15,
      activeStrategies: 8,
      backtestRuns: 247,
    },
    advancedCharting: {
      status: "Active",
      usage: "67 charts",
      lastUsed: "2024-12-07T10:20:00Z",
      chartsCreated: 67,
      indicatorsUsed: 23,
      timeSpentHours: 145,
    },
    portfolioOptimizer: {
      status: "Active",
      usage: "5 portfolios",
      lastUsed: "2024-12-06T16:45:00Z",
      optimizationRuns: 34,
      portfoliosManaged: 5,
      rebalanceEvents: 12,
    },
    marketScanner: {
      status: "Active",
      usage: "89 alerts",
      lastUsed: "2024-12-07T10:30:00Z",
      totalAlerts: 89,
      activeAlerts: 23,
      triggeredAlerts: 156,
    },
    trendAnalyzer: {
      status: "Active",
      usage: "34 trends",
      lastUsed: "2024-12-07T08:30:00Z",
      trendsIdentified: 34,
      accuracyRate: "91.2%",
      signalsGenerated: 278,
    },
    riskManager: {
      status: "Active",
      usage: "12 reports",
      lastUsed: "2024-12-06T17:00:00Z",
      riskReports: 12,
      riskScore: "Medium",
      varCalculations: 45,
    },
    aiPortfolioManagement: {
      status: "Premium",
      usage: "$125K managed",
      lastUsed: "2024-12-07T10:30:00Z",
      assetsUnderManagement: "$125,430.18",
      autoRebalances: 8,
      performanceBoost: "+12.3%",
    },
    signalServices: {
      status: "Active",
      usage: "234 signals",
      lastUsed: "2024-12-07T10:25:00Z",
      signalsReceived: 234,
      signalsActedOn: 189,
      signalAccuracy: "87.6%",
    },
    cryptoTaxCalculator: {
      status: "Active",
      usage: "2024 ready",
      lastUsed: "2024-12-05T14:20:00Z",
      transactionsProcessed: 1247,
      taxYear: "2024",
      estimatedTaxLiability: "$8,450.32",
    },
    portfolioTracker: {
      status: "Active",
      usage: "18 assets",
      lastUsed: "2024-12-07T10:30:00Z",
      assetsTracked: 18,
      portfolios: 3,
      updateFrequency: "Real-time",
    },
  },

  // Recent Activity
  recentActivity: [
    {
      type: "trade",
      action: "Buy",
      asset: "AAPL",
      amount: "$2,500.00",
      timestamp: "2024-12-07T09:45:00Z",
      status: "completed",
    },
    {
      type: "signal",
      action: "Signal Triggered",
      asset: "BTC",
      description: "Strong Buy Signal",
      timestamp: "2024-12-07T09:30:00Z",
      status: "active",
    },
    {
      type: "rebalance",
      action: "Portfolio Rebalanced",
      description: "AI Portfolio Management",
      timestamp: "2024-12-07T08:00:00Z",
      status: "completed",
    },
    {
      type: "alert",
      action: "Risk Alert",
      description: "Portfolio risk increased to Medium-High",
      timestamp: "2024-12-06T16:30:00Z",
      status: "acknowledged",
    },
  ],

  // Notifications
  notifications: [
    {
      id: "notif_1",
      type: "signal",
      title: "New Trading Signal",
      message: "Strong buy signal detected for TSLA",
      timestamp: "2024-12-07T10:15:00Z",
      read: false,
      priority: "high",
    },
    {
      id: "notif_2",
      type: "portfolio",
      title: "Portfolio Milestone",
      message: "Your portfolio has reached $250K!",
      timestamp: "2024-12-07T09:00:00Z",
      read: false,
      priority: "medium",
    },
    {
      id: "notif_3",
      type: "system",
      title: "New Feature Available",
      message: "Multisignature Vaults now in beta",
      timestamp: "2024-12-06T18:00:00Z",
      read: true,
      priority: "low",
    },
  ],

  // Preferences
  preferences: {
    theme: "dark",
    currency: "USD",
    language: "en",
    notifications: {
      email: true,
      push: true,
      sms: false,
      trading: true,
      portfolio: true,
      news: false,
    },
    trading: {
      riskTolerance: "moderate",
      autoRebalance: true,
      stopLossDefault: "5%",
      takeProfitDefault: "15%",
    },
  },

  // Subscription Details
  subscription: {
    plan: "Professional",
    status: "active",
    billingCycle: "monthly",
    nextBillingDate: "2024-12-15",
    amount: "$99.00",
    features: [
      "Real-time market data",
      "Advanced AI strategies",
      "Unlimited backtesting",
      "Priority support",
      "API access",
    ],
  },

  // API Usage
  apiUsage: {
    monthlyLimit: 10000,
    currentUsage: 3247,
    remainingCalls: 6753,
    resetDate: "2024-12-31",
  },
}

export type TestUser = typeof testUser
