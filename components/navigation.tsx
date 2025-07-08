"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/lib/auth-context"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  // Mock authentication state - in real app this would come from auth context
  // const isLoggedIn = pathname === "/dashboard" || pathname.startsWith("/dashboard")
  const { user, logout } = useAuth()
  const isLoggedIn = !!user

  const navItems = [
    { href: "/", label: "Home", icon: "🏠", description: "Welcome back!" },
    { href: "/market-data", label: "Markets", icon: "📈", description: "What's happening now" },
    { href: "/tools", label: "Tools", icon: "🛠️", description: "Everything you need" },
    { href: "/services", label: "Services", icon: "🤝", description: "Let us help" },
    { href: "/community", label: "Community", icon: "👥", description: "Connect & learn" },
    { href: "/resources", label: "Resources", icon: "🎓", description: "Knowledge hub" },
  ]

  // Add dashboard to nav items if logged in
  const allNavItems = isLoggedIn
    ? [{ href: "/dashboard", label: "Dashboard", icon: "📊", description: "Your trading hub" }, ...navItems]
    : navItems

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center group mr-12">
            <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-lg">VP</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1 flex-1">
            {allNavItems.map((item) => (
              <div key={item.href} className="relative group">
                <Link
                  href={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-xl transition-all duration-300 ${
                    pathname === item.href
                      ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-500/10"
                      : "text-slate-300 hover:text-white hover:bg-gradient-to-r hover:from-slate-800/50 hover:to-slate-700/50 hover:scale-105"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </Link>

                {/* Friendly tooltip */}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 px-3 py-2 bg-slate-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                  <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-slate-800 rotate-45"></div>
                  {item.description}
                </div>
              </div>
            ))}
          </div>

          {/* Action Button */}
          <div className="hidden lg:flex items-center">
            {isLoggedIn ? (
              <div className="flex items-center space-x-4">
                <span className="text-slate-300 text-sm">Welcome, {user?.firstName}!</span>
                <Button
                  onClick={logout}
                  className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-6 py-2 rounded-xl font-medium hover:scale-105 transition-all duration-300 shadow-lg shadow-red-500/25"
                >
                  <span>👋</span>
                  <span className="ml-2">Sign Out</span>
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link href="/login">
                  <Button variant="ghost" className="text-slate-300 hover:text-white">
                    Sign In
                  </Button>
                </Link>
                <Link href="/register">
                  <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-6 py-2 rounded-xl font-medium hover:scale-105 transition-all duration-300 shadow-lg shadow-cyan-500/25">
                    <span>✨</span>
                    <span className="ml-2">Start Trial</span>
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-6 border-t border-slate-800 bg-slate-950/95 backdrop-blur-xl">
            <div className="flex flex-col space-y-1">
              {allNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl mx-2 transition-all duration-300 ${
                    pathname === item.href
                      ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  <span className="text-xl">{item.icon}</span>
                  <div className="flex flex-col">
                    <span className="font-medium">{item.label}</span>
                    <span className="text-xs text-slate-400">{item.description}</span>
                  </div>
                </Link>
              ))}
              <div className="flex flex-col space-y-3 pt-6 border-t border-slate-800 mx-2">
                {isLoggedIn ? (
                  <Button
                    onClick={logout}
                    className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white justify-start py-3 rounded-xl"
                  >
                    <span className="text-lg mr-3">👋</span>
                    <span>Sign Out</span>
                  </Button>
                ) : (
                  <>
                    <Link href="/login">
                      <Button variant="ghost" className="w-full justify-start py-3 text-slate-300">
                        <span className="text-lg mr-3">🔑</span>
                        <span>Sign In</span>
                      </Button>
                    </Link>
                    <Link href="/register">
                      <Button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white justify-start py-3 rounded-xl">
                        <span className="text-lg mr-3">✨</span>
                        <span>Start Trial</span>
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
