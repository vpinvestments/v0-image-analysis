import { Card, CardContent } from "@/components/ui/card"

export function StatsSection() {
  const stats = [
    { value: "$2.4B+", label: "Assets Under Management", change: "+23%" },
    { value: "150K+", label: "Active Traders", change: "+45%" },
    { value: "94.7%", label: "Success Rate", change: "+2.1%" },
    { value: "0.003s", label: "Average Execution Time", change: "-15%" },
  ]

  return (
    <section className="py-16 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="bg-slate-900/30 backdrop-blur-xl border-slate-700/50 hover:border-cyan-500/30 transition-all duration-300"
            >
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-slate-400 text-sm mb-2">{stat.label}</div>
                <div
                  className={`text-xs px-2 py-1 rounded-full inline-block ${
                    stat.change.startsWith("+") ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {stat.change}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
