import { Suspense } from "react"
import TradingSignalsClient from "./TradingSignalsClient"

export default function TradingSignalsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <TradingSignalsClient />
    </Suspense>
  )
}
