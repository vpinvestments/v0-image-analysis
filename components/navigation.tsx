"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {
  BarChart3,
  Calculator,
  FileText,
  Gem,
  Home,
  LineChart,
  Menu,
  Newspaper,
  PieChart,
  Settings,
  Shield,
  TrendingUp,
  Users,
  BookOpen,
  Gavel,
  Activity,
  Coins,
  MessageSquare,
  Trophy,
  Calendar,
  Award,
  Gift,
  Target,
  User,
  LogOut,
  Building2,
  Phone,
  HelpCircle,
  Zap,
  Globe,
  Smartphone,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"

const marketDataItems = [
  {
    title: "Market Overview",
    href: "/market-overview",
    description: "Real-time cryptocurrency market data and trends",
    icon: TrendingUp,
  },
  {
    title: "Market Analysis",
    href: "/market-analysis",
    description: "Professional market analysis and insights",
    icon: BarChart3,
  },
  {
    title: "Crypto ETFs",
    href: "/crypto-etfs",
    description: "Exchange-traded funds focused on cryptocurrency",
    icon: PieChart,
  },
  {
    title: "Crypto News",
    href: "/crypto-news",
    description: "Latest cryptocurrency news and updates",
    icon: Newspaper,
  },
  {
    title: "Exchanges",
    href: "/exchanges",
    description: "Compare cryptocurrency exchanges and features",
    icon: Building2,
  },
]

const toolsItems = [
  {
    title: "Portfolio Calculator",
    href: "/portfolio-calculator",
    description: "Calculate and optimize your crypto portfolio",
    icon: Calculator,
  },
  {
    title: "Risk Assessment",
    href: "/risk-assessment",
    description: "Evaluate your investment risk profile",
    icon: Shield,
  },
  {
    title: "DCA Planner",
    href: "/dca-planner",
    description: "Plan your dollar-cost averaging strategy",
    icon: LineChart,
  },
  {
    title: "Retirement Planning",
    href: "/retirement-planning",
    description: "Plan your crypto retirement strategy",
    icon: PieChart,
  },
  {
    title: "Crypto Converter",
    href: "/crypto-converter",
    description: "Convert between cryptocurrencies and fiat",
    icon: Coins,
  },
  {
    title: "Trading Signals",
    href: "/trading-signals",
    description: "Professional trading signals and alerts",
    icon: Zap,
  },
]

const servicesItems = [
  {
    title: "VP Vault",
    href: "/vp-vault",
    description: "Premium investment research and analysis",
    icon: Gem,
  },
  {
    title: "VP Crypto Control",
    href: "/vp-crypto-control",
    description: "Advanced portfolio management tools",
    icon: Settings,
  },
  {
    title: "Today's Gem",
    href: "/todays-gem",
    description: "Daily cryptocurrency recommendations",
    icon: Gem,
  },
  {
    title: "Crypto Events",
    href: "/crypto-events",
    description: "Important cryptocurrency events and dates",
    icon: Calendar,
  },
  {
    title: "Crypto Mining",
    href: "/crypto-mining",
    description: "Mining profitability and hardware analysis",
    icon: Activity,
  },
  {
    title: "On-Chain Analytics",
    href: "/on-chain-analytics",
    description: "Blockchain data and transaction analysis",
    icon: Activity,
  },
  {
    title: "Derivatives & Futures",
    href: "/derivatives-futures",
    description: "Advanced trading instruments and analysis",
    icon: TrendingUp,
  },
]

const communityItems = [
  {
    title: "Forums",
    href: "/community/forums",
    description: "Join discussions with fellow investors",
    icon: MessageSquare,
  },
  {
    title: "Social Trading",
    href: "/community/social-trading",
    description: "Follow and copy successful traders",
    icon: Users,
  },
  {
    title: "Competitions",
    href: "/community/competitions",
    description: "Participate in trading competitions",
    icon: Trophy,
  },
  {
    title: "Events",
    href: "/community/events",
    description: "Attend virtual and in-person events",
    icon: Calendar,
  },
  {
    title: "Leaderboards",
    href: "/community/leaderboards",
    description: "See top performers and rankings",
    icon: Award,
  },
  {
    title: "Referrals",
    href: "/community/referrals",
    description: "Earn rewards by referring friends",
    icon: Gift,
  },
  {
    title: "Challenges",
    href: "/community/challenges",
    description: "Complete challenges and earn rewards",
    icon: Target,
  },
]

