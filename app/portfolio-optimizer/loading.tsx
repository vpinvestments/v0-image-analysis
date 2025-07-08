import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Skeleton */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Skeleton className="h-10 w-32 bg-gray-800" />
            <div>
              <Skeleton className="h-8 w-64 bg-gray-800 mb-2" />
              <Skeleton className="h-4 w-96 bg-gray-800" />
            </div>
          </div>
          <Skeleton className="h-10 w-40 bg-gray-800" />
        </div>

        {/* Tabs Skeleton */}
        <div className="space-y-6">
          <Skeleton className="h-12 w-full bg-gray-800" />

          {/* Content Cards Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <Card key={i} className="bg-gray-900 border-gray-800">
                <CardContent className="p-6">
                  <Skeleton className="h-4 w-20 bg-gray-800 mb-2" />
                  <Skeleton className="h-8 w-24 bg-gray-800 mb-4" />
                  <Skeleton className="h-8 w-8 bg-gray-800 rounded-full" />
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Content Skeleton */}
          <Card className="bg-gray-900 border-gray-800">
            <CardContent className="p-6">
              <Skeleton className="h-6 w-48 bg-gray-800 mb-4" />
              <div className="space-y-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
                    <div className="flex items-center gap-4">
                      <Skeleton className="h-10 w-10 bg-gray-700 rounded-full" />
                      <div>
                        <Skeleton className="h-4 w-24 bg-gray-700 mb-2" />
                        <Skeleton className="h-3 w-16 bg-gray-700" />
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <Skeleton className="h-4 w-20 bg-gray-700" />
                      <Skeleton className="h-4 w-16 bg-gray-700" />
                      <Skeleton className="h-2 w-32 bg-gray-700" />
                      <Skeleton className="h-6 w-16 bg-gray-700 rounded-full" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
