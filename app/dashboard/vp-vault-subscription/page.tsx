import type { Metadata } from "next"
import { getServerSession } from "next-auth"
import { redirect } from "next/navigation"
import { FluidContainer } from "@/components/fluid-container"
import VPVaultSubscriptionFlow from "@/components/VPVaultSubscriptionFlow"
import { getUserFromSession } from "@/lib/auth"

export const metadata: Metadata = {
  title: "VP Vault Subscription | VP Investments",
  description: "Subscribe to VP Vault, our premium investment solution with institutional-grade security",
}

export default async function VPVaultSubscriptionPage() {
  const session = await getServerSession()

  if (!session) {
    redirect("/login?callbackUrl=/dashboard/vp-vault-subscription")
  }

  const user = await getUserFromSession(session)

  if (!user) {
    redirect("/login?callbackUrl=/dashboard/vp-vault-subscription")
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <FluidContainer>
        <VPVaultSubscriptionFlow user={user} />
      </FluidContainer>
    </div>
  )
}
