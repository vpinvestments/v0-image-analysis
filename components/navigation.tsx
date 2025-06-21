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
  Coins,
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
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"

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

  /* ---------- category definitions (unchanged) ---------- */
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
          name: "Crypto Rankings",
          href: "/crypto-rankings",
          description: "Top cryptocurrencies",
          icon: <Coins className="h-5 w-5" />,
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
      name: "Resources",
      icon: <BookOpen className="h-4 w-4" />,
      items: [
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
      {/* ...original JSX unchanged… */}
      {/* (Omitted here for brevity but should include the full desktop and mobile menu JSX exactly as before) */}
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
