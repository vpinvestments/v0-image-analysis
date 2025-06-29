import { Suspense } from "react"
import ChallengesClient from "./ChallengesClient"

export default function ChallengesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Suspense
        fallback={
          <div className="flex items-center justify-center min-h-screen">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white"></div>
          </div>
        }
      >
        <ChallengesClient />
      </Suspense>
    </div>
  )
}
