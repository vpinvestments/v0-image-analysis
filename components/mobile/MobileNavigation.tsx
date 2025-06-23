"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import {
  Menu,
  X,
  Home,
  BarChart3,
  Calculator,
  Settings,
  User,
  Bell,
  TrendingUp,
  Wallet,
  PieChart,
  MessageSquare,
  HelpCircle,
  LogOut,
  Crown,
} from "lucide-react"
import { cn } from "@/lib/utils"

const mobileNavItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Dashboard", href: "/dashboard", icon: BarChart3, requiresAuth: true },
  { name: "Portfolio", href: "/dashboard/portfolio", icon: PieChart, requiresAuth: true },
  { name: "Trading", href: "/dashboard/trading-apis", icon: TrendingUp, requiresAuth: true },
  { name: "Calculator", href: "/portfolio-calculator", icon: Calculator },
  { name: "Market", href: "/market-overview", icon: BarChart3 },
  { name: "News", href: "/crypto-news", icon: MessageSquare },
  { name: "Support", href: "/dashboard/support", icon: HelpCircle, requiresAuth: true },
]

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [notifications, setNotifications] = useState(3)
  const pathname = usePathname()
  const { user, logout } = useAuth()

  const filteredNavItems = mobileNavItems.filter((item) => !item.requiresAuth || (item.requiresAuth && user))

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-green-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">VP</span>
            </div>
            <span className="font-bold text-lg text-gray-900">VP Investments</span>
          </Link>

          <div className="flex items-center space-x-2">
            {user && (
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-5 w-5" />
                {notifications > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                    {notifications}
                  </Badge>
                )}
              </Button>
            )}

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 p-0">
                <div className="flex flex-col h-full">
                  {/* Header */}
                  <div className="p-4 border-b bg-gradient-to-r from-blue-600 to-green-500">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        {user ? (
                          <>
                            {user.avatarUrl ? (
                              <img
                                src={user.avatarUrl || "/placeholder.svg"}
                                alt="Profile"
                                className="w-10 h-10 rounded-full border-2 border-white"
                              />
                            ) : (
                              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                                <User className="h-5 w-5 text-white" />
                              </div>
                            )}
                            <div>
                              <p className="text-white font-medium">{user.name || user.email}</p>
                              <p className="text-blue-100 text-sm">Premium Member</p>
                            </div>
                          </>
                        ) : (
                          <div className="flex items-center space-x-2">
                            <User className="h-6 w-6 text-white" />
                            <span className="text-white font-medium">Guest User</span>
                          </div>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsOpen(false)}
                        className="text-white hover:bg-white/20"
                      >
                        <X className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>

                  {/* Navigation Items */}
                  <div className="flex-1 overflow-y-auto py-4">
                    <nav className="space-y-1 px-2">
                      {filteredNavItems.map((item) => {
                        const isActive = pathname === item.href
                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            className={cn(
                              "flex items-center space-x-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors",
                              isActive
                                ? "bg-blue-50 text-blue-700 border-l-4 border-blue-600"
                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                            )}
                          >
                            <item.icon className="h-5 w-5" />
                            <span>{item.name}</span>
                          </Link>
                        )
                      })}
                    </nav>

                    {/* Quick Actions */}
                    <div className="mt-6 px-2">
                      <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                        Quick Actions
                      </h3>
                      <div className="space-y-1">
                        <Link
                          href="/vp-vault"
                          onClick={() => setIsOpen(false)}
                          className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
                        >
                          <Wallet className="h-4 w-4" />
                          <span>VP Vault</span>
                        </Link>
                        <a
                          href="https://cryptosignals.ro/register"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setIsOpen(false)}
                          className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm text-purple-600 hover:bg-purple-50"
                        >
                          <Crown className="h-4 w-4" />
                          <span>Get Signals</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="border-t p-4 space-y-2">
                    {!user ? (
                      <>
                        <Button asChild className="w-full">
                          <Link href="/login" onClick={() => setIsOpen(false)}>
                            Sign In
                          </Link>
                        </Button>
                        <Button variant="outline" asChild className="w-full">
                          <Link href="/register" onClick={() => setIsOpen(false)}>
                            Register
                          </Link>
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button variant="outline" asChild className="w-full">
                          <Link href="/dashboard/profile" onClick={() => setIsOpen(false)}>
                            <Settings className="h-4 w-4 mr-2" />
                            Settings
                          </Link>
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => {
                            logout()
                            setIsOpen(false)
                          }}
                          className="w-full text-red-600 border-red-200 hover:bg-red-50"
                        >
                          <LogOut className="h-4 w-4 mr-2" />
                          Sign Out
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
        <div className="grid grid-cols-5 h-16">
          {[
            { name: "Home", href: "/", icon: Home },
            { name: "Market", href: "/market-overview", icon: BarChart3 },
            { name: "Portfolio", href: user ? "/dashboard/portfolio" : "/portfolio-calculator", icon: PieChart },
            { name: "News", href: "/crypto-news", icon: MessageSquare },
            { name: "More", href: "/pages-overview", icon: Menu },
          ].map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center space-y-1 text-xs font-medium transition-colors",
                  isActive ? "text-blue-600 bg-blue-50" : "text-gray-500 hover:text-gray-700",
                )}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}
