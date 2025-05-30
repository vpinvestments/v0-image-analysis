import type { Metadata } from "next"
import { FluidContainer } from "@/components/fluid-container"
import VPVaultSubscriptionFlow from "@/components/VPVaultSubscriptionFlow"

export const metadata: Metadata = {
  title: "VP Vault Subscription | VP Investments",
  description: "Subscribe to VP Vault, our premium investment solution with institutional-grade security",
}

export default function VPVaultSubscriptionPage() {
  // Mock user data for now - in a real app this would come from your auth system
  const user = {
    id: "user-123",
    email: "user@example.com",
    name: "John Doe",
    investmentExperience: "intermediate" as const,
    riskTolerance: "medium" as const,
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <FluidContainer>
        <VPVaultSubscriptionFlow user={user} />
      </FluidContainer>
    </div>
  )
}
