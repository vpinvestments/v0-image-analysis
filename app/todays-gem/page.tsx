import type { Metadata } from "next"
import TodaysGemClientPage from "./TodaysGemClientPage"

export const metadata: Metadata = {
  title: "Today's Gem - VP Investments",
  description:
    "Discover today's cryptocurrency gem with high potential, updated every 4 hours with detailed market analysis.",
}

export default async function TodaysGemPage() {
  return <TodaysGemClientPage />
}
