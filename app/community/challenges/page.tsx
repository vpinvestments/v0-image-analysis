import type { Metadata } from "next"
import { Suspense } from "react"
import ChallengesClient from "./ChallengesClient"

export const metadata: Metadata = {
  title: "Community Challenges | VP Investments",
  description: "Join trading challenges and compete with other investors in the VP Investments community",
}

export default function ChallengesPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Suspense
        fallback={
          <div className="flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        }
      >
        <ChallengesClient />
      </Suspense>
    </div>
  )
}
