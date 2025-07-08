import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Shield, Zap, Globe, BarChart3, Users, Rocket, Target } from "lucide-react"

export function FeaturesGrid() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analytics",
      description:
        "Advanced machine learning algorithms analyze market patterns and predict trends with unprecedented accuracy.",
      badge: "AI",
      color: "cyan",
    },
    {
      icon: Shield,
      title: "Quantum Security",
      description:
        "Military-grade encryption and quantum-resistant security protocols protect your investments and data.",
      badge: "Security",
      color: "green",
    },
    {
      icon: Zap,
      title: "Real-Time Execution",
      description:
        "Execute trades in microseconds with our high-frequency trading infrastructure and direct market access.",
      badge: "Speed",
      color: "yellow",
    },
    {
      icon: Globe,
      title: "Global Markets",
      description: "Access to 50+ international markets, cryptocurrencies, forex, commodities, and emerging assets.",
      badge: "Global",
      color: "blue",
    },
    {
      icon: BarChart3,
      title: "Advanced Charting",
      description: "Professional-grade charting tools with 200+ technical indicators and custom strategy builders.",
      badge: "Analytics",
      color: "purple",
    },
    {
      icon: Users,
      title: "Social Trading",
      description: "Follow top performers, copy successful strategies, and share insights with our trading community.",
      badge: "Social",
      color: "pink",
    },
    {
      icon: Rocket,
      title: "Portfolio Optimization",
      description: "AI-driven portfolio rebalancing and risk management to maximize returns while minimizing exposure.",
      badge: "Optimization",
      color: "orange",
    },
    {
      icon: Target,
      title: "Precision Targeting",
      description: "Identify high-probability trading opportunities with our proprietary market scanning algorithms.",
      badge: "Targeting",
      color: "red",
    },
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      cyan: "border-cyan-500/20 hover:border-cyan-500/40 bg-cyan-500/5",
      green: "border-green-500/20 hover:border-green-500/40 bg-green-500/5",
      yellow: "border-yellow-500/20 hover:border-yellow-500/40 bg-yellow-500/5",
      blue: "border-blue-500/20 hover:border-blue-500/40 bg-blue-500/5",
      purple: "border-purple-500/20 hover:border-purple-500/40 bg-purple-500/5",
      pink: "border-pink-500/20 hover:border-pink-500/40 bg-pink-500/5",
      orange: "border-orange-500/20 hover:border-orange-500/40 bg-orange-500/5",
      red: "border-red-500/20 hover:border-red-500/40 bg-red-500/5",
    }
    return colors[color as keyof typeof colors] || colors.cyan
  }

  const getBadgeClasses = (color: string) => {
    const colors = {
      cyan: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
      green: "bg-green-500/20 text-green-400 border-green-500/30",
      yellow: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
      blue: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      purple: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      pink: "bg-pink-500/20 text-pink-400 border-pink-500/30",
      orange: "bg-orange-500/20 text-orange-400 border-orange-500/30",
      red: "bg-red-500/20 text-red-400 border-red-500/30",
    }
    return colors[color as keyof typeof colors] || colors.cyan
  }

  const getIconClasses = (color: string) => {
    const colors = {
      cyan: "text-cyan-400",
      green: "text-green-400",
      yellow: "text-yellow-400",
      blue: "text-blue-400",
      purple: "text-purple-400",
      pink: "text-pink-400",
      orange: "text-orange-400",
      red: "text-red-400",
    }
    return colors[color as keyof typeof colors] || colors.cyan
  }

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Next-Generation Trading Platform</h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Experience the future of investing with our cutting-edge technology stack designed for professional traders
            and institutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`backdrop-blur-xl transition-all duration-300 hover:scale-105 ${getColorClasses(feature.color)}`}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <feature.icon className={`w-8 h-8 ${getIconClasses(feature.color)}`} />
                  <Badge className={getBadgeClasses(feature.color)}>{feature.badge}</Badge>
                </div>
                <h3 className="text-white font-semibold text-lg mb-3">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
