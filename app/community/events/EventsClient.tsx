"use client"

import { useState, useEffect } from "react"
import { FluidContainer } from "@/components/fluid-container"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, Users, Video, MapPin, Bell, Star, Play, Download, Filter, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

interface Event {
  id: string
  title: string
  description: string
  type: "webinar" | "workshop" | "conference" | "meetup" | "ama"
  status: "upcoming" | "live" | "ended"
  date: string
  time: string
  duration: string
  timezone: string
  attendees: number
  maxAttendees: number
  price: number
  speaker: {
    name: string
    avatar: string
    title: string
    company: string
    bio: string
  }
  topics: string[]
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels"
  language: string
  recording?: {
    available: boolean
    url?: string
    views?: number
  }
  materials?: {
    slides?: string
    resources?: string[]
  }
  category: string
}

export default function EventsClient() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setEvents([
        {
          id: "1",
          title: "Advanced Technical Analysis Masterclass",
          description:
            "Deep dive into advanced chart patterns, indicators, and trading strategies used by professional traders.",
          type: "webinar",
          status: "upcoming",
          date: "2024-01-25",
          time: "18:00",
          duration: "2 hours",
          timezone: "UTC",
          attendees: 234,
          maxAttendees: 500,
          price: 0,
          speaker: {
            name: "Dr. Michael Chen",
            avatar: "/placeholder.svg?height=60&width=60",
            title: "Senior Technical Analyst",
            company: "Goldman Sachs",
            bio: "15+ years experience in technical analysis and quantitative trading strategies.",
          },
          topics: ["Chart Patterns", "Technical Indicators", "Risk Management", "Trading Psychology"],
          level: "Advanced",
          language: "English",
          category: "Technical Analysis",
        },
        {
          id: "2",
          title: "DeFi Yield Farming Strategies Workshop",
          description:
            "Learn how to maximize yields in DeFi protocols while managing risks effectively. Hands-on workshop with live examples.",
          type: "workshop",
          status: "live",
          date: "2024-01-20",
          time: "16:00",
          duration: "3 hours",
          timezone: "UTC",
          attendees: 156,
          maxAttendees: 200,
          price: 25,
          speaker: {
            name: "Sarah Johnson",
            avatar: "/placeholder.svg?height=60&width=60",
            title: "DeFi Strategist",
            company: "Compound Labs",
            bio: "DeFi expert with deep knowledge of yield farming and protocol mechanics.",
          },
          topics: ["Yield Farming", "Liquidity Mining", "Impermanent Loss", "Protocol Analysis"],
          level: "Intermediate",
          language: "English",
          category: "DeFi",
        },
        {
          id: "3",
          title: "Crypto Market Psychology & Behavioral Finance",
          description: "Understanding market psychology, cognitive biases, and how emotions affect trading decisions.",
          type: "webinar",
          status: "upcoming",
          date: "2024-01-28",
          time: "19:00",
          duration: "1.5 hours",
          timezone: "UTC",
          attendees: 89,
          maxAttendees: 300,
          price: 0,
          speaker: {
            name: "Prof. Emma Wilson",
            avatar: "/placeholder.svg?height=60&width=60",
            title: "Behavioral Finance Professor",
            company: "MIT Sloan",
            bio: "Leading researcher in behavioral finance and market psychology.",
          },
          topics: ["Market Psychology", "Cognitive Biases", "Emotional Trading", "Decision Making"],
          level: "All Levels",
          language: "English",
          category: "Psychology",
        },
        {
          id: "4",
          title: "Bitcoin & Ethereum: Fundamental Analysis Deep Dive",
          description:
            "Comprehensive analysis of Bitcoin and Ethereum fundamentals, including network metrics and valuation models.",
          type: "conference",
          status: "ended",
          date: "2024-01-15",
          time: "14:00",
          duration: "4 hours",
          timezone: "UTC",
          attendees: 445,
          maxAttendees: 500,
          price: 50,
          speaker: {
            name: "Alex Rodriguez",
            avatar: "/placeholder.svg?height=60&width=60",
            title: "Crypto Research Director",
            company: "Messari",
            bio: "Expert in on-chain analysis and cryptocurrency fundamentals.",
          },
          topics: ["Bitcoin Analysis", "Ethereum Metrics", "Network Effects", "Valuation Models"],
          level: "Intermediate",
          language: "English",
          recording: {
            available: true,
            url: "#",
            views: 1234,
          },
          materials: {
            slides: "#",
            resources: ["Research Report", "Data Dashboard", "Analysis Tools"],
          },
          category: "Fundamental Analysis",
        },
        {
          id: "5",
          title: "Beginner's Guide to Cryptocurrency Trading",
          description:
            "Perfect introduction for newcomers to crypto trading. Covers basics, safety, and getting started.",
          type: "webinar",
          status: "upcoming",
          date: "2024-01-30",
          time: "17:00",
          duration: "1 hour",
          timezone: "UTC",
          attendees: 67,
          maxAttendees: 150,
          price: 0,
          speaker: {
            name: "Lisa Park",
            avatar: "/placeholder.svg?height=60&width=60",
            title: "Crypto Education Specialist",
            company: "Coinbase",
            bio: "Dedicated to making crypto accessible to everyone through education.",
          },
          topics: ["Crypto Basics", "Exchange Setup", "Security", "First Trade"],
          level: "Beginner",
          language: "English",
          category: "Education",
        },
        {
          id: "6",
          title: "Ask Me Anything: Trading Strategies Q&A",
          description: "Open Q&A session with professional traders. Bring your questions about trading strategies.",
          type: "ama",
          status: "upcoming",
          date: "2024-02-02",
          time: "20:00",
          duration: "1 hour",
          timezone: "UTC",
          attendees: 123,
          maxAttendees: 250,
          price: 0,
          speaker: {
            name: "Trading Panel",
            avatar: "/placeholder.svg?height=60&width=60",
            title: "Professional Traders",
            company: "VP Investments",
            bio: "Panel of experienced traders from various backgrounds and specialties.",
          },
          topics: ["Q&A", "Trading Strategies", "Market Insights", "Career Advice"],
          level: "All Levels",
          language: "English",
          category: "Q&A",
        },
      ])
      setLoading(false)
    }, 1000)
  }, [])

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.topics.some((topic) => topic.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesType = filterType === "all" || event.type === filterType
    const matchesStatus = filterStatus === "all" || event.status === filterStatus

    return matchesSearch && matchesType && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "live":
        return "bg-red-500 animate-pulse"
      case "upcoming":
        return "bg-blue-500"
      case "ended":
        return "bg-gray-500"
      default:
        return "bg-gray-500"
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "webinar":
        return <Video className="h-4 w-4" />
      case "workshop":
        return <Users className="h-4 w-4" />
      case "conference":
        return <MapPin className="h-4 w-4" />
      case "meetup":
        return <Users className="h-4 w-4" />
      case "ama":
        return <Star className="h-4 w-4" />
      default:
        return <Calendar className="h-4 w-4" />
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Beginner":
        return "bg-green-100 text-green-800"
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800"
      case "Advanced":
        return "bg-red-100 text-red-800"
      case "All Levels":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <FluidContainer>
          <div className="py-8">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-96 mb-8"></div>
              <div className="space-y-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="bg-white p-6 rounded-lg shadow-sm">
                    <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FluidContainer>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <FluidContainer>
        <div className="py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Events & Webinars</h1>
            <p className="text-gray-600">
              Join live educational sessions, expert talks, and community events to enhance your trading knowledge
            </p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search events, topics, or speakers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="all">All Types</option>
                <option value="webinar">Webinars</option>
                <option value="workshop">Workshops</option>
                <option value="conference">Conferences</option>
                <option value="ama">AMA Sessions</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm"
              >
                <option value="all">All Status</option>
                <option value="upcoming">Upcoming</option>
                <option value="live">Live Now</option>
                <option value="ended">Past Events</option>
              </select>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {filteredEvents.map((event) => (
                <Card key={event.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex space-x-4">
                      {/* Event Image/Icon */}
                      <div className="flex-shrink-0">
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white">
                          {getTypeIcon(event.type)}
                        </div>
                      </div>

                      {/* Event Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h3 className="text-lg font-bold text-gray-900">{event.title}</h3>
                              <div className={`w-2 h-2 rounded-full ${getStatusColor(event.status)}`}></div>
                              {event.status === "live" && (
                                <Badge variant="destructive" className="text-xs animate-pulse">
                                  LIVE
                                </Badge>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-2 mb-2">
                              <Badge variant="outline" className="text-xs">
                                {getTypeIcon(event.type)}
                                <span className="ml-1 capitalize">{event.type}</span>
                              </Badge>
                              <Badge className={`text-xs ${getLevelColor(event.level)}`}>{event.level}</Badge>
                              <Badge variant="outline" className="text-xs">
                                {event.category}
                              </Badge>
                            </div>
                          </div>
                          <div className="text-right">
                            {event.price > 0 ? (
                              <div className="text-lg font-bold text-green-600">${event.price}</div>
                            ) : (
                              <div className="text-lg font-bold text-blue-600">FREE</div>
                            )}
                          </div>
                        </div>

                        <p className="text-gray-600 mb-3 line-clamp-2">{event.description}</p>

                        {/* Event Meta */}
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-3">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(event.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>
                              {event.time} {event.timezone} ({event.duration})
                            </span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>
                              {event.attendees}/{event.maxAttendees} attendees
                            </span>
                          </div>
                        </div>

                        {/* Speaker */}
                        <div className="flex items-center space-x-3 mb-4">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={event.speaker.avatar || "/placeholder.svg"} alt={event.speaker.name} />
                            <AvatarFallback>{event.speaker.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-gray-900">{event.speaker.name}</p>
                            <p className="text-sm text-gray-500">
                              {event.speaker.title} at {event.speaker.company}
                            </p>
                          </div>
                        </div>

                        {/* Topics */}
                        <div className="flex flex-wrap gap-1 mb-4">
                          {event.topics.map((topic, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {topic}
                            </Badge>
                          ))}
                        </div>

                        {/* Actions */}
                        <div className="flex space-x-2">
                          {event.status === "upcoming" && (
                            <>
                              <Button size="sm">
                                <Bell className="h-4 w-4 mr-1" />
                                Register
                              </Button>
                              <Button variant="outline" size="sm">
                                <Calendar className="h-4 w-4 mr-1" />
                                Add to Calendar
                              </Button>
                            </>
                          )}
                          {event.status === "live" && (
                            <Button size="sm" className="bg-red-600 hover:bg-red-700">
                              <Play className="h-4 w-4 mr-1" />
                              Join Live
                            </Button>
                          )}
                          {event.status === "ended" && event.recording?.available && (
                            <>
                              <Button variant="outline" size="sm">
                                <Play className="h-4 w-4 mr-1" />
                                Watch Recording
                              </Button>
                              {event.materials?.slides && (
                                <Button variant="outline" size="sm">
                                  <Download className="h-4 w-4 mr-1" />
                                  Download Materials
                                </Button>
                              )}
                            </>
                          )}
                        </div>

                        {/* Recording Stats */}
                        {event.recording?.available && (
                          <div className="mt-2 text-xs text-gray-500">
                            <span className="flex items-center">
                              <Play className="h-3 w-3 mr-1" />
                              {event.recording.views?.toLocaleString()} views
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Upcoming Events */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="h-5 w-5 mr-2" />
                    This Week
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {filteredEvents
                      .filter((e) => e.status === "upcoming")
                      .slice(0, 3)
                      .map((event) => (
                        <div key={event.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">{event.title}</p>
                            <p className="text-xs text-gray-500">
                              {new Date(event.date).toLocaleDateString()} at {event.time}
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              {/* Popular Recordings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Play className="h-5 w-5 mr-2" />
                    Popular Recordings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {filteredEvents
                      .filter((e) => e.recording?.available)
                      .slice(0, 4)
                      .map((event) => (
                        <div key={event.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded">
                          <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                            <Play className="h-4 w-4 text-gray-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">{event.title}</p>
                            <p className="text-xs text-gray-500">{event.recording?.views?.toLocaleString()} views</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              {/* Event Categories */}
              <Card>
                <CardHeader>
                  <CardTitle>Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {["Technical Analysis", "DeFi", "Psychology", "Fundamental Analysis", "Education", "Q&A"].map(
                      (category) => (
                        <div key={category} className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">{category}</span>
                          <Badge variant="outline" className="text-xs">
                            {events.filter((e) => e.category === category).length}
                          </Badge>
                        </div>
                      ),
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Newsletter Signup */}
              <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-900">Stay Updated</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-blue-700 mb-4">
                    Get notified about upcoming events and exclusive educational content.
                  </p>
                  <Button className="w-full">
                    <Bell className="h-4 w-4 mr-2" />
                    Subscribe to Updates
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </FluidContainer>
    </div>
  )
}
