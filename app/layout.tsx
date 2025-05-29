import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { FluidContainer } from "@/components/fluid-container"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "VP Investments - Professional Cryptocurrency Trading & Investment Solutions",
  description:
    "VP Investments offers professional cryptocurrency trading services, crypto signals, VP Vault portfolio management, and VP Crypto Control. Secure blockchain-powered investment solutions with multi-signature protection.",
  keywords:
    "cryptocurrency trading, crypto signals, blockchain investment, VP Vault, crypto portfolio management, professional trading, multi-signature wallets",
  authors: [{ name: "VP Investments" }],
  openGraph: {
    title: "VP Investments - Professional Cryptocurrency Trading & Investment Solutions",
    description:
      "Professional cryptocurrency trading services with secure blockchain technology and expert portfolio management.",
    type: "website",
  },
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navigation />
          <main>
            <FluidContainer>{children}</FluidContainer>
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
