import { Skeleton } from "@/components/ui/skeleton"
import { FluidContainer } from "@/components/fluid-container"

export default function TradingEducationLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header Skeleton */}
      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white py-16">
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

      {/* Quick Tips Skeleton */}
      <section className="py-12 bg-white">
        <FluidContainer>
          <Skeleton className="h-8 w-64 mx-auto mb-8" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="border-l-4 border-l-blue-500 p-4 space-y-3">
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

      {/* Courses Skeleton */}
      <section className="py-16">
        <FluidContainer>
          <div className="text-center mb-12">
            <Skeleton className="h-8 w-64 mx-auto mb-4" />
            <Skeleton className="h-6 w-full max-w-2xl mx-auto" />
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="border rounded-lg p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <Skeleton className="h-10 w-10 rounded-lg" />
                    <div className="space-y-2">
                      <Skeleton className="h-6 w-48" />
                      <Skeleton className="h-4 w-32" />
                    </div>
                  </div>
                  <Skeleton className="h-6 w-20" />
                </div>
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-2 w-full" />
                <div className="flex flex-wrap gap-2">
                  <Skeleton className="h-6 w-24" />
                  <Skeleton className="h-6 w-20" />
                  <Skeleton className="h-6 w-28" />
                </div>
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        </FluidContainer>
      </section>
    </div>
  )
}
