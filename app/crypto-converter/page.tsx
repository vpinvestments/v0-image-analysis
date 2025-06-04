import type { Metadata } from "next"
import { FluidContainer } from "@/components/fluid-container"
import CryptoConverterClient from "./CryptoConverterClient"

export const metadata: Metadata = {
  title: "Cryptocurrency Converter | VP Investments",
  description: "Convert between cryptocurrencies and fiat currencies with real-time rates",
}

export default function CryptoConverterPage() {
  return (
    <FluidContainer className="py-8">
      <CryptoConverterClient />
    </FluidContainer>
  )
}
