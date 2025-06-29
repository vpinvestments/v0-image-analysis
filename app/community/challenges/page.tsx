import { Suspense } from "react"
import ChallengesClient from "./ChallengesClient"

export default function ChallengesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Trading Challenges</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Compete with other traders, showcase your skills, and win exciting prizes in our community challenges.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          }
        >
          <ChallengesClient />
        </Suspense>
      </div>
    </div>
  )
}
