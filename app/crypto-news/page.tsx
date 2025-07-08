import type { Metadata } from "next"
import CryptoNewsClient from "./CryptoNewsClient"

export const metadata: Metadata = {
  title: "Crypto News - Latest Cryptocurrency & Blockchain Updates | VP Investments",
  description:
    "Stay updated with the latest cryptocurrency and blockchain news from verified sources. Market updates, technology developments, regulations, and DeFi insights.",
  keywords:
    "cryptocurrency news, blockchain news, crypto market updates, DeFi news, crypto regulation, bitcoin news, ethereum news",
}

export default function CryptoNewsPage() {
  return <CryptoNewsClient />
}
