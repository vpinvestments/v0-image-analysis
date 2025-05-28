import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { FluidContainer } from "@/components/fluid-container"

export default function Loading() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gray-50">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-12 md:py-16">
          <FluidContainer>
            <div className="flex flex-col items-start space-y-4">
              <div className="h-6 w-32 bg-blue-400/30 animate-pulse rounded"></div>
              <div className="h-12 w-3/4 bg-white/20 animate-pulse rounded"></div>
              <div className="h-5 w-64 bg-blue-400/30 animate-pulse rounded"></div>
            </div>
          </FluidContainer>
        </div>

        <FluidContainer className="py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Price overview */}
              <div className="bg-white rounded-xl shadow-md p-6 h-64 animate-pulse">
                <div className="h-8 w-48 bg-gray-200 rounded mb-6"></div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="h-5 w-24 bg-gray-200 rounded"></div>
                    <div className="h-8 w-32 bg-gray-200 rounded"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-5 w-24 bg-gray-200 rounded"></div>
                    <div className="h-8 w-32 bg-gray-200 rounded"></div>
                  </div>
                </div>
              </div>

              {/* Analysis */}
              <div className="bg-white rounded-xl shadow-md p-6 h-96 animate-pulse">
                <div className="h-8 w-48 bg-gray-200 rounded mb-6"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="h-6 w-36 bg-gray-200 rounded"></div>
                    <div className="space-y-3">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="space-y-2">
                          <div className="flex justify-between">
                            <div className="h-4 w-32 bg-gray-200 rounded"></div>
                            <div className="h-4 w-12 bg-gray-200 rounded"></div>
                          </div>
                          <div className="h-2 w-full bg-gray-200 rounded-full"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-6 w-36 bg-gray-200 rounded"></div>
                    <div className="space-y-3">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-10 w-full bg-gray-200 rounded"></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Catalysts and Risks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-md p-6 h-64 animate-pulse">
                  <div className="h-8 w-48 bg-gray-200 rounded mb-6"></div>
                  <div className="space-y-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="flex">
                        <div className="h-5 w-5 bg-gray-200 rounded-full mr-3"></div>
                        <div className="h-5 w-full bg-gray-200 rounded"></div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-xl shadow-md p-6 h-64 animate-pulse">
                  <div className="h-8 w-48 bg-gray-200 rounded mb-6"></div>
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex">
                        <div className="h-5 w-5 bg-gray-200 rounded-full mr-3"></div>
                        <div className="h-5 w-full bg-gray-200 rounded"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Why this gem */}
              <div className="bg-white rounded-xl shadow-md p-6 h-80 animate-pulse">
                <div className="h-8 w-48 bg-gray-200 rounded mb-6"></div>
                <div className="space-y-4">
                  <div className="h-4 w-full bg-gray-200 rounded"></div>
                  <div className="h-4 w-full bg-gray-200 rounded"></div>
                  <div className="h-4 w-full bg-gray-200 rounded"></div>
                  <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
                </div>
              </div>

              {/* Key metrics */}
              <div className="bg-white rounded-xl shadow-md p-6 h-64 animate-pulse">
                <div className="h-8 w-36 bg-gray-200 rounded mb-6"></div>
                <div className="space-y-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center">
                      <div className="w-10 h-10 bg-gray-200 rounded-full mr-3"></div>
                      <div>
                        <div className="h-4 w-24 bg-gray-200 rounded mb-2"></div>
                        <div className="h-5 w-16 bg-gray-200 rounded"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related services */}
              <div className="bg-white rounded-xl shadow-md p-6 h-64 animate-pulse">
                <div className="h-8 w-36 bg-gray-200 rounded mb-6"></div>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-16 w-full bg-gray-200 rounded"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FluidContainer>
      </main>
      <Footer />
    </>
  )
}
