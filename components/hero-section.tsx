import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Play, TrendingUp, Zap, Brain } from "lucide-react"

export function HeroSection() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-6xl mx-auto text-center relative">
        <Badge className="mb-6 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border-cyan-500/30 px-4 py-2">
          <Brain className="w-4 h-4 mr-2" />
          AI-Powered Investment Platform
        </Badge>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Let's Make Your
          <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent block">
            Money Work Smarter
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
          Hey there! 👋 Ready to supercharge your investments? Our AI does the heavy lifting while you enjoy the
          results. No complex jargon, just smart trading made simple.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-4 text-lg group hover:scale-105 transition-all duration-300"
          >
            <span className="mr-2">🚀</span>
            Let's Get Started
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 px-8 py-4 text-lg group bg-transparent hover:scale-105 transition-all duration-300"
          >
            <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
            See How It Works
          </Button>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-slate-900/50 backdrop-blur-xl border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500/40 transition-all duration-300 hover:scale-105">
            <TrendingUp className="w-8 h-8 text-cyan-400 mb-4 mx-auto" />
            <h3 className="text-white font-semibold mb-2">Smart AI Assistant</h3>
            <p className="text-slate-400 text-sm">Your personal trading buddy that never sleeps 🤖</p>
          </div>
          <div className="bg-slate-900/50 backdrop-blur-xl border border-blue-500/20 rounded-xl p-6 hover:border-blue-500/40 transition-all duration-300 hover:scale-105">
            <Zap className="w-8 h-8 text-blue-400 mb-4 mx-auto" />
            <h3 className="text-white font-semibold mb-2">Lightning Quick</h3>
            <p className="text-slate-400 text-sm">Faster than you can say "buy low, sell high" ⚡</p>
          </div>
          <div className="bg-slate-900/50 backdrop-blur-xl border border-purple-500/20 rounded-xl p-6 hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
            <Brain className="w-8 h-8 text-purple-400 mb-4 mx-auto" />
            <h3 className="text-white font-semibold mb-2">Crazy Accurate</h3>
            <p className="text-slate-400 text-sm">94% success rate - pretty impressive, right? 🎯</p>
          </div>
        </div>
      </div>
    </section>
  )
}
