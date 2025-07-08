import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Skeleton */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <Skeleton className="h-8 w-64 mb-2 bg-gray-700" />
            <Skeleton className="h-4 w-96 bg-gray-700" />
          </div>
          <div className="flex items-center gap-4">
            <Skeleton className="h-6 w-24 bg-gray-700" />
            <Skeleton className="h-9 w-20 bg-gray-700" />
          </div>
        </div>

        {/* Tabs Skeleton */}
        <div className="space-y-6">
          <Skeleton className="h-10 w-full bg-gray-700" />

          {/* Content Skeleton */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <Skeleton className="h-6 w-32 bg-gray-700" />
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="space-y-2">
                    <Skeleton className="h-4 w-20 bg-gray-700" />
                    <Skeleton className="h-10 w-full bg-gray-700" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Cards Grid Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-6 w-24 bg-gray-700" />
                    <Skeleton className="h-6 w-16 bg-gray-700" />
                  </div>
                  <Skeleton className="h-4 w-32 bg-gray-700" />
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    {Array.from({ length: 4 }).map((_, j) => (
                      <div key={j}>
                        <Skeleton className="h-3 w-16 mb-1 bg-gray-700" />
                        <Skeleton className="h-5 w-20 bg-gray-700" />
                      </div>
                    ))}
                  </div>
                  <Skeleton className="h-2 w-full bg-gray-700" />
                  <div className="flex gap-2">
                    <Skeleton className="h-8 flex-1 bg-gray-700" />
                    <Skeleton className="h-8 flex-1 bg-gray-700" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
