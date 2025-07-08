import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import {
  Video,
  FileText,
  Download,
  Play,
  Clock,
  Users,
  Star,
  TrendingUp,
  Brain,
  Target,
  Shield,
  Zap,
  BarChart3,
} from "lucide-react"

export default function ResourcesPage() {
  const categories = [
    {
      icon: Brain,
      title: "AI & Machine Learning",
      count: 45,
      color: "cyan",
    },
    {
      icon: BarChart3,
      title: "Technical Analysis",
      count: 67,
      color: "blue",
    },
    {
      icon: Target,
      title: "Trading Strategies",
      count: 89,
      color: "green",
    },
    {
      icon: Shield,
      title: "Risk Management",
      count: 34,
      color: "red",
    },
    {
      icon: TrendingUp,
      title: "Market Analysis",
      count: 56,
      color: "purple",
    },
    {
      icon: Zap,
      title: "Quick Start Guides",
      count: 23,
      color: "yellow",
    },
  ]

  const featuredResources = [
    {
      type: "Video Course",
      title: "Complete AI Trading Masterclass",
      description: "Learn how to build and deploy AI-powered trading strategies from scratch.",
      duration: "12 hours",
      level: "Intermediate",
      rating: 4.9,
      students: 15420,
      thumbnail: "/placeholder.svg?height=200&width=300",
      badge: "Bestseller",
      color: "cyan",
    },
    {
      type: "eBook",
      title: "Quantum Finance: The Future of Trading",
      description: "Explore cutting-edge quantum computing applications in financial markets.",
      pages: 245,
      level: "Advanced",
      rating: 4.8,
      downloads: 8930,
      thumbnail: "/placeholder.svg?height=200&width=300",
      badge: "New",
      color: "purple",
    },
    {
      type: "Research Paper",
      title: "Deep Learning for Market Prediction",
      description: "Academic research on neural networks for financial forecasting.",
      pages: 32,
      level: "Expert",
      rating: 4.7,
      citations: 156,
      thumbnail: "/placeholder.svg?height=200&width=300",
      badge: "Peer Reviewed",
      color: "green",
    },
  ]

  const tutorials = [
    {
      title: "Setting Up Your First AI Strategy",
      duration: "15 min",
      views: "45K",
      level: "Beginner",
    },
    {
      title: "Advanced Portfolio Optimization",
      duration: "28 min",
      views: "32K",
      level: "Advanced",
    },
    {
      title: "Risk Management Fundamentals",
      duration: "22 min",
      views: "67K",
      level: "Intermediate",
    },
    {
      title: "Market Sentiment Analysis",
      duration: "35 min",
      views: "28K",
      level: "Advanced",
    },
  ]

  const tools = [
    {
      name: "Strategy Backtester",
      description: "Test your trading strategies against historical data",
      downloads: "12.5K",
      rating: 4.8,
    },
    {
      name: "Risk Calculator",
      description: "Calculate position sizes and risk metrics",
      downloads: "8.9K",
      rating: 4.9,
    },
    {
      name: "Market Scanner",
      description: "Scan markets for trading opportunities",
      downloads: "15.2K",
      rating: 4.7,
    },
    {
      name: "Portfolio Analyzer",
      description: "Analyze and optimize your portfolio allocation",
      downloads: "6.7K",
      rating: 4.8,
    },
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      cyan: "border-cyan-500/20 hover:border-cyan-500/40 bg-cyan-500/5",
      blue: "border-blue-500/20 hover:border-blue-500/40 bg-blue-500/5",
      green: "border-green-500/20 hover:border-green-500/40 bg-green-500/5",
      red: "border-red-500/20 hover:border-red-500/40 bg-red-500/5",
      purple: "border-purple-500/20 hover:border-purple-500/40 bg-purple-500/5",
      yellow: "border-yellow-500/20 hover:border-yellow-500/40 bg-yellow-500/5",
    }
    return colors[color as keyof typeof colors] || colors.cyan
  }

  const getBadgeClasses = (color: string) => {
    const colors = {
      cyan: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
      purple: "bg-purple-500/20 text-purple-400 border-purple-500/30",
      green: "bg-green-500/20 text-green-400 border-green-500/30",
    }
    return colors[color as keyof typeof colors] || colors.cyan
  }

  const getIconClasses = (color: string) => {
    const colors = {
      cyan: "text-cyan-400",
      blue: "text-blue-400",
      green: "text-green-400",
      red: "text-red-400",
      purple: "text-purple-400",
      yellow: "text-yellow-400",
    }
    return colors[color as keyof typeof colors] || colors.cyan
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

      <Navigation />

      <main className="relative py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Learning Resources</h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Comprehensive educational materials to master AI-powered trading and investment strategies
            </p>
          </div>

          {/* Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {categories.map((category, index) => (
              <Card
                key={index}
                className={`backdrop-blur-xl transition-all duration-300 hover:scale-105 cursor-pointer ${getColorClasses(category.color)}`}
              >
                <CardContent className="p-6 text-center">
                  <category.icon className={`w-12 h-12 mx-auto mb-4 ${getIconClasses(category.color)}`} />
                  <h3 className="text-white font-semibold text-lg mb-2">{category.title}</h3>
                  <p className="text-slate-400">{category.count} resources</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Featured Resources */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Featured Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredResources.map((resource, index) => (
                <Card
                  key={index}
                  className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50 hover:border-cyan-500/30 transition-all duration-300"
                >
                  <div className="relative">
                    <img
                      src={resource.thumbnail || "/placeholder.svg"}
                      alt={resource.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <Badge className={`absolute top-4 right-4 ${getBadgeClasses(resource.color)}`}>
                      {resource.badge}
                    </Badge>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent rounded-t-lg" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <Badge variant="secondary" className="bg-slate-800/80 text-slate-200">
                        {resource.type}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-white font-bold text-lg mb-2">{resource.title}</h3>
                    <p className="text-slate-300 text-sm mb-4">{resource.description}</p>
                    <div className="flex items-center justify-between text-sm text-slate-400 mb-4">
                      <div className="flex items-center space-x-4">
                        {resource.duration && (
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {resource.duration}
                          </div>
                        )}
                        {resource.pages && (
                          <div className="flex items-center">
                            <FileText className="w-4 h-4 mr-1" />
                            {resource.pages} pages
                          </div>
                        )}
                      </div>
                      <Badge variant="outline" className="border-slate-600 text-slate-400">
                        {resource.level}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 mr-1" />
                        <span className="text-white font-semibold">{resource.rating}</span>
                      </div>
                      <div className="flex items-center text-slate-400 text-sm">
                        <Users className="w-4 h-4 mr-1" />
                        {resource.students || resource.downloads || resource.citations}
                        {resource.students && " students"}
                        {resource.downloads && " downloads"}
                        {resource.citations && " citations"}
                      </div>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white">
                      {resource.type === "Video Course" && <Play className="w-4 h-4 mr-2" />}
                      {resource.type === "eBook" && <Download className="w-4 h-4 mr-2" />}
                      {resource.type === "Research Paper" && <FileText className="w-4 h-4 mr-2" />}
                      Access Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Video Tutorials */}
            <div className="lg:col-span-2">
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Video className="w-5 h-5 mr-2 text-red-400" />
                    Video Tutorials
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {tutorials.map((tutorial, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-4 p-4 bg-slate-800/30 rounded-lg hover:bg-slate-800/50 transition-colors cursor-pointer"
                      >
                        <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
                          <Play className="w-6 h-6 text-red-400" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-white font-semibold">{tutorial.title}</h3>
                          <div className="flex items-center space-x-4 text-sm text-slate-400">
                            <span>{tutorial.duration}</span>
                            <span>{tutorial.views} views</span>
                            <Badge variant="outline" className="border-slate-600 text-slate-400 text-xs">
                              {tutorial.level}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-6 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white">
                    View All Tutorials
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Tools & Downloads */}
            <div>
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Download className="w-5 h-5 mr-2 text-green-400" />
                    Free Tools
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {tools.map((tool, index) => (
                      <div key={index} className="p-4 bg-slate-800/30 rounded-lg">
                        <h3 className="text-white font-semibold mb-2">{tool.name}</h3>
                        <p className="text-slate-400 text-sm mb-3">{tool.description}</p>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center text-slate-400">
                            <Download className="w-4 h-4 mr-1" />
                            {tool.downloads}
                          </div>
                          <div className="flex items-center">
                            <Star className="w-4 h-4 text-yellow-400 mr-1" />
                            <span className="text-white">{tool.rating}</span>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          className="w-full mt-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                        >
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
