import type React from "react"
import { HomeIcon, LayoutDashboard, Settings, User } from "lucide-react"

interface NavItem {
  title: string
  href: string
  icon: React.ComponentType<any>
}

const navigationItems: NavItem[] = [
  { title: "Home", href: "/", icon: HomeIcon },
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Profile", href: "/dashboard/profile", icon: User },
  { title: "Settings", href: "/dashboard/settings", icon: Settings },
]

const Navigation = () => {
  return (
    <nav>
      <ul>
        {navigationItems.map((item) => (
          <li key={item.title}>
            <a href={item.href}>
              <item.icon />
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navigation
