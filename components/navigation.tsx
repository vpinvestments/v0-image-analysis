"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { usePathname } from "next/navigation"
import {
  BarChart2,
  Briefcase,
  SettingsIcon,
  BookOpen,
  TrendingUp,
  GlobeIcon,
  LineChart,
  Calculator,
  Shield,
  DollarSign,
  PiggyBank,
  Vault,
  Zap,
  Building2,
  Newspaper,
  HelpCircle,
  Phone,
  TrendingDown,
  CreditCard,
  Repeat,
  CalendarIcon,
  Pickaxe,
  GraduationCap,
  Scale,
  Activity,
  Users,
  MessageSquare,
  Trophy,
  Calendar,
  Award,
  UserPlus2,
  Target,
  ArrowRight,
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { FluidContainer } from "./fluid-container"
import { Menu, X, ChevronDown, LogIn, UserPlus, Crown } from "lucide-react"

type DropdownItem = {
  name: string
  href: string
  description?: string
  icon?: React.ReactNode
}

type DropdownCategory = {
  name: string
  icon: React.ReactNode
  items: DropdownItem[]
}

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const pathname = usePathname()
  const dropdownRef = useRef<HTMLDivElement>(null)
  const { user, logout } = useAuth()

  const isActive = (path: string) => pathname === path

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const handleDropdownToggle = (dropdown: string, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    setOpenDropdown(openDropdown === dropdown ? null : dropdown)
  }

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  /* ---------- category definitions ---------- */
  const categories: DropdownCategory[] = [
    {
      name: "Market Data",
      icon: <BarChart2 className="h-4 w-4" />,
      items: [
        {
          name: "Today's Gem",
          href: "/todays-gem",
          description: "Daily featured cryptocurrency",
          icon: <TrendingUp className="h-5 w-5" />,
        },
        {
          name: "Market Overview",
          href: "/market-overview",
          description: "Global market metrics",
          icon: <GlobeIcon className="h-5 w-5" />,
        },
        {
          name: "Market Analysis",
          href: "/market-analysis",
          description: "Technical analysis",
          icon: <LineChart className="h-5 w-5" />,
        },
        {
          name: "Crypto ETFs",
          href: "/crypto-etfs",
          description: "ETFs and investment funds",
          icon: <TrendingDown className="h-5 w-5" />,
        },
        {
          name: "Crypto Events",
          href: "/crypto-events",
          description: "Cryptocurrency events calendar",
          icon: <CalendarIcon className="h-5 w-5" />,
        },
        {
          name: "Crypto Mining",
          href: "/crypto-mining",
          description: "Mining profitability & hardware",
          icon: <Pickaxe className="h-5 w-5" />,
        },
        {
          name: "On-Chain Analytics",
          href: "/on-chain-analytics",
          description: "Blockchain metrics & network analysis",
          icon: <Activity className="h-5 w-5" />,
        },
        {
          name: "Derivatives/Futures",
          href: "/derivatives-futures",
          description: "Futures, options & derivatives analytics",
          icon: <TrendingUp className="h-5 w-5" />,
        },
      ],
    },
    {
      name: "Tools",
      icon: <Briefcase className="h-4 w-4" />,
      items: [
        {
          name: "Portfolio Calculator",
          href: "/portfolio-calculator",
          description: "Plan your investments",
          icon: <Calculator className="h-5 w-5" />,
        },
        {
          name: "Risk Assessment",
          href: "/risk-assessment",
          description: "Evaluate your risk profile",
          icon: <Shield className="h-5 w-5" />,
        },
        {
          name: "DCA Planner",
          href: "/dca-planner",
          description: "Dollar-cost averaging strategy",
          icon: <DollarSign className="h-5 w-5" />,
        },
        {
          name: "Crypto Converter",
          href: "/crypto-converter",
          description: "Convert between currencies",
          icon: <Repeat className="h-5 w-5" />,
        },
      ],
    },
    {
      name: "Services",
      icon: <SettingsIcon className="h-4 w-4" />,
      items: [
        {
          name: "VP Vault",
          href: "/vp-vault",
          description: "Secure crypto storage",
          icon: <Vault className="h-5 w-5" />,
        },
        {
          name: "VP Crypto Control",
          href: "/vp-crypto-control",
          description: "Advanced trading tools",
          icon: <Zap className="h-5 w-5" />,
        },
        {
          name: "Retirement Planning",
          href: "/retirement-planning",
          description: "Long-term planning",
          icon: <PiggyBank className="h-5 w-5" />,
        },
      ],
    },
    {
      name: "Community",
      icon: <Users className="h-4 w-4" />,
      items: [
        {
          name: "Community Hub",
          href: "/community",
          description: "Main community dashboard",
          icon: <Users className="h-5 w-5" />,
        },
        {
          name: "Trading Forums",
          href: "/community/forums",
          description: "Discussion boards & trading talk",
          icon: <MessageSquare className="h-5 w-5" />,
        },
        {
          name: "Social Trading",
          href: "/community/social-trading",
          description: "Copy trades & follow top traders",
          icon: <TrendingUp className="h-5 w-5" />,
        },
        {
          name: "Competitions",
          href: "/community/competitions",
          description: "Trading contests & challenges",
          icon: <Trophy className="h-5 w-5" />,
        },
        {
          name: "Events & Webinars",
          href: "/community/events",
          description: "Live events & educational sessions",
          icon: <Calendar className="h-5 w-5" />,
        },
        {
          name: "Leaderboards",
          href: "/community/leaderboards",
          description: "Top performers & rankings",
          icon: <Award className="h-5 w-5" />,
        },
        {
          name: "Referral Program",
          href: "/community/referrals",
          description: "Earn rewards for referrals",
          icon: <UserPlus2 className="h-5 w-5" />,
        },
        {
          name: "Challenges",
          href: "/community/challenges",
          description: "Community trading challenges",
          icon: <Target className="h-5 w-5" />,
        },
      ],
    },
    {
      name: "Resources",
      icon: <BookOpen className="h-4 w-4" />,
      items: [
        {
          name: "Education Center",
          href: "/education",
          description: "Learn trading, mining, investing & development",
          icon: <GraduationCap className="h-5 w-5" />,
        },
        {
          name: "Regulatory Tracker",
          href: "/regulatory-tracker",
          description: "Track crypto regulations worldwide",
          icon: <Scale className="h-5 w-5" />,
        },
        {
          name: "News",
          href: "/crypto-news",
          description: "Latest crypto news",
          icon: <Newspaper className="h-5 w-5" />,
        },
        {
          name: "Crypto Cards",
          href: "/crypto-cards",
          description: "Cryptocurrency debit & credit cards",
          icon: <CreditCard className="h-5 w-5" />,
        },
        {
          name: "Exchanges",
          href: "/exchanges",
          description: "Compare crypto exchanges",
          icon: <Building2 className="h-5 w-5" />,
        },
        {
          name: "Planning Advice",
          href: "/planning-advice",
          description: "Investment guidance",
          icon: <HelpCircle className="h-5 w-5" />,
        },
        {
          name: "Support",
          href: "/customer-service",
          description: "Customer service",
          icon: <Phone className="h-5 w-5" />,
        },
      ],
    },
  ]

  const isAdmin = user?.email === "admin@vpinvestments.com"

  const handleNavigation = () => {
    setIsMenuOpen(false)
    setOpenDropdown(null)
  }

  return (
    <header className="bg-white shadow-md border-b sticky top-0 z-50">
      <FluidContainer>
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-green-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">VP</span>
            </div>
            <span className="font-bold text-xl text-gray-900">VP Investments</span>
          </Link>

          {/* Desktop Navigation */}
          <div
            className="hidden md:flex items-center space-x-1"
            ref={dropdownRef}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <Link
              href="/"
              className={cn(
                "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                isActive("/") ? "text-blue-600" : "text-gray-600 hover:text-blue-600 hover:bg-blue-50",
              )}
            >
              Home
            </Link>

            {categories.map((category) => (
              <div key={category.name} className="relative group">
                <button
                  className={cn(
                    "flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    openDropdown === category.name
                      ? "text-blue-600 bg-blue-50"
                      : "text-gray-600 hover:text-blue-600 hover:bg-blue-50",
                  )}
                  onMouseEnter={() => setOpenDropdown(category.name)}
                  onClick={(e) => {
                    if (category.name === "Market Data") {
                      // Navigate to market data page
                      window.location.href = "/market-data"
                    } else if (category.name === "Tools") {
                      // Navigate to tools page
                      window.location.href = "/tools"
                    } else if (category.name === "Services") {
                      // Navigate to services page
                      window.location.href = "/services"
                    } else {
                      handleDropdownToggle(category.name, e)
                    }
                  }}
                >
                  <span className="flex items-center">
                    {category.icon}
                    <span className="ml-1">{category.name}</span>
                  </span>
                  <ChevronDown
                    className={cn(
                      "ml-1 h-4 w-4 transition-transform duration-200",
                      openDropdown === category.name ? "transform rotate-180" : "",
                    )}
                  />
                </button>

                {/* Desktop Dropdown */}
                <div
                  className={cn(
                    "absolute left-0 mt-2 w-72 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 transition-all duration-200 ease-in-out transform origin-top-left z-50",
                    openDropdown === category.name ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible",
                  )}
                  onMouseEnter={() => setOpenDropdown(category.name)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <div className="py-2 divide-y divide-gray-100">
                    {category.items.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={cn(
                          "flex items-center px-6 py-4 text-sm transition-colors hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50",
                          isActive(item.href)
                            ? "bg-gradient-to-r from-blue-50 to-green-50 text-blue-700"
                            : "text-gray-700",
                        )}
                        onClick={() => setOpenDropdown(null)}
                      >
                        <div className="flex items-center space-x-4 w-full">
                          <div className="flex-shrink-0 text-blue-600">{item.icon}</div>
                          <div className="flex-1">
                            <div className="font-medium text-base">{item.name}</div>
                            {item.description && <p className="text-sm text-gray-500 mt-1">{item.description}</p>}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Pages Overview Link */}
            <Link
              href="/pages-overview"
              className={cn(
                "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                isActive("/pages-overview") ? "text-blue-600" : "text-gray-600 hover:text-blue-600 hover:bg-blue-50",
              )}
            >
              All Pages
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {user && (
              <Button
                variant="outline"
                className="border-blue-600 text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                asChild
              >
                <Link href="/dashboard">Dashboard</Link>
              </Button>
            )}
            {isAdmin && (
              <Button
                variant="outline"
                className="border-purple-600 text-purple-600 hover:bg-purple-50 hover:text-purple-700"
                asChild
              >
                <Link href="/admin">
                  <Crown className="h-4 w-4 mr-1" />
                  Admin
                </Link>
              </Button>
            )}
            {!user && (
              <Button
                className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white"
                asChild
              >
                <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                  Get Signals
                </a>
              </Button>
            )}
            {!user && (
              <Button
                variant="outline"
                className="border-blue-600 text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                asChild
              >
                <Link href="/login">
                  <LogIn className="h-4 w-4 mr-1" />
                  Sign In
                </Link>
              </Button>
            )}
            {!user && (
              <Button
                className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white"
                asChild
              >
                <Link href="/register">
                  <UserPlus className="h-4 w-4 mr-1" />
                  Register
                </Link>
              </Button>
            )}
            {user && (
              <div className="flex items-center space-x-3">
                <Link
                  href="/dashboard/profile"
                  className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
                >
                  {user.avatarUrl ? (
                    <img
                      src={user.avatarUrl || "/placeholder.svg"}
                      alt="Profile"
                      className="w-8 h-8 rounded-full object-cover border-2 border-gray-200"
                    />
                  ) : (
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">
                        {user.name?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <span className="text-sm font-medium text-gray-700">{user.name || user.email}</span>
                </Link>
                <Button
                  variant="outline"
                  className="border-red-600 text-red-600 hover:bg-red-50 hover:text-red-700"
                  onClick={logout}
                >
                  <LogIn className="h-4 w-4 mr-1" />
                  Sign Out
                </Button>
              </div>
            )}
          </div>

          <button className="md:hidden" onClick={toggleMenu}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </FluidContainer>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              href="/"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive("/")
                  ? "bg-gradient-to-r from-blue-50 to-green-50 text-blue-700"
                  : "text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 hover:text-blue-600"
              }`}
              onClick={handleNavigation}
            >
              Home
            </Link>

            {categories.map((category) => (
              <div key={category.name} className="space-y-1">
                {["Market Data", "Tools", "Services"].includes(category.name) ? (
                  <Link
                    href={`/${category.name.toLowerCase().replace(" ", "-")}`}
                    className={cn(
                      "flex items-center justify-between w-full px-3 py-2 rounded-md text-base font-medium",
                      openDropdown === `mobile-${category.name}`
                        ? "bg-gradient-to-r from-blue-50 to-green-50 text-blue-700"
                        : "text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 hover:text-blue-600",
                    )}
                    onClick={handleNavigation}
                  >
                    <span className="flex items-center">
                      {category.icon}
                      <span className="ml-2">{category.name}</span>
                    </span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                ) : (
                  <button
                    className={cn(
                      "flex items-center justify-between w-full px-3 py-2 rounded-md text-base font-medium",
                      openDropdown === `mobile-${category.name}`
                        ? "bg-gradient-to-r from-blue-50 to-green-50 text-blue-700"
                        : "text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 hover:text-blue-600",
                    )}
                    onClick={(e) => handleDropdownToggle(`mobile-${category.name}`, e)}
                    type="button"
                  >
                    <span className="flex items-center">
                      {category.icon}
                      <span className="ml-2">{category.name}</span>
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 transition-transform duration-200",
                        openDropdown === `mobile-${category.name}` ? "transform rotate-180" : "",
                      )}
                    />
                  </button>
                )}
                {openDropdown === `mobile-${category.name}` && (
                  <div className="pl-4 space-y-1">
                    {category.items.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={cn(
                          "block px-3 py-2 rounded-md text-sm font-medium border-l-2",
                          isActive(item.href)
                            ? "border-blue-500 bg-blue-50 text-blue-700"
                            : "border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-blue-600 hover:border-blue-300",
                        )}
                        onClick={handleNavigation}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Mobile Pages Overview Link */}
            <Link
              href="/pages-overview"
              className={cn(
                "block px-3 py-2 rounded-md text-base font-medium",
                isActive("/pages-overview")
                  ? "bg-gradient-to-r from-blue-50 to-green-50 text-blue-700"
                  : "text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 hover:text-blue-600",
              )}
              onClick={handleNavigation}
            >
              All Pages
            </Link>

            <div className="pt-4 space-y-2">
              {user && (
                <Button variant="outline" className="w-full border-blue-600 text-blue-600" asChild>
                  <Link href="/dashboard" onClick={handleNavigation}>
                    Dashboard
                  </Link>
                </Button>
              )}
              {isAdmin && (
                <Button variant="outline" className="w-full border-purple-600 text-purple-600" asChild>
                  <Link href="/admin" onClick={handleNavigation}>
                    <Crown className="h-4 w-4 mr-1" />
                    Admin Dashboard
                  </Link>
                </Button>
              )}
              {!user && (
                <Button className="w-full bg-gradient-to-r from-blue-600 to-green-500 text-white" asChild>
                  <a
                    href="https://cryptosignals.ro/register"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleNavigation}
                  >
                    Get Signals
                  </a>
                </Button>
              )}
              {!user && (
                <Button variant="outline" className="w-full border-blue-600 text-blue-600" asChild>
                  <Link href="/login" onClick={handleNavigation}>
                    <LogIn className="h-4 w-4 mr-1" />
                    Sign In
                  </Link>
                </Button>
              )}
              {!user && (
                <Button className="w-full bg-gradient-to-r from-blue-600 to-green-500 text-white" asChild>
                  <Link href="/register" onClick={handleNavigation}>
                    <UserPlus className="h-4 w-4 mr-1" />
                    Register
                  </Link>
                </Button>
              )}
              {user && (
                <div className="space-y-2">
                  <Link href="/dashboard/profile" onClick={handleNavigation}>
                    <div className="flex items-center space-x-3 px-3 py-2 bg-gray-50 rounded-md hover:bg-gray-100 transition-colors">
                      {user.avatarUrl ? (
                        <img
                          src={user.avatarUrl || "/placeholder.svg"}
                          alt="Profile"
                          className="w-8 h-8 rounded-full object-cover border-2 border-gray-200"
                        />
                      ) : (
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">
                            {user.name?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      )}
                      <span className="text-sm font-medium text-gray-700">{user.name || user.email}</span>
                    </div>
                  </Link>
                  <Button
                    variant="outline"
                    className="w-full border-red-600 text-red-600"
                    onClick={() => {
                      logout()
                      handleNavigation()
                    }}
                  >
                    <LogIn className="h-4 w-4 mr-1" />
                    Sign Out
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

import { Home, LayoutDashboard, SettingsIcon as SettingsType, GlobeIcon as GlobeType } from "lucide-react"

import type { MainNavItem as _Main, SidebarNavItem as _Side } from "@/types"

interface DashboardConfig {
  mainNav: _Main[]
  sidebarNav: _Side[]
}

export const dashboardConfig: DashboardConfig = {
  mainNav: [
    {
      title: "Dashboard",
      href: "/dashboard",
    },
    {
      title: "Settings",
      href: "/dashboard/settings",
    },
  ],
  sidebarNav: [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Home",
      href: "/dashboard/home",
      icon: Home,
    },
    {
      title: "Settings",
      href: "/dashboard/settings",
      icon: SettingsType,
    },
    {
      name: "Pages Overview",
      href: "/pages-overview",
      icon: GlobeType,
      description: "View all available pages",
    },
  ],
}

// Export default for people importing without braces
export default Navigation
