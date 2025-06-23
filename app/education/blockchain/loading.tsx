import { Skeleton } from "@/components/ui/skeleton"
import { FluidContainer } from "@/components/fluid-container"

export default function BlockchainEducationLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50">
      {/* Header Skeleton */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-500 text-white py-16">
        <FluidContainer>
          <div className="max-w-4xl mx-auto">
            <Skeleton className="h-10 w-48 mb-6 bg-white/20" />
            <div className="flex items-center mb-6">
              <Skeleton className="h-16 w-16 rounded-lg mr-4 bg-white/20" />
              <div className="space-y-2">
                <Skeleton className="h-10 w-96 bg-white/20" />
                <Skeleton className="h-6 w-full max-w-lg bg-white/20" />
              </div>
            </div>
            <div className="flex flex-wrap gap-4">
              <Skeleton className="h-6 w-32 bg-white/20" />
              <Skeleton className="h-6 w-24 bg-white/20" />
              <Skeleton className="h-6 w-28 bg-white/20" />
            </div>
          </div>
        </FluidContainer>
      </section>

      {/* Content Skeleton */}
      <section className="py-12 bg-white">
        <FluidContainer>
          <Skeleton className="h-8 w-64 mx-auto mb-8" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="border-l-4 border-l-purple-500 p-4 space-y-3">
                <div className="flex items-center space-x-2">
                  <Skeleton className="h-5 w-5" />
                  <Skeleton className="h-6 w-32" />
                </div>
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </div>
        </FluidContainer>
      </section>
    </div>
  )
}
