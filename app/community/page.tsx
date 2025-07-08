import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Navigation } from "@/components/navigation"
import {
  Users,
  MessageSquare,
  TrendingUp,
  Star,
  Trophy,
  Calendar,
  BookOpen,
  Video,
  Award,
  Target,
  Brain,
} from "lucide-react"

export default function CommunityPage() {
  const forumTopics = [
    {
      title: "AI Trading Strategies Discussion",
      author: "QuantTrader_Pro",
      replies: 234,
      views: "12.5K",
      lastActivity: "2 hours ago",
      badge: "Hot",
      color: "red",
    },
    {
      title: "Market Analysis: Tech Stocks Q4 2024",
      author: "MarketGuru",
      replies: 156,
      views: "8.9K",
      lastActivity: "4 hours ago",
      badge: "Trending",
      color: "cyan",
    },
    {
      title: "Risk Management Best Practices",
      author: "RiskMaster",
      replies: 89,
      views: "5.2K",
      lastActivity: "6 hours ago",
      badge: "Educational",
      color: "green",
    },
    {
      title: "Crypto vs Traditional Assets",
      author: "CryptoAnalyst",
      replies: 312,
      views: "18.7K",
      lastActivity: "1 day ago",
      badge: "Debate",
      color: "purple",
    },
  ]

  const topTraders = [
    {
      name: "Alexandra Chen",
      username: "@alextrader",
      avatar: "/placeholder.svg?height=40&width=40",
      rank: 1,
      returns: "+247.8%",
      followers: "15.2K",
      badge: "Diamond",
    },
    {
      name: "Marcus Johnson",
      username: "@quantking",
      avatar: "/placeholder.svg?height=40&width=40",
      rank: 2,
      returns: "+198.5%",
      followers: "12.8K",
      badge: "Platinum",
    },
    {
      name: "Sarah Williams",
      username: "@aitrader",
      avatar: "/placeholder.svg?height=40&width=40",
      rank: 3,
      returns: "+176.2%",
      followers: "9.4K",
      badge: "Gold",
    },
  ]

  const events = [
    {
      title: "AI Trading Masterclass",
      date: "Dec 15, 2024",
      time: "2:00 PM EST",
      type: "Webinar",
      attendees: 1247,
      speaker: "Dr. Emily Watson",
    },
    {
      title: "Market Outlook 2025",
      date: "Dec 20, 2024",
      time: "11:00 AM EST",
      type: "Live Stream",
      attendees: 892,
      speaker: "Marcus Rodriguez",
    },
    {
      title: "Portfolio Optimization Workshop",
      date: "Dec 22, 2024",
      time: "3:00 PM EST",
      type: "Workshop",
      attendees: 456,
      speaker: "Sarah Chen",
    },
  ]

  const getBadgeClasses = (color: string) => {
    const colors = {
      red: "bg-red-500/20 text-red-400 border-red-500/30",
      cyan: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
      green: "bg-green-500/20 text-green-400 border-green-500/30",
      purple: "bg-purple-500/20 text-purple-400 border-purple-500/30",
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
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Trading Community</h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Connect with fellow traders, share strategies, and learn from the best in the industry
            </p>
          </div>

          {/* Community Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
              <CardContent className="p-6 text-center">
                <Users className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">150K+</div>
                <div className="text-slate-400 text-sm">Active Members</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
              <CardContent className="p-6 text-center">
                <MessageSquare className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">2.3M+</div>
                <div className="text-slate-400 text-sm">Forum Posts</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
              <CardContent className="p-6 text-center">
                <TrendingUp className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">$2.4B+</div>
                <div className="text-slate-400 text-sm">Community AUM</div>
              </CardContent>
            </Card>
            <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
              <CardContent className="p-6 text-center">
                <Star className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">4.9/5</div>
                <div className="text-slate-400 text-sm">Community Rating</div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Forum Topics */}
            <div className="lg:col-span-2">
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50 mb-8">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <MessageSquare className="w-5 h-5 mr-2 text-cyan-400" />
                    Popular Discussions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {forumTopics.map((topic, index) => (
                      <div
                        key={index}
                        className="p-4 bg-slate-800/30 rounded-lg hover:bg-slate-800/50 transition-colors cursor-pointer"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-white font-semibold text-lg">{topic.title}</h3>
                          <Badge className={getBadgeClasses(topic.color)}>{topic.badge}</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm text-slate-400">
                          <div className="flex items-center space-x-4">
                            <span>By {topic.author}</span>
                            <span>{topic.replies} replies</span>
                            <span>{topic.views} views</span>
                          </div>
                          <span>{topic.lastActivity}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-6 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white">
                    View All Discussions
                  </Button>
                </CardContent>
              </Card>

              {/* Upcoming Events */}
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-purple-400" />
                    Upcoming Events
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {events.map((event, index) => (
                      <div key={index} className="p-4 bg-slate-800/30 rounded-lg">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-white font-semibold">{event.title}</h3>
                            <p className="text-slate-400 text-sm">Speaker: {event.speaker}</p>
                          </div>
                          <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">{event.type}</Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm text-slate-400">
                          <div className="flex items-center space-x-4">
                            <span>{event.date}</span>
                            <span>{event.time}</span>
                          </div>
                          <span>{event.attendees} registered</span>
                        </div>
                        <Button
                          size="sm"
                          className="mt-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                        >
                          Register Now
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Top Traders */}
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Trophy className="w-5 h-5 mr-2 text-yellow-400" />
                    Top Performers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topTraders.map((trader, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-slate-800/30 rounded-lg">
                        <div className="flex items-center space-x-3 flex-1">
                          <div className="text-yellow-400 font-bold">#{trader.rank}</div>
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={trader.avatar || "/placeholder.svg"} alt={trader.name} />
                            <AvatarFallback>
                              {trader.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="text-white font-semibold text-sm">{trader.name}</div>
                            <div className="text-slate-400 text-xs">{trader.username}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-green-400 font-semibold text-sm">{trader.returns}</div>
                          <div className="text-slate-400 text-xs">{trader.followers} followers</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-4 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white">
                    View Leaderboard
                  </Button>
                </CardContent>
              </Card>

              {/* Learning Resources */}
              <Card className="bg-slate-900/50 backdrop-blur-xl border-slate-700/50">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <BookOpen className="w-5 h-5 mr-2 text-green-400" />
                    Learning Hub
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-3 bg-slate-800/30 rounded-lg cursor-pointer hover:bg-slate-800/50 transition-colors">
                      <Video className="w-5 h-5 text-blue-400" />
                      <div>
                        <div className="text-white text-sm font-semibold">Video Tutorials</div>
                        <div className="text-slate-400 text-xs">150+ hours of content</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-slate-800/30 rounded-lg cursor-pointer hover:bg-slate-800/50 transition-colors">
                      <Brain className="w-5 h-5 text-purple-400" />
                      <div>
                        <div className="text-white text-sm font-semibold">AI Trading Course</div>
                        <div className="text-slate-400 text-xs">Master AI strategies</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-slate-800/30 rounded-lg cursor-pointer hover:bg-slate-800/50 transition-colors">
                      <Target className="w-5 h-5 text-red-400" />
                      <div>
                        <div className="text-white text-sm font-semibold">Risk Management</div>
                        <div className="text-slate-400 text-xs">Protect your capital</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Join Community CTA */}
              <Card className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-xl border-cyan-500/30">
                <CardContent className="p-6 text-center">
                  <Award className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
                  <h3 className="text-white font-bold text-lg mb-2">Join Our Elite Community</h3>
                  <p className="text-slate-300 text-sm mb-4">
                    Get exclusive access to premium strategies and connect with top traders.
                  </p>
                  <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white">
                    Become a Member
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
