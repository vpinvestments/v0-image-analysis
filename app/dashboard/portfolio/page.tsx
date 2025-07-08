import type { Metadata } from "next"
import PortfolioClient from "./PortfolioClient"

export const metadata: Metadata = {
  title: "Portfolio Tracker | VP Investments",
  description: "Track your cryptocurrency portfolio performance with real-time data and analytics",
}

export default function PortfolioPage() {
  return <PortfolioClient />
}