const resourcesItems = [
  {
    title: "Education",
    href: "/education",
    description: "Learn about cryptocurrency and investing",
    icon: BookOpen,
  },
  {
    title: "Regulatory Tracker",
    href: "/regulatory-tracker",
    description: "Stay updated on crypto regulations",
    icon: Gavel,
  },
  {
    title: "Customer Service",
    href: "/customer-service",
    description: "Get help and support",
    icon: Phone,
  },
  {
    title: "Planning & Advice",
    href: "/planning-advice",
    description: "Professional financial planning guidance",
    icon: FileText,
  },
  {
    title: "Support Center",
    href: "/support",
    description: "Help articles and contact support",
    icon: HelpCircle,
  },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { user, logout } = useAuth()

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  const isMobile = pathname?.startsWith("/mobile")

  if (isMobile) {
    return null
  }

  return (
    <header className="sticky top-0 z-50 w-full glass-nav">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold text-sm">
              VP
            </div>
            <span className="hidden font-bold text-xl nav-text sm:inline-block">VP Investments</span>
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <Link href="/" legacyBehavior passHref>
                  <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium nav-text transition-colors hover:bg-white/10 focus:bg-white/10 focus:outline-none disabled:pointer-events-none disabled:opacity-50">
                    <Home className="mr-2 h-4 w-4" />
                    Home
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="nav-text">
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Market Data
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="glass-dropdown rounded-md p-6 w-[400px]">
                    <div className="grid gap-3">
                      {marketDataItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group grid grid-cols-[40px_1fr] gap-3 rounded-lg p-3 hover:bg-white/10 transition-colors"
                        >
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-600/20">
                            <item.icon className="h-5 w-5 text-blue-400" />
                          </div>
                          <div>
                            <div className="dropdown-text text-sm font-medium">{item.title}</div>
                            <div className="dropdown-description text-xs">{item.description}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="nav-text">
                  <Calculator className="mr-2 h-4 w-4" />
                  Tools
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="glass-dropdown rounded-md p-6 w-[400px]">
                    <div className="grid gap-3">
                      {toolsItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group grid grid-cols-[40px_1fr] gap-3 rounded-lg p-3 hover:bg-white/10 transition-colors"
                        >
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-green-500/20 to-blue-600/20">
                            <item.icon className="h-5 w-5 text-green-400" />
                          </div>
                          <div>
                            <div className="dropdown-text text-sm font-medium">{item.title}</div>
                            <div className="dropdown-description text-xs">{item.description}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="nav-text">
                  <Settings className="mr-2 h-4 w-4" />
                  Services
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="glass-dropdown rounded-md p-6 w-[400px]">
                    <div className="grid gap-3">
                      {servicesItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group grid grid-cols-[40px_1fr] gap-3 rounded-lg p-3 hover:bg-white/10 transition-colors"
                        >
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-600/20">
                            <item.icon className="h-5 w-5 text-purple-400" />
                          </div>
                          <div>
                            <div className="dropdown-text text-sm font-medium">{item.title}</div>
                            <div className="dropdown-description text-xs">{item.description}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="nav-text">
                  <Users className="mr-2 h-4 w-4" />
                  Community
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="glass-dropdown rounded-md p-6 w-[400px]">
                    <div className="grid gap-3">
                      {communityItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group grid grid-cols-[40px_1fr] gap-3 rounded-lg p-3 hover:bg-white/10 transition-colors"
                        >
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500/20 to-red-600/20">
                            <item.icon className="h-5 w-5 text-orange-400" />
                          </div>
                          <div>
                            <div className="dropdown-text text-sm font-medium">{item.title}</div>
                            <div className="dropdown-description text-xs">{item.description}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="nav-text">
                  <BookOpen className="mr-2 h-4 w-4" />
                  Resources
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="glass-dropdown rounded-md p-6 w-[400px]">
                    <div className="grid gap-3">
                      {resourcesItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group grid grid-cols-[40px_1fr] gap-3 rounded-lg p-3 hover:bg-white/10 transition-colors"
                        >
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500/20 to-cyan-600/20">
                            <item.icon className="h-5 w-5 text-teal-400" />
                          </div>
                          <div>
                            <div className="dropdown-text text-sm font-medium">{item.title}</div>
                            <div className="dropdown-description text-xs">{item.description}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/pages-overview" legacyBehavior passHref>
                  <NavigationMenuLink className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium nav-text transition-colors hover:bg-white/10 focus:bg-white/10 focus:outline-none disabled:pointer-events-none disabled:opacity-50">
                    <Globe className="mr-2 h-4 w-4" />
                    All Pages
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Right side - Auth buttons */}
          <div className="flex items-center space-x-4">
            {/* Mobile App Link */}
            <Link href="/mobile" className="hidden sm:flex">
              <Button variant="outline" size="sm" className="glass-button bg-transparent">
                <Smartphone className="mr-2 h-4 w-4" />
                Mobile App
              </Button>
            </Link>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full glass-button">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                        {user.email?.charAt(0).toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="glass-dropdown w-56" align="end" forceMount>
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1 leading-none">
                      <p className="dropdown-text font-medium">{user.email}</p>
                      <p className="dropdown-description text-xs">
                        {user.role === "admin" ? "Administrator" : "Member"}
                      </p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="dropdown-text">
                      <User className="mr-2 h-4 w-4" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  {user.role === "admin" && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin" className="dropdown-text">
                        <Settings className="mr-2 h-4 w-4" />
                        Admin Panel
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="dropdown-text">
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center space-x-2">
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="glass-button nav-text">
                    Sign In
                  </Button>
                </Link>
                <Link href="/register">
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                  >
                    Register
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile menu trigger */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="sm" className="glass-button">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="glass-mobile-menu w-80">
                <SheetHeader>
                  <SheetTitle className="text-left nav-text">Navigation</SheetTitle>
                  <SheetDescription className="text-left dropdown-description">
                    Access all VP Investments features
                  </SheetDescription>
                </SheetHeader>
                <div className="mt-6 space-y-6">
                  {/* Mobile navigation items */}
                  <div className="space-y-3">
                    <Link
                      href="/"
                      className="flex items-center space-x-2 rounded-lg p-2 hover:bg-white/10 transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      <Home className="h-5 w-5 text-blue-400" />
                      <span className="nav-text">Home</span>
                    </Link>

                    <div className="space-y-2">
                      <div className="nav-text font-semibold text-sm">Market Data</div>
                      {marketDataItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex items-center space-x-2 rounded-lg p-2 pl-4 hover:bg-white/10 transition-colors"
                          onClick={() => setIsOpen(false)}
                        >
                          <item.icon className="h-4 w-4 text-blue-400" />
                          <span className="dropdown-text text-sm">{item.title}</span>
                        </Link>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <div className="nav-text font-semibold text-sm">Tools</div>
                      {toolsItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex items-center space-x-2 rounded-lg p-2 pl-4 hover:bg-white/10 transition-colors"
                          onClick={() => setIsOpen(false)}
                        >
                          <item.icon className="h-4 w-4 text-green-400" />
                          <span className="dropdown-text text-sm">{item.title}</span>
                        </Link>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <div className="nav-text font-semibold text-sm">Services</div>
                      {servicesItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex items-center space-x-2 rounded-lg p-2 pl-4 hover:bg-white/10 transition-colors"
                          onClick={() => setIsOpen(false)}
                        >
                          <item.icon className="h-4 w-4 text-purple-400" />
                          <span className="dropdown-text text-sm">{item.title}</span>
                        </Link>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <div className="nav-text font-semibold text-sm">Community</div>
                      {communityItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex items-center space-x-2 rounded-lg p-2 pl-4 hover:bg-white/10 transition-colors"
                          onClick={() => setIsOpen(false)}
                        >
                          <item.icon className="h-4 w-4 text-orange-400" />
                          <span className="dropdown-text text-sm">{item.title}</span>
                        </Link>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <div className="nav-text font-semibold text-sm">Resources</div>
                      {resourcesItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex items-center space-x-2 rounded-lg p-2 pl-4 hover:bg-white/10 transition-colors"
                          onClick={() => setIsOpen(false)}
                        >
                          <item.icon className="h-4 w-4 text-teal-400" />
                          <span className="dropdown-text text-sm">{item.title}</span>
                        </Link>
                      ))}
                    </div>

                    <Link
                      href="/pages-overview"
                      className="flex items-center space-x-2 rounded-lg p-2 hover:bg-white/10 transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      <Globe className="h-5 w-5 text-cyan-400" />
                      <span className="nav-text">All Pages</span>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
