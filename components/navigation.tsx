"use client"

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
    <header className="bg-white border-b border-gray-200">
      <FluidContainer>
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              VP Investments
            </Link>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/todays-gem"
              className={`text-sm font-medium ${
                isActive("/todays-gem") ? "text-blue-600" : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Today's Gem
            </Link>
            <Link
              href="/crypto-news"
              className={`text-sm font-medium ${
                isActive("/crypto-news") ? "text-blue-600" : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Crypto News
            </Link>
            <Link
              href="/vp-vault"
              className={`text-sm font-medium ${
                isActive("/vp-vault") ? "text-blue-600" : "text-gray-600 hover:text-blue-600"
              }`}
            >
              VP Vault
            </Link>
            <Link
              href="/vp-crypto-control"
              className={`text-sm font-medium ${
                isActive("/vp-crypto-control") ? "text-blue-600" : "text-gray-600 hover:text-blue-600"
              }`}
            >
              VP Crypto Control
            </Link>
            <Link
              href="/market-analysis"
              className={`text-sm font-medium ${
                isActive("/market-analysis") ? "text-blue-600" : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Market Analysis
            </Link>
            <Link
              href="/crypto-rankings"
              className={`text-sm font-medium ${
                isActive("/crypto-rankings") ? "text-blue-600" : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Crypto Rankings
            </Link>
            <Link
              href="/planning-advice"
              className={`text-sm font-medium ${
                isActive("/planning-advice") ? "text-blue-600" : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Planning Tools
            </Link>
            <Link
              href="/customer-service"
              className={`text-sm font-medium ${
                isActive("/customer-service") ? "text-blue-600" : "text-gray-600 hover:text-blue-600"
              }`}
            >
              Customer Service
            </Link>
          </nav>
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray-500 hover:text-gray-600 focus:outline-none">
              <span className="sr-only">Open menu</span>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </FluidContainer>
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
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
              Crypto News
            </Link>
            <Link
              href="/vp-vault"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive("/vp-vault")
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              VP Vault
            </Link>
            <Link
              href="/vp-crypto-control"
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive("/vp-crypto-control")
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              VP Crypto Control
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
