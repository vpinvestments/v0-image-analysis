import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { FluidContainer } from "@/components/fluid-container"

export default function CryptoNewsLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="animate-pulse">
        {/* Hero Section Skeleton */}
        <div className="bg-gradient-to-r from-blue-600 to-green-600 h-64">
          <FluidContainer>
            <div className="py-16 text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-6"></div>
              <div className="h-8 bg-white/20 rounded w-64 mx-auto mb-4"></div>
              <div className="h-6 bg-white/20 rounded w-96 mx-auto mb-8"></div>
              <div className="flex justify-center gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-8 bg-white/20 rounded-full w-32"></div>
                ))}
              </div>
            </div>
          </FluidContainer>
        </div>

        <FluidContainer>
          <div className="py-12">
            {/* Search and Filter Skeleton */}
            <div className="mb-8">
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1 h-12 bg-gray-200 rounded-lg"></div>
                <div className="h-12 bg-gray-200 rounded w-32"></div>
              </div>
              <div className="flex flex-wrap gap-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="h-10 bg-gray-200 rounded-full w-24"></div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Main Content Skeleton */}
              <div className="lg:col-span-3">
                <div className="flex items-center justify-between mb-6">
                  <div className="h-8 bg-gray-200 rounded w-48"></div>
                  <div className="h-6 bg-gray-200 rounded w-24"></div>
                </div>

                <div className="space-y-6">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                      <div className="md:flex">
                        <div className="md:w-1/3">
                          <div className="w-full h-48 md:h-full bg-gray-200"></div>
                        </div>
                        <div className="md:w-2/3 p-6">
                          <div className="flex gap-3 mb-3">
                            <div className="h-6 bg-gray-200 rounded-full w-20"></div>
                            <div className="h-6 bg-gray-200 rounded-full w-16"></div>
                          </div>
                          <div className="h-6 bg-gray-200 rounded w-full mb-3"></div>
                          <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                          <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
                          <div className="flex gap-2 mb-4">
                            {[1, 2, 3].map((j) => (
                              <div key={j} className="h-6 bg-gray-200 rounded w-16"></div>
                            ))}
                          </div>
                          <div className="flex justify-between">
                            <div className="flex gap-4">
                              <div className="h-4 bg-gray-200 rounded w-20"></div>
                              <div className="h-4 bg-gray-200 rounded w-16"></div>
                              <div className="h-4 bg-gray-200 rounded w-20"></div>
                            </div>
                            <div className="h-4 bg-gray-200 rounded w-24"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sidebar Skeleton */}
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex gap-3">
                        <div className="w-6 h-6 bg-gray-200 rounded-full flex-shrink-0"></div>
                        <div className="flex-1">
                          <div className="h-4 bg-gray-200 rounded w-full mb-1"></div>
                          <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
                  <div className="space-y-3">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="flex justify-between">
                        <div className="h-4 bg-gray-200 rounded w-20"></div>
                        <div className="h-4 bg-gray-200 rounded w-16"></div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-200 rounded-xl h-48"></div>
              </div>
            </div>
          </div>
        </FluidContainer>
      </div>

      <Footer />
    </div>
  )
}
