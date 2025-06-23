import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { FluidContainer } from "@/components/fluid-container"

export default function CountryRegulatoryLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header Skeleton */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16">
        <FluidContainer>
          <div className="max-w-4xl mx-auto">
            <Skeleton className="h-10 w-48 mb-6 bg-white/20" />
            <div className="flex items-center space-x-4 mb-6">
              <Skeleton className="w-16 h-16 rounded-lg bg-white/20" />
              <div className="space-y-2">
                <Skeleton className="h-10 w-64 bg-white/20" />
                <Skeleton className="h-5 w-96 bg-white/20" />
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="text-center space-y-2">
                  <Skeleton className="h-6 w-20 mx-auto bg-white/20" />
                  <Skeleton className="h-4 w-24 mx-auto bg-white/20" />
                </div>
              ))}
            </div>
          </div>
        </FluidContainer>
      </section>

      {/* Content Skeleton */}
      <section className="py-16">
        <FluidContainer>
          <div className="space-y-8">
            {/* Tabs Skeleton */}
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-8 w-24" />
              ))}
            </div>

            {/* Cards Skeleton */}
            <div className="grid gap-6">
              {[...Array(4)].map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <Skeleton className="h-6 w-64" />
                        <Skeleton className="h-4 w-48" />
                      </div>
                      <Skeleton className="h-8 w-24" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-4 w-full mb-3" />
                    <Skeleton className="h-4 w-3/4 mb-4" />
                    <div className="flex flex-wrap gap-2">
                      <Skeleton className="h-5 w-20" />
                      <Skeleton className="h-5 w-24" />
                      <Skeleton className="h-5 w-16" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </FluidContainer>
      </section>
    </div>
  )
}
