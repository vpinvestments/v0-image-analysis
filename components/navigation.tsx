"use client"

import { Button } from "@/components/ui/button"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { FluidContainer } from "./fluid-container"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (path: string) => {
    return pathname === path
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <FluidContainer>
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">VP</span>
            </div>
            <span className="font-bold text-xl text-gray-900">VP Investments</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">
              Home
            </Link>
            <Link href="/todays-gem" className="text-gray-600 hover:text-blue-600 transition-colors">
              Today's Gem
            </Link>
            <Link href="/crypto-news" className="text-gray-600 hover:text-blue-600 transition-colors">
              News
            </Link>
            <Link href="/market-overview" className="text-gray-600 hover:text-blue-600 transition-colors">
              Market Overview
            </Link>
            <Link href="/exchanges" className="text-gray-600 hover:text-blue-600 transition-colors">
              Exchanges
            </Link>
            <Link href="/planning-advice" className="text-gray-600 hover:text-blue-600 transition-colors">
              Planning Tools
            </Link>
            <Link href="/market-analysis" className="text-gray-600 hover:text-blue-600 transition-colors">
              Market Analysis
            </Link>
            <Link href="/crypto-rankings" className="text-gray-600 hover:text-blue-600 transition-colors">
              Crypto Rankings
            </Link>
            <Link href="/customer-service" className="text-gray-600 hover:text-blue-600 transition-colors">
              Support
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Button variant="outline" asChild>
              <Link href="/portfolio-calculator">Portfolio Calculator</Link>
            </Button>
            <Button asChild>
              <a href="https://cryptosignals.ro/register" target="_blank" rel="noopener noreferrer">
                Get Signals
              </a>
            </Button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </FluidContainer>
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              href="/"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive("/") ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/todays-gem"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive("/todays-gem")
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Today's Gem
            </Link>
            <Link
              href="/crypto-news"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive("/crypto-news")
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              News
            </Link>
            <Link
              href="/market-overview"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive("/market-overview")
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Market Overview
            </Link>
            <Link
              href="/exchanges"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive("/exchanges")
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Exchanges
            </Link>
            <Link
              href="/planning-advice"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive("/planning-advice")
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Planning Tools
            </Link>
            <Link
              href="/market-analysis"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive("/market-analysis")
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Market Analysis
            </Link>
            <Link
              href="/crypto-rankings"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive("/crypto-rankings")
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Crypto Rankings
            </Link>
            <Link
              href="/customer-service"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive("/customer-service")
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Customer Service
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
