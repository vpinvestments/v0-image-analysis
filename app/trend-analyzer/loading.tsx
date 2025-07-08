export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-8">
        <div className="animate-pulse space-y-6">
          {/* Header skeleton */}
          <div className="h-8 bg-gray-700 rounded w-1/3"></div>
          <div className="h-4 bg-gray-700 rounded w-1/2"></div>

          {/* Controls skeleton */}
          <div className="bg-gray-800 rounded-lg p-6">
            <div className="grid grid-cols-4 gap-4">
              <div className="h-10 bg-gray-700 rounded"></div>
              <div className="h-10 bg-gray-700 rounded"></div>
              <div className="h-10 bg-gray-700 rounded"></div>
              <div className="h-10 bg-gray-700 rounded"></div>
            </div>
          </div>

          {/* Tabs skeleton */}
          <div className="space-y-4">
            <div className="flex space-x-4">
              <div className="h-10 bg-gray-700 rounded w-32"></div>
              <div className="h-10 bg-gray-700 rounded w-32"></div>
              <div className="h-10 bg-gray-700 rounded w-32"></div>
              <div className="h-10 bg-gray-700 rounded w-32"></div>
            </div>

            {/* Content skeleton */}
            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-2 bg-gray-800 rounded-lg p-6">
                <div className="space-y-4">
                  <div className="h-6 bg-gray-700 rounded w-1/4"></div>
                  <div className="h-32 bg-gray-700 rounded"></div>
                  <div className="h-32 bg-gray-700 rounded"></div>
                  <div className="h-32 bg-gray-700 rounded"></div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-gray-800 rounded-lg p-6">
                  <div className="h-6 bg-gray-700 rounded w-1/2 mb-4"></div>
                  <div className="space-y-3">
                    <div className="h-4 bg-gray-700 rounded"></div>
                    <div className="h-4 bg-gray-700 rounded"></div>
                    <div className="h-4 bg-gray-700 rounded"></div>
                  </div>
                </div>
                <div className="bg-gray-800 rounded-lg p-6">
                  <div className="h-6 bg-gray-700 rounded w-1/2 mb-4"></div>
                  <div className="space-y-3">
                    <div className="h-4 bg-gray-700 rounded"></div>
                    <div className="h-4 bg-gray-700 rounded"></div>
                    <div className="h-4 bg-gray-700 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
