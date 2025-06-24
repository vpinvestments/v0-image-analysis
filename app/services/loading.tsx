export default function ServicesLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb Skeleton */}
        <div className="flex items-center space-x-2 text-sm mb-8">
          <div className="h-4 w-12 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-4 w-4 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-4 w-12 bg-gray-200 rounded animate-pulse"></div>
        </div>

        {/* Hero Section Skeleton */}
        <div className="text-center mb-12">
          <div className="h-12 w-64 bg-gray-200 rounded mx-auto mb-4 animate-pulse"></div>
          <div className="h-6 w-96 bg-gray-200 rounded mx-auto animate-pulse"></div>
        </div>

        {/* Cards Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl shadow-lg p-8 animate-pulse">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gray-200 rounded-lg mr-4"></div>
                <div className="h-8 w-48 bg-gray-200 rounded"></div>
              </div>
              <div className="space-y-3 mb-6">
                <div className="h-4 w-full bg-gray-200 rounded"></div>
                <div className="h-4 w-3/4 bg-gray-200 rounded"></div>
              </div>
              <div className="space-y-2 mb-6">
                {[...Array(4)].map((_, j) => (
                  <div key={j} className="flex items-center">
                    <div className="w-4 h-4 bg-gray-200 rounded mr-3"></div>
                    <div className="h-4 w-32 bg-gray-200 rounded"></div>
                  </div>
                ))}
              </div>
              <div className="h-10 w-full bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>

        {/* Stats Section Skeleton */}
        <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-2xl p-8 text-center">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i}>
                <div className="h-12 w-24 bg-white/20 rounded mx-auto mb-2 animate-pulse"></div>
                <div className="h-6 w-32 bg-white/20 rounded mx-auto animate-pulse"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
