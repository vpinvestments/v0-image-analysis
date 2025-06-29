import type { Metadata } from "next"
import ChallengesClient from "./ChallengesClient"

export const metadata: Metadata = {
  title: "Community Challenges - VP Investments",
  description: "Complete community challenges, earn badges, and unlock exclusive rewards and achievements.",
}

export default function ChallengesPage() {
  return <ChallengesClient />
}
