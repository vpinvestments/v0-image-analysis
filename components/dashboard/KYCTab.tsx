"use client"
import { Badge } from "@/components/ui/badge"

export function KYCTab({
  kycStatus,
  currentKycConfig,
}: {
  kycStatus: string
  currentKycConfig: { text: string; color: string; icon: any }
}) {
  const Icon = currentKycConfig.icon
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">KYC Status</h2>
      <Badge className={`inline-flex items-center space-x-1 ${currentKycConfig.color}`}>
        <Icon className="h-3 w-3" />
        <span>{currentKycConfig.text}</span>
      </Badge>
    </div>
  )
}

export default KYCTab
