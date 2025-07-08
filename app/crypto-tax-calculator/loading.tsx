import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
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
          <div className="flex items-center gap-4">
            <Skeleton className="h-10 w-24 bg-gray-800" />
            <Skeleton className="h-6 w-20 bg-gray-800" />
          </div>
        </div>

        {/* Tabs Skeleton */}
        <div className="space-y-6">
          <Skeleton className="h-12 w-full bg-gray-800" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <Skeleton className="h-6 w-48 bg-gray-700" />
                </CardHeader>
                <CardContent className="space-y-4">
                  <Skeleton className="h-32 w-full bg-gray-700" />
                  <Skeleton className="h-10 w-full bg-gray-700" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
