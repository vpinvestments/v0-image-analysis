import { Suspense } from "react"
import SupportClient from "./SupportClient"
import SupportLoading from "./loading"

export default function SupportPage() {
  return (
    <Suspense fallback={<SupportLoading />}>
      <SupportClient />
    </Suspense>
  )
}
