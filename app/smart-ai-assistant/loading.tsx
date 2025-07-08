import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Navigation } from "@/components/navigation"
import { Brain } from "lucide-react"

export default function SmartAIAssistantLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

      <Navigation />

      <main className="relative py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <Brain className="w-16 h-16 text-purple-400 mr-4" />
              <h1 className="text-4xl md:text-5xl font-bold text-white">Smart AI Assistant</h1>
            </div>
            <Skeleton className="h-6 w-96 mx-auto mb-4 bg-slate-800" />
            <div className="flex items-center justify-center space-x-4">
              <Skeleton className="h-6 w-24 bg-slate-800" />
              <Skeleton className="h-6 w-24 bg-slate-800" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Chat Interface */}
            <div className="lg:col-span-2">
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50 h-[600px] flex flex-col">
                <CardHeader className="border-b border-slate-700/50">
                  <Skeleton className="h-6 w-48 bg-slate-800" />
                </CardHeader>
                <CardContent className="flex-1 flex flex-col p-4">
                  <div className="flex-1 space-y-4">
                    <div className="flex justify-start">
                      <Skeleton className="h-16 w-3/4 bg-slate-800 rounded-lg" />
                    </div>
                    <div className="flex justify-end">
                      <Skeleton className="h-12 w-1/2 bg-slate-800 rounded-lg" />
                    </div>
                    <div className="flex justify-start">
                      <Skeleton className="h-20 w-2/3 bg-slate-800 rounded-lg" />
                    </div>
                  </div>
                  <div className="border-t border-slate-700/50 pt-4">
                    <Skeleton className="h-10 w-full bg-slate-800" />
                  </div>
                </CardContent>
              </Card>

              {/* Quick Questions */}
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50 mt-6">
                <CardHeader>
                  <Skeleton className="h-6 w-32 bg-slate-800" />
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <Skeleton key={i} className="h-12 bg-slate-800" />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardHeader>
                  <Skeleton className="h-6 w-32 bg-slate-800" />
                </CardHeader>
                <CardContent className="space-y-4">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="flex items-start space-x-3">
                      <Skeleton className="w-6 h-6 bg-slate-800" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-24 bg-slate-800" />
                        <Skeleton className="h-3 w-full bg-slate-800" />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
