import type { Metadata } from "next"
import ForumsClient from "./ForumsClient"

export const metadata: Metadata = {
  title: "Trading Forums - VP Investments Community",
  description: "Join discussions on trading strategies, market analysis, and cryptocurrency insights.",
}

export default function ForumsPage() {
  return <ForumsClient />
}
