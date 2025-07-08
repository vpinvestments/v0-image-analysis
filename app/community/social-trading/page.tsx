import type { Metadata } from "next"
import SocialTradingClient from "./SocialTradingClient"

export const metadata: Metadata = {
  title: "Social Trading - VP Investments Community",
  description: "Follow top traders, copy their strategies, and learn from the best performers in the community.",
}

export default function SocialTradingPage() {
  return <SocialTradingClient />
}
