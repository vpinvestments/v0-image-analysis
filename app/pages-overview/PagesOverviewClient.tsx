"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FluidContainer } from "@/components/fluid-container"
import {
  Search,
  ExternalLink,
  Clock,
  Users,
  TrendingUp,
  Calculator,
  Shield,
  Calendar,
  CreditCard,
  BarChart3,
  Newspaper,
  Settings,
  Building,
  Gem,
  ArrowUpDown,
  Globe,
  PieChart,
} from "lucide-react"

interface PageInfo {
  path: string
  title: string
  description: string
  category: string
  icon: React.ReactNode
  status: "active" | "beta" | "coming-soon"
  requiresAuth: boolean
  features: string[]
}

export function PagesOverviewClient() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const pages: PageInfo[] = [
    // Main Pages
    {
      path: "/",
      title: "Homepage",
      description: "VP Investments main landing page with hero section and key features",
      category: "main",
      icon: <Globe className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Hero Section", "Feature Cards", "Navigation", "Footer"],
    },
    {
      path: "/login",
      title: "Login",
      description: "User authentication and login portal",
      category: "auth",
      icon: <Users className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Email/Password Login", "Session Management", "Redirect Handling"],
    },
    {
      path: "/register",
      title: "Register",
      description: "New user registration with KYC integration",
      category: "auth",
      icon: <Users className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Account Creation", "Email Verification", "KYC Process"],
    },

    // Dashboard & User Pages
    {
      path: "/dashboard",
      title: "User Dashboard",
      description: "Personal dashboard with portfolio, wallets, and account management",
      category: "dashboard",
      icon: <BarChart3 className="h-5 w-5" />,
      status: "active",
      requiresAuth: true,
      features: ["Portfolio Overview", "Wallet Management", "VP Vault Subscriptions", "KYC Status"],
    },
    {
      path: "/dashboard/portfolio",
      title: "Portfolio Management",
      description: "Detailed portfolio tracking with assets, transactions, and performance charts",
      category: "dashboard",
      icon: <PieChart className="h-5 w-5" />,
      status: "active",
      requiresAuth: true,
      features: ["Asset Tracking", "Transaction History", "Performance Charts", "Add Transactions"],
    },
    {
      path: "/dashboard/trading-apis",
      title: "Trading APIs",
      description: "Multi-exchange trading with Binance, KuCoin, and OKX integration",
      category: "trading",
      icon: <TrendingUp className="h-5 w-5" />,
      status: "active",
      requiresAuth: true,
      features: ["API Connections", "Multi-Exchange Trading", "Futures Trading", "Position Management"],
    },
    {
      path: "/dashboard/vp-vault-subscription",
      title: "VP Vault Subscription",
      description: "Premium trading signals and investment strategies subscription",
      category: "subscription",
      icon: <Gem className="h-5 w-5" />,
      status: "active",
      requiresAuth: true,
      features: ["Subscription Plans", "Payment Processing", "Premium Content Access"],
    },
    {
      path: "/dashboard/technical-analysis",
      title: "Technical Analysis",
      description: "Advanced technical analysis tools with TradingView integration",
      category: "dashboard",
      icon: <BarChart3 className="h-5 w-5" />,
      status: "active",
      requiresAuth: true,
      features: ["TradingView Charts", "Technical Indicators", "Market Analysis", "Price Alerts"],
    },
    {
      path: "/dashboard/trading-signals",
      title: "Trading Signals",
      description: "AI-powered trading signals and market recommendations",
      category: "dashboard",
      icon: <TrendingUp className="h-5 w-5" />,
      status: "active",
      requiresAuth: true,
      features: ["AI Signals", "Market Recommendations", "Signal History", "Performance Tracking"],
    },
    {
      path: "/dashboard/profile",
      title: "User Profile",
      description: "Personal profile management with avatar upload and settings",
      category: "dashboard",
      icon: <Users className="h-5 w-5" />,
      status: "active",
      requiresAuth: true,
      features: ["Profile Editing", "Avatar Upload", "Account Settings", "Privacy Controls"],
    },
    {
      path: "/dashboard/ai-market-analysis",
      title: "AI Market Analysis",
      description: "AI-powered market analysis and automated report generation",
      category: "dashboard",
      icon: <BarChart3 className="h-5 w-5" />,
      status: "active",
      requiresAuth: true,
      features: ["AI Analysis", "Market Reports", "Automated Insights", "Custom Reports"],
    },
    {
      path: "/dashboard/crypto-tax",
      title: "Crypto Tax Tools",
      description: "Comprehensive cryptocurrency tax calculation and reporting tools",
      category: "dashboard",
      icon: <Calculator className="h-5 w-5" />,
      status: "active",
      requiresAuth: true,
      features: ["Tax Calculations", "Exchange Integration", "Report Generation", "Transaction Import"],
    },
    {
      path: "/dashboard/support",
      title: "Dashboard Support",
      description: "User support center with ticket management and help resources",
      category: "dashboard",
      icon: <Users className="h-5 w-5" />,
      status: "active",
      requiresAuth: true,
      features: ["Support Tickets", "Help Resources", "Live Chat", "FAQ"],
    },

    // Tools & Calculators
    {
      path: "/portfolio-calculator",
      title: "Portfolio Calculator",
      description: "Advanced portfolio analysis and optimization tool",
      category: "tools",
      icon: <Calculator className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Asset Allocation", "Risk Analysis", "Performance Projections", "Rebalancing"],
    },
    {
      path: "/risk-assessment",
      title: "Risk Assessment",
      description: "Comprehensive investment risk evaluation questionnaire",
      category: "tools",
      icon: <Shield className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Risk Profiling", "Questionnaire", "Personalized Recommendations"],
    },
    {
      path: "/dca-planner",
      title: "DCA Planner",
      description: "Dollar-cost averaging strategy planner and calculator",
      category: "tools",
      icon: <Calendar className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["DCA Strategy", "Investment Scheduling", "Historical Analysis"],
    },
    {
      path: "/retirement-planning",
      title: "Retirement Planning",
      description: "Long-term retirement investment planning and projections",
      category: "tools",
      icon: <Clock className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Retirement Goals", "Savings Calculator", "Timeline Planning"],
    },
    {
      path: "/crypto-converter",
      title: "Crypto Converter",
      description: "Real-time cryptocurrency conversion tool with live rates",
      category: "tools",
      icon: <ArrowUpDown className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Live Rates", "Multi-Currency", "Historical Data", "Conversion History"],
    },

    // Market Data & Analysis
    {
      path: "/market-overview",
      title: "Market Overview",
      description: "Comprehensive cryptocurrency market data and trends",
      category: "market",
      icon: <BarChart3 className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Market Cap Rankings", "Price Charts", "Volume Analysis", "Market Trends"],
    },
    {
      path: "/market-analysis",
      title: "Market Analysis",
      description: "Professional market analysis with TradingView integration",
      category: "market",
      icon: <TrendingUp className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["TradingView Charts", "Technical Analysis", "Market Insights", "CoinGecko Fallback"],
    },
    {
      path: "/on-chain-analytics",
      title: "On-Chain Analytics",
      description: "Blockchain analytics and on-chain data visualization",
      category: "market",
      icon: <BarChart3 className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["On-Chain Metrics", "Network Analysis", "Transaction Data", "Whale Tracking"],
    },
    {
      path: "/derivatives-futures",
      title: "Derivatives & Futures",
      description: "Cryptocurrency derivatives and futures market data",
      category: "market",
      icon: <TrendingUp className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Futures Data", "Options Analytics", "Derivatives Tracking", "Market Sentiment"],
    },

    // Investment Products
    {
      path: "/crypto-etfs",
      title: "Crypto ETFs",
      description: "Cryptocurrency ETF listings and detailed information",
      category: "products",
      icon: <Building className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["ETF Listings", "Performance Data", "Detailed Modals", "Investment Info"],
    },
    {
      path: "/crypto-cards",
      title: "Crypto Cards",
      description: "Cryptocurrency debit and credit card options",
      category: "products",
      icon: <CreditCard className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Card Comparison", "Features Overview", "Application Links"],
    },
    {
      path: "/exchanges",
      title: "Exchanges",
      description: "Cryptocurrency exchange comparison and reviews",
      category: "products",
      icon: <Building className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Exchange Listings", "Fee Comparison", "Security Ratings", "User Reviews"],
    },

    // VP Products
    {
      path: "/vp-vault",
      title: "VP Vault",
      description: "Premium investment vault with exclusive strategies",
      category: "vp-products",
      icon: <Gem className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Premium Strategies", "Exclusive Content", "Performance Tracking"],
    },
    {
      path: "/vp-crypto-control",
      title: "VP Crypto Control",
      description: "Advanced cryptocurrency portfolio management platform",
      category: "vp-products",
      icon: <Settings className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Portfolio Management", "Advanced Analytics", "Risk Controls"],
    },
    {
      path: "/todays-gem",
      title: "Today's Gem",
      description: "Daily cryptocurrency recommendations and hidden gems",
      category: "vp-products",
      icon: <Gem className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Daily Picks", "Market Analysis", "Investment Opportunities"],
    },

    // News & Information
    {
      path: "/crypto-news",
      title: "Crypto News",
      description: "Latest cryptocurrency news and market updates",
      category: "news",
      icon: <Newspaper className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Latest News", "Market Updates", "Analysis Articles", "RSS Integration"],
    },
    {
      path: "/crypto-events",
      title: "Crypto Events",
      description: "Upcoming cryptocurrency events and important dates",
      category: "news",
      icon: <Calendar className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Event Calendar", "Important Dates", "Conference Listings"],
    },

    // Mining & Advanced
    {
      path: "/crypto-mining",
      title: "Crypto Mining",
      description: "Cryptocurrency mining information, calculators, and profitability analysis",
      category: "advanced",
      icon: <Settings className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Mining Calculators", "Profitability Analysis", "Hardware Recommendations", "Pool Information"],
    },

    // Education
    {
      path: "/education",
      title: "Education Hub",
      description: "Comprehensive cryptocurrency and investment education center",
      category: "education",
      icon: <Users className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Learning Modules", "Course Categories", "Progress Tracking", "Certifications"],
    },
    {
      path: "/education/trading",
      title: "Trading Education",
      description: "Learn cryptocurrency trading strategies and techniques",
      category: "education",
      icon: <TrendingUp className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Trading Strategies", "Technical Analysis", "Risk Management", "Practice Exercises"],
    },
    {
      path: "/education/mining",
      title: "Mining Education",
      description: "Complete guide to cryptocurrency mining",
      category: "education",
      icon: <Settings className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Mining Basics", "Hardware Setup", "Pool Mining", "Profitability"],
    },
    {
      path: "/education/investing",
      title: "Investment Education",
      description: "Learn long-term cryptocurrency investment strategies",
      category: "education",
      icon: <PieChart className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Investment Strategies", "Portfolio Theory", "Risk Assessment", "Market Analysis"],
    },
    {
      path: "/education/blockchain",
      title: "Blockchain Education",
      description: "Understanding blockchain technology and its applications",
      category: "education",
      icon: <Globe className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Blockchain Basics", "Consensus Mechanisms", "Smart Contracts", "DeFi Protocols"],
    },

    // Regulatory & Compliance
    {
      path: "/regulatory-tracker",
      title: "Regulatory Tracker",
      description: "Track cryptocurrency regulations and compliance updates worldwide",
      category: "regulatory",
      icon: <Shield className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Global Regulations", "Compliance Updates", "Legal News", "Country Profiles"],
    },
    {
      path: "/regulatory-tracker/united-states",
      title: "US Regulatory Tracker",
      description: "Detailed cryptocurrency regulation tracking for the United States",
      category: "regulatory",
      icon: <Shield className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Federal Regulations", "State Laws", "SEC Updates", "CFTC Guidelines"],
    },

    // Community
    {
      path: "/community",
      title: "Community Hub",
      description: "VP Investments community center with forums, events, and social features",
      category: "community",
      icon: <Users className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Community Overview", "Member Directory", "Activity Feed", "Community Guidelines"],
    },
    {
      path: "/community/forums",
      title: "Community Forums",
      description: "Discussion forums for cryptocurrency and investment topics",
      category: "community",
      icon: <Users className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Discussion Threads", "Topic Categories", "User Moderation", "Search Function"],
    },
    {
      path: "/community/social-trading",
      title: "Social Trading",
      description: "Follow and copy successful traders in the community",
      category: "community",
      icon: <TrendingUp className="h-5 w-5" />,
      status: "active",
      requiresAuth: true,
      features: ["Trader Profiles", "Copy Trading", "Performance Tracking", "Social Feed"],
    },
    {
      path: "/community/competitions",
      title: "Trading Competitions",
      description: "Participate in trading competitions and challenges",
      category: "community",
      icon: <TrendingUp className="h-5 w-5" />,
      status: "active",
      requiresAuth: true,
      features: ["Active Competitions", "Leaderboards", "Prizes", "Competition History"],
    },
    {
      path: "/community/events",
      title: "Community Events",
      description: "Virtual and in-person community events and meetups",
      category: "community",
      icon: <Calendar className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Event Calendar", "RSVP System", "Event History", "Networking"],
    },
    {
      path: "/community/leaderboards",
      title: "Leaderboards",
      description: "Community rankings and achievement leaderboards",
      category: "community",
      icon: <TrendingUp className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Trading Performance", "Community Points", "Achievement Badges", "Monthly Rankings"],
    },
    {
      path: "/community/referrals",
      title: "Referral Program",
      description: "Earn rewards by referring friends to VP Investments",
      category: "community",
      icon: <Users className="h-5 w-5" />,
      status: "active",
      requiresAuth: true,
      features: ["Referral Links", "Reward Tracking", "Commission Structure", "Payout History"],
    },
    {
      path: "/community/challenges",
      title: "Investment Challenges",
      description: "Participate in investment and trading challenges",
      category: "community",
      icon: <TrendingUp className="h-5 w-5" />,
      status: "active",
      requiresAuth: true,
      features: ["Challenge Categories", "Progress Tracking", "Rewards System", "Challenge History"],
    },

    // Services
    {
      path: "/planning-advice",
      title: "Planning & Advice",
      description: "Professional financial planning and investment advice",
      category: "services",
      icon: <Users className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Financial Planning", "Investment Advice", "Consultation Booking"],
    },
    {
      path: "/customer-service",
      title: "Customer Service",
      description: "Support center with help resources and contact options",
      category: "services",
      icon: <Users className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Help Center", "Contact Forms", "Support Tickets", "FAQ"],
    },
    {
      path: "/support",
      title: "Support Center",
      description: "Comprehensive support center with ticket system and knowledge base",
      category: "services",
      icon: <Users className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Support Tickets", "Knowledge Base", "Live Chat", "Video Tutorials"],
    },

    // Mobile
    {
      path: "/mobile",
      title: "Mobile App",
      description: "Mobile-optimized version of VP Investments platform",
      category: "mobile",
      icon: <Globe className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Mobile Navigation", "Touch Optimized", "Responsive Design", "App-like Experience"],
    },
    {
      path: "/mobile/dashboard",
      title: "Mobile Dashboard",
      description: "Mobile-optimized user dashboard",
      category: "mobile",
      icon: <BarChart3 className="h-5 w-5" />,
      status: "active",
      requiresAuth: true,
      features: ["Mobile Portfolio", "Touch Navigation", "Quick Actions", "Swipe Gestures"],
    },
    {
      path: "/mobile/portfolio",
      title: "Mobile Portfolio",
      description: "Mobile-optimized portfolio management",
      category: "mobile",
      icon: <PieChart className="h-5 w-5" />,
      status: "active",
      requiresAuth: true,
      features: ["Mobile Charts", "Touch Interactions", "Quick Trades", "Portfolio Alerts"],
    },

    // Admin & System
    {
      path: "/admin",
      title: "Admin Dashboard",
      description: "Administrative panel for content and user management",
      category: "admin",
      icon: <Settings className="h-5 w-5" />,
      status: "active",
      requiresAuth: true,
      features: ["User Management", "Content Management", "Analytics", "System Settings"],
    },
    {
      path: "/pages-overview",
      title: "Pages Overview",
      description: "Complete overview of all pages and features in the VP Investments platform",
      category: "system",
      icon: <Globe className="h-5 w-5" />,
      status: "active",
      requiresAuth: false,
      features: ["Page Directory", "Feature Listings", "Search & Filter", "Navigation Helper"],
    },
  ]

  const categories = [
    { value: "all", label: "All Pages" },
    { value: "main", label: "Main" },
    { value: "auth", label: "Authentication" },
    { value: "dashboard", label: "Dashboard" },
    { value: "trading", label: "Trading" },
    { value: "tools", label: "Tools" },
    { value: "market", label: "Market Data" },
    { value: "products", label: "Products" },
    { value: "vp-products", label: "VP Products" },
    { value: "news", label: "News" },
    { value: "services", label: "Services" },
    { value: "subscription", label: "Subscriptions" },
    { value: "advanced", label: "Advanced" },
    { value: "education", label: "Education" },
    { value: "regulatory", label: "Regulatory" },
    { value: "community", label: "Community" },
    { value: "mobile", label: "Mobile" },
    { value: "admin", label: "Admin" },
    { value: "system", label: "System" },
  ]

  const filteredPages = pages.filter((page) => {
    const matchesSearch =
      page.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      page.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      page.features.some((feature) => feature.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesCategory = selectedCategory === "all" || page.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "beta":
        return "bg-yellow-100 text-yellow-800"
      case "coming-soon":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <FluidContainer>
      <div className="py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">All Pages Overview</h1>
          <p className="text-gray-600">Complete overview of all pages and features in the VP Investments platform</p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search pages, features, or descriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.value}
                variant={selectedCategory === category.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.value)}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-blue-600">{pages.length}</div>
              <p className="text-sm text-gray-600">Total Pages</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-green-600">
                {pages.filter((p) => p.status === "active").length}
              </div>
              <p className="text-sm text-gray-600">Active Pages</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-orange-600">{pages.filter((p) => p.requiresAuth).length}</div>
              <p className="text-sm text-gray-600">Protected Pages</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-purple-600">{categories.length - 1}</div>
              <p className="text-sm text-gray-600">Categories</p>
            </CardContent>
          </Card>
        </div>

        {/* Pages Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPages.map((page) => (
            <Card key={page.path} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    {page.icon}
                    <CardTitle className="text-lg">{page.title}</CardTitle>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={getStatusColor(page.status)}>{page.status.replace("-", " ")}</Badge>
                    {page.requiresAuth && (
                      <Badge variant="outline" className="text-xs">
                        Auth Required
                      </Badge>
                    )}
                  </div>
                </div>
                <CardDescription className="text-sm">{page.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-sm mb-2">Key Features:</h4>
                  <div className="flex flex-wrap gap-1">
                    {page.features.map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <code className="text-xs bg-gray-100 px-2 py-1 rounded">{page.path}</code>
                  <Link href={page.path}>
                    <Button size="sm" variant="outline">
                      <ExternalLink className="h-3 w-3 mr-1" />
                      Visit
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPages.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Search className="h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No pages found</h3>
              <p className="text-gray-500 text-center">Try adjusting your search terms or category filter</p>
            </CardContent>
          </Card>
        )}
      </div>
    </FluidContainer>
  )
}
