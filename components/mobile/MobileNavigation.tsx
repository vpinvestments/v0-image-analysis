"use client"

import { HomeIcon, DocumentDuplicateIcon, UsersIcon, ChartBarIcon } from "@heroicons/react/outline"
import { BellIcon, CogIcon, CreditCardIcon, KeyIcon, LogoutIcon, UserCircleIcon } from "@heroicons/react/solid"
import { useTheme } from "next-themes"
import { useRouter } from "next/router"
import { useEffect, useState } from "react"

import { classNames } from "@/utils/helpers"

const navigation = [
  { name: "Home", href: "/dashboard", icon: HomeIcon },
  { name: "Projects", href: "/dashboard/projects", icon: DocumentDuplicateIcon },
  { name: "Team", href: "/dashboard/team", icon: UsersIcon },
  { name: "Reports", href: "/dashboard/reports", icon: ChartBarIcon },
]
const secondaryNavigation = [
  { name: "Settings", href: "/dashboard/settings", icon: CogIcon },
  { name: "Profile", href: "/dashboard/profile", icon: UserCircleIcon },
]
const profileNavigation = [
  { name: "Your Profile", href: "#", icon: UserCircleIcon },
  { name: "Notifications", href: "#", icon: BellIcon },
  { name: "Security", href: "#", icon: KeyIcon },
  { name: "Billing", href: "#", icon: CreditCardIcon },
  { name: "Sign out", href: "#", icon: LogoutIcon },
]

export default function MobileNavigation() {
  const [open, setOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const router = useRouter()

  useEffect(() => {
    // Set the body class based on the current route
    const handleRouteChange = (url: string) => {
      document.body.className = url.replace("/", "")
    }

    router.events.on("routeChangeComplete", handleRouteChange)

    // Cleanup function to remove the event listener
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange)
    }
  }, [router])

  return (
    <>
      <div className="border-b border-gray-200 bg-white px-4 py-5 sm:px-6">
        <div className="-ml-4 -mt-2 flex flex-wrap items-center justify-between sm:flex-nowrap">
          <div className="ml-4 mt-2">
            <h3 className="text-lg font-medium leading-6 text-gray-900">Dashboard</h3>
          </div>
          <div className="ml-4 mt-2 flex-shrink-0">
            <button
              type="button"
              className="relative inline-flex items-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Add funds
            </button>
          </div>
        </div>
      </div>
      <div className="sm:hidden">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8" aria-label="Tab list">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={classNames(
                  router.pathname === item.href
                    ? "border-indigo-500 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300",
                  "whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium",
                )}
                aria-current={router.pathname === item.href ? "page" : undefined}
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </>
  )
}
