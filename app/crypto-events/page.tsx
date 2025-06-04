import { Suspense } from "react"
import CryptoEventsClient from "./CryptoEventsClient"
import Loading from "./loading"

export const metadata = {
  title: "Cryptocurrency Events Calendar | VP Investments",
  description:
    "Stay updated with important cryptocurrency events, announcements, and milestones. Real-time calendar with filtering and search capabilities.",
  keywords: "cryptocurrency events, crypto calendar, blockchain events, crypto announcements, cryptocurrency news",
}

export default function CryptoEventsPage() {
  return (
    <Suspense fallback={<Loading />}>
      <CryptoEventsClient />
    </Suspense>
  )
}
