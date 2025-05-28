import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { FluidContainer } from "@/components/fluid-container"
import { Star, Clock, BarChart2, TrendingUp, AlertTriangle } from "lucide-react"

export default function Loading() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white py-16 md:py-24 relative overflow-hidden">
          {/* Abstract background elements */}
          <div className="absolute inset-0 overflow-hidden opacity-20">
            <div className="absolute top-0 left-0 w-full h-full">
              <svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="b" gradientTransform="rotate(45 0.5 0.5)">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,1000 C200,800 350,50 500,100 C650,150 700,300 800,400 C900,500 1000,600 1000,1000 Z"
                  fill="url(#b)"
                />
              </svg>
            </div>
          </div>

          <FluidContainer className="relative z-10">
            <div className="flex flex-col items-start space-y-6">
              <div className="h-10 w-36 bg-white/20 animate-pulse rounded-full"></div>

              <div className="flex items-center space-x-4">
                <div className="bg-white/20 p-3 rounded-2xl">
                  <Star className="h-8 w-8 text-yellow-300/50" />
                </div>
                <div className="h-12 w-64 bg-white/20 animate-pulse rounded-xl"></div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center md:space-x-6 space-y-4 md:space-y-0">
                <div className="flex items-center space-x-4">
                  <div className="relative h-16 w-16 rounded-full bg-white/20"></div>
                  <div className="space-y-2">
                    <div className="h-8 w-48 bg-white/20 animate-pulse rounded-lg"></div>
                    <div className="h-6 w-32 bg-white/20 animate-pulse rounded-lg"></div>
                  </div>
                </div>

                <div className="h-12 w-px bg-white/20 hidden md:block"></div>

                <div className="h-10 w-64 bg-white/20 animate-pulse rounded-full"></div>
              </div>

              <div className="w-full pt-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-white/10 rounded-xl p-4">
                      <div className="h-4 w-24 bg-white/20 animate-pulse rounded mb-2"></div>
                      <div className="h-6 w-20 bg-white/20 animate-pulse rounded"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FluidContainer>
        </div>

        <FluidContainer className="py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-8">
              {/* TradingView Chart - Moved to top for prominence */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white">
                  <div className="flex items-center">
                    <BarChart2 className="h-5 w-5 mr-2 text-white/70" />
                    <div className="h-6 w-40 bg-white/20 animate-pulse rounded"></div>
                  </div>
                </div>
                <div className="h-[400px] bg-gray-100 animate-pulse"></div>
              </div>

              {/* Technical Analysis */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="flex items-center mb-6">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <BarChart2 className="h-6 w-6 text-blue-600/50" />
                  </div>
                  <div className="h-8 w-48 bg-gray-200 animate-pulse rounded"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Technical Indicators */}
                  <div>
                    <div className="h-6 w-40 bg-gray-200 animate-pulse rounded mb-4"></div>
                    <div className="space-y-4">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="h-16 w-full bg-gray-100 animate-pulse rounded-xl"></div>
                      ))}
                    </div>
                  </div>

                  {/* Chart Patterns */}
                  <div>
                    <div className="h-6 w-40 bg-gray-200 animate-pulse rounded mb-4"></div>
                    <div className="space-y-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="h-24 w-full bg-gray-100 animate-pulse rounded-xl"></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media Metrics */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="flex items-center mb-6">
                  <div className="bg-purple-100 p-2 rounded-lg mr-3">
                    <BarChart2 className="h-6 w-6 text-purple-600/50" />
                  </div>
                  <div className="h-8 w-48 bg-gray-200 animate-pulse rounded"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-32 w-full bg-gray-100 animate-pulse rounded-xl"></div>
                  ))}
                </div>
              </div>

              {/* Catalysts and Risks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <div className="flex items-center mb-6">
                    <div className="bg-green-100 p-2 rounded-lg mr-3">
                      <TrendingUp className="h-6 w-6 text-green-600/50" />
                    </div>
                    <div className="h-8 w-40 bg-gray-200 animate-pulse rounded"></div>
                  </div>
                  <div className="space-y-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="flex items-start">
                        <div className="flex-shrink-0 h-6 w-6 rounded-full bg-green-100 mr-3 mt-0.5"></div>
                        <div className="h-6 w-full bg-gray-100 animate-pulse rounded"></div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <div className="flex items-center mb-6">
                    <div className="bg-amber-100 p-2 rounded-lg mr-3">
                      <AlertTriangle className="h-6 w-6 text-amber-600/50" />
                    </div>
                    <div className="h-8 w-40 bg-gray-200 animate-pulse rounded"></div>
                  </div>
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-start">
                        <div className="flex-shrink-0 h-6 w-6 rounded-full bg-amber-100 mr-3 mt-0.5"></div>
                        <div className="h-6 w-full bg-gray-100 animate-pulse rounded"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Why this gem */}
              <div className="bg-white rounded-2xl shadow-xl p-6 border-t-4 border-blue-600">
                <div className="flex items-center mb-6">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <Star className="h-6 w-6 text-blue-600/50" />
                  </div>
                  <div className="h-8 w-48 bg-gray-200 animate-pulse rounded"></div>
                </div>
                <div className="space-y-4">
                  <div className="h-4 w-full bg-gray-100 animate-pulse rounded"></div>
                  <div className="h-4 w-full bg-gray-100 animate-pulse rounded"></div>
                  <div className="h-4 w-full bg-gray-100 animate-pulse rounded"></div>
                  <div className="h-4 w-3/4 bg-gray-100 animate-pulse rounded"></div>
                </div>
              </div>

              {/* Key metrics */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="flex items-center mb-6">
                  <div className="bg-indigo-100 p-2 rounded-lg mr-3">
                    <BarChart2 className="h-6 w-6 text-indigo-600/50" />
                  </div>
                  <div className="h-8 w-36 bg-gray-200 animate-pulse rounded"></div>
                </div>
                <div className="space-y-5">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-20 w-full bg-gray-100 animate-pulse rounded-xl"></div>
                  ))}
                </div>
              </div>

              {/* Related services */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <div className="flex items-center mb-6">
                  <div className="bg-purple-100 p-2 rounded-lg mr-3">
                    <Clock className="h-6 w-6 text-purple-600/50" />
                  </div>
                  <div className="h-8 w-36 bg-gray-200 animate-pulse rounded"></div>
                </div>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-20 w-full bg-gray-100 animate-pulse rounded-xl"></div>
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
