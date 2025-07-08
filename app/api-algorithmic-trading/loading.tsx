import { Loader2 } from "lucide-react"

export default function Loading() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-50">
      <div className="flex-1 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 animate-spin text-cyan-500" />
          <h2 className="text-xl font-medium">Loading API Trading Platform...</h2>
          <p className="text-slate-400">Setting up your algorithmic trading dashboard</p>
        </div>
      </div>
    </div>
  )
}
