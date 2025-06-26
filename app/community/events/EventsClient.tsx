"use client"

import { useState, useEffect } from "react"
import { FluidContainer } from "@/components/fluid-container"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, Users, Video, MapPin, Star, Filter, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"

interface Event {
  id: string
  title: string
  description: string
  type: "webinar" | "workshop" | "conference" | "meetup" | "ama"
  status: "upcoming" | "live" | "ended"
  dateEvent: string
  timeEvent: string
  duration: string
  timezone: string
  attendees: number
  maxAttendees: number
  price: number
  speaker: {
    name: string
    avatar?: string
    title: string
    company: string
    bio?: string
  }
  topics: string[]
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels"
  language: string
  category: string
  recording?: {
    available: boolean
    url?: string
    views?: number
  }
  materials?: {
    slides?: string
    resources?: string[]
  }
  createdAt: string
  updatedAt: string
  createdBy: string
}

export default function EventsClient() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const { toast } = useToast()

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/events")
      const data = await response.json()

      if (data.success) {
        setEvents(data.events)
      } else {
        toast({
          title: "Error",
          description: "Failed to fetch events",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error fetching events:", error)
      toast({
        title: "Error",
        description: "Failed to fetch events",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (eventId: string) => {
    try {
      const response = await fetch(`/api/events/${eventId}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: "user@example.com", // This should come from auth context
          name: "User Name", // This should come from auth context
        }),
      })

      const data = await response.json()

      if (data.success) {
        toast({
          title: "Success",
          description: "Successfully registered for event",
        })
        fetchEvents() // Refresh to update attendee count
      } else {
        toast({
          title: "Error",
          description: data.error || "Failed to register for event",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error registering for event:", error)
      toast({
        title: "Error",
        description: "Failed to register for event",
        variant: "destructive",
      })
    }
  }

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

          {/* Event List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEvents.map((event) => (
              <Card key={event.id} className="bg-white rounded-lg shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {getTypeIcon(event.type)}
                    {event.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 mb-4">
                    <Avatar>
                      <AvatarImage src={event.speaker.avatar || ""} alt={event.speaker.name} />
                      <AvatarFallback>{event.speaker.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{event.speaker.name}</p>
                      <p className="text-sm text-gray-500">{event.speaker.title}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  <div className="flex items-center gap-2 mb-4">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <p className="text-sm text-gray-500">{event.dateEvent}</p>
                    <Clock className="h-4 w-4 text-gray-400" />
                    <p className="text-sm text-gray-500">{event.timeEvent}</p>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <Users className="h-4 w-4 text-gray-400" />
                    <p className="text-sm text-gray-500">
                      {event.attendees}/{event.maxAttendees}
                    </p>
                    <Badge className={getStatusColor(event.status)}>{event.status}</Badge>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="h-4 w-4 text-gray-400" />
                    <p className="text-sm text-gray-500">{event.level}</p>
                  </div>
                  <Button variant="outline" onClick={() => handleRegister(event.id)}>
                    Register
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </FluidContainer>
    </div>
  )
}
