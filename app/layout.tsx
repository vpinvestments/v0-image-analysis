import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { AuthProvider } from "@/lib/auth-context"
import { ThemeProvider } from "@/lib/theme-context"
import { Analytics } from "@vercel/analytics/react"
import { Suspense } from "react"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "VP Investments - Professional Cryptocurrency Intelligence Platform",
  description:
    "Access comprehensive market data, professional analysis tools, investment calculators, and expert insights. Make informed cryptocurrency decisions with our suite of professional-grade resources.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  readonly children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <AuthProvider>
            {/* Global navigation */}
            <Navigation />

            {/* Page content */}
            <main className="liquid-gradient min-h-screen">{children}</main>

            {/* Non-blocking Vercel Analytics */}
            <Suspense fallback={null}>
              <Analytics />
            </Suspense>

            {/* Global footer */}
            <Footer />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
