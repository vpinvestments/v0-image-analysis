import type { Metadata } from "next"
import CompetitionsClient from "./CompetitionsClient"

export const metadata: Metadata = {
  title: "Trading Competitions - VP Investments Community",
  description: "Participate in trading competitions, win prizes, and compete with the best traders in the community.",
}

export default function CompetitionsPage() {
  return <CompetitionsClient />
}
