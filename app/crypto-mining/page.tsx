import { Suspense } from "react"
import CryptoMiningClient from "./CryptoMiningClient"
import Loading from "./loading"

export const metadata = {
  title: "Crypto Mining Profitability | VP Investments",
  description:
    "Real-time cryptocurrency mining profitability calculator and analysis. Compare mining hardware, electricity costs, and potential profits.",
}

export default function CryptoMiningPage() {
  return (
    <Suspense fallback={<Loading />}>
      <CryptoMiningClient />
    </Suspense>
  )
}
