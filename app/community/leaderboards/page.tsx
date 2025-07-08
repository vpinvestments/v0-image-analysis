import type { Metadata } from "next"
import LeaderboardsClient from "./LeaderboardsClient"

export const metadata: Metadata = {
  title: "Leaderboards - VP Investments Community",
  description: "See top performers, track rankings, and compete with the best traders in the community.",
}

export default function LeaderboardsPage() {
  return <LeaderboardsClient />
}
