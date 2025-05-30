"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronDown, BarChart2, Briefcase, Settings, BookOpen } from "lucide-react"
import { FluidContainer } from "./fluid-container"
import { cn } from "@/lib/utils"

type DropdownItem = {
  name: string
  href: string
  description?: string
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

  const isActive = (path: string) => {
    return pathname === path
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleDropdownToggle = (dropdown: string) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown)
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const categories: DropdownCategory[] = [
    {
      name: "Market Data",
      icon: <BarChart2 className="h-4 w-4" />,
      items: [
        { name: "Today's Gem", href: "/todays-gem", description: "Daily featured cryptocurrency" },
        { name: "Market Overview", href: "/market-overview", description: "Global market metrics" },
        { name: "Crypto Rankings", href: "/crypto-rankings", description: "Top cryptocurrencies" },
        { name: "Market Analysis", href: "/market-analysis", description: "Technical analysis" },
      ],
    },
    {
      name: "Tools",
      icon: <Briefcase className="h-4 w-4" />,
      items: [
        { name: "Portfolio Calculator", href: "/portfolio-calculator", description: "Plan your investments" },
        { name: "Risk Assessment", href: "/risk-assessment", description: "Evaluate your risk profile" },
        { name: "DCA Planner", href: "/dca-planner", description: "Dollar-cost averaging strategy" },
        { name: "Retirement Planning", href: "/retirement-planning", description: "Long-term planning" },
      ],
    },
    {
      name: "Services",
      icon: <Settings className="h-4 w-4" />,
      items: [
        { name: "VP Vault", href: "/vp-vault", description: "Secure crypto storage" },
        { name: "VP Crypto Control", href: "/vp-crypto-control", description: "Advanced trading tools" },
        { name: "Exchanges", href: "/exchanges", description: "Compare crypto exchanges" },
      ],
    },
    {
      name: "Resources",
      icon: <BookOpen className="h-4 w-4" />,
      items: [
        { name: "News", href: "/crypto-news", description: "Latest crypto news" },
        { name: "Planning Advice", href: "/planning-advice", description: "Investment guidance" },
        { name: "Support", href: "/customer-service", description: "Customer service" },
      ],
    },
  ]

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
          <div className="hidden md:flex items-center space-x-1" ref={dropdownRef}>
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
              <div key={category.name} className="relative">
                <button
                  className={cn(
                    "flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    openDropdown === category.name
                      ? "text-blue-600 bg-blue-50"
                      : "text-gray-600 hover:text-blue-600 hover:bg-blue-50",
                  )}
                  onClick={() => handleDropdownToggle(category.name)}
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

                {openDropdown === category.name && (
                  <div className="absolute left-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 transition-all duration-200 ease-in-out transform origin-top-left z-50">
                    <div className="py-1 divide-y divide-gray-100">
                      {category.items.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className={cn(
                            "block px-4 py-2 text-sm transition-colors",
                            isActive(item.href)
                              ? "bg-gradient-to-r from-blue-50 to-green-50 text-blue-700"
                              : "text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50",
                          )}
                          onClick={() => setOpenDropdown(null)}
                        >
                          <div className="font-medium">{item.name}</div>
                          {item.description && <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-50 hover:text-blue-700"
              asChild
            >
              <Link href="/portfolio-calculator">Portfolio Calculator</Link>
            </Button>
            <Button
              className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white"
              asChild
            >
              <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                Get Signals
              </a>
            </Button>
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
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>

            {categories.map((category) => (
              <div key={category.name} className="space-y-1">
                <button
                  className={cn(
                    "flex items-center justify-between w-full px-3 py-2 rounded-md text-base font-medium",
                    openDropdown === `mobile-${category.name}`
                      ? "bg-gradient-to-r from-blue-50 to-green-50 text-blue-700"
                      : "text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 hover:text-blue-600",
                  )}
                  onClick={() => handleDropdownToggle(`mobile-${category.name}`)}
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
                        onClick={() => {
                          setIsMenuOpen(false)
                          setOpenDropdown(null)
                        }}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="pt-4 space-y-2">
              <Button variant="outline" className="w-full border-blue-600 text-blue-600" asChild>
                <Link href="/portfolio-calculator" onClick={() => setIsMenuOpen(false)}>
                  Portfolio Calculator
                </Link>
              </Button>
              <Button className="w-full bg-gradient-to-r from-blue-600 to-green-500 text-white" asChild>
                <a
                  href="https://cryptosignals.ro/register"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Get Signals
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
