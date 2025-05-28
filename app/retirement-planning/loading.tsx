import { FluidContainer } from "@/components/fluid-container"

export default function RetirementPlanningLoading() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <div className="bg-blue-700 text-white text-sm">
        <FluidContainer>
          <div className="flex justify-between items-center py-2">
            <div className="flex items-center space-x-4">
              <span className="text-xl font-bold">VP INVESTMENTS</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <span className="hover:underline">CUSTOMER SERVICE</span>
              <span>|</span>
              <span className="hover:underline">PROFILE</span>
              <span>|</span>
              <span className="hover:underline">Deschide Cont</span>
              <span>|</span>
              <span className="hover:underline">VP ASSISTANT</span>
              <span>|</span>
              <span className="hover:underline">LOG IN</span>
            </div>
          </div>
        </FluidContainer>
      </div>

      {/* Main Navigation */}
      <nav className="text-white shadow-lg" style={{ backgroundColor: "#27ae60" }}>
        <FluidContainer>
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <span className="hover:text-green-200 font-medium">← Back to Planning & Advice</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <span className="hover:text-green-200 font-medium">Home</span>
              <span className="hover:text-green-200 font-medium">Market Analysis</span>
              <span className="hover:text-green-200 font-medium">Products</span>
              <span className="text-green-200 font-medium">Planning & Advice</span>
            </div>
          </div>
        </FluidContainer>
      </nav>

      {/* Loading Content */}
      <div className="py-20">
        <FluidContainer>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="h-12 bg-gray-200 rounded-lg mb-4 animate-pulse"></div>
              <div className="h-6 bg-gray-200 rounded-lg mb-2 animate-pulse"></div>
              <div className="h-6 bg-gray-200 rounded-lg animate-pulse"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="h-8 bg-gray-200 rounded-lg animate-pulse"></div>
                <div className="space-y-4">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="space-y-2">
                      <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                      <div className="h-10 bg-gray-200 rounded-lg animate-pulse"></div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="h-8 bg-gray-200 rounded-lg animate-pulse"></div>
                <div className="bg-white p-6 rounded-lg shadow-lg">
                  <div className="space-y-4">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="flex justify-between items-center">
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-1/2"></div>
                        <div className="h-6 bg-gray-200 rounded animate-pulse w-1/4"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FluidContainer>
      </div>
    </div>
  )
}
