import { FluidContainer } from "@/components/fluid-container"

export default function TradingSignalsLoading() {
  return (
    <div className="min-h-screen bg-transparent">
      <FluidContainer>
        <div className="py-8">
          {/* Breadcrumb Skeleton */}
          <div className="flex items-center space-x-2 mb-8">
            <div className="h-4 w-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            <div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            <div className="h-4 w-16 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            <div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
          </div>

          {/* Hero Section Skeleton */}
          <div className="text-center mb-16">
            <div className="h-6 w-48 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-6 animate-pulse"></div>
            <div className="h-12 w-96 bg-gray-200 dark:bg-gray-700 rounded mx-auto mb-6 animate-pulse"></div>
            <div className="h-6 w-full max-w-3xl bg-gray-200 dark:bg-gray-700 rounded mx-auto mb-4 animate-pulse"></div>
            <div className="h-6 w-2/3 bg-gray-200 dark:bg-gray-700 rounded mx-auto mb-8 animate-pulse"></div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="h-12 w-40 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
              <div className="h-12 w-32 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
            </div>
          </div>

          {/* Stats Section Skeleton */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="glass-card p-6 text-center">
                <div className="h-12 w-12 bg-gray-200 dark:bg-gray-700 rounded-lg mx-auto mb-3 animate-pulse"></div>
                <div className="h-8 w-16 bg-gray-200 dark:bg-gray-700 rounded mx-auto mb-2 animate-pulse"></div>
                <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded mx-auto animate-pulse"></div>
              </div>
            ))}
          </div>

          {/* Signal Types Section Skeleton */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <div className="h-10 w-64 bg-gray-200 dark:bg-gray-700 rounded mx-auto mb-4 animate-pulse"></div>
              <div className="h-6 w-full max-w-2xl bg-gray-200 dark:bg-gray-700 rounded mx-auto animate-pulse"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="glass-card p-6">
                  <div className="flex items-center mb-4">
                    <div className="h-12 w-12 bg-gray-200 dark:bg-gray-700 rounded-lg mr-4 animate-pulse"></div>
                    <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                  </div>
                  <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded mb-4 animate-pulse"></div>
                  <div className="space-y-3">
                    {[...Array(4)].map((_, j) => (
                      <div key={j} className="flex items-center">
                        <div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded mr-3 animate-pulse"></div>
                        <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Section Skeleton */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <div className="h-10 w-48 bg-gray-200 dark:bg-gray-700 rounded mx-auto mb-4 animate-pulse"></div>
              <div className="h-6 w-full max-w-2xl bg-gray-200 dark:bg-gray-700 rounded mx-auto animate-pulse"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="glass-card p-6">
                  <div className="text-center mb-6">
                    <div className="h-8 w-24 bg-gray-200 dark:bg-gray-700 rounded mx-auto mb-4 animate-pulse"></div>
                    <div className="h-12 w-20 bg-gray-200 dark:bg-gray-700 rounded mx-auto mb-2 animate-pulse"></div>
                    <div className="h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded mx-auto animate-pulse"></div>
                  </div>
                  <div className="space-y-3 mb-6">
                    {[...Array(5)].map((_, j) => (
                      <div key={j} className="flex items-center">
                        <div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded mr-3 animate-pulse"></div>
                        <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                      </div>
                    ))}
                  </div>
                  <div className="h-10 w-full bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </FluidContainer>
    </div>
  )
}
