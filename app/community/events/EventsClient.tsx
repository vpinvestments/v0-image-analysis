"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, Users, MapPin, Video, User, Filter, Search, CalendarPlus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"

interface Event {
  id: string
  title: string
  description: string
  type: string
  date: string
  attendees: number
  maxAttendees: number
  speakerName?: string
  speakerBio?: string
  speakerAvatar?: string
  location?: string
  isOnline: boolean
}

export default function EventsClient() {
  const { user, token } = useAuth()
  const { toast } = useToast()
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [activeTab, setActiveTab] = useState("upcoming")

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const response = await fetch("/api/events")
      if (response.ok) {
        const data = await response.json()
        setEvents(data || [])
      }
    } catch (error) {
      console.error("Error fetching events:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (eventId: string) => {
    if (!user || !token) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to register for events",
        variant: "destructive",
      })
      return
    }

    try {
      const response = await fetch(`/api/events/${eventId}/register`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Successfully registered for the event!",
        })
        fetchEvents() // Refresh to update attendee count
      } else {
        throw new Error("Registration failed")
      }
    } catch (error) {
      console.error("Error registering for event:", error)
      toast({
        title: "Error",
        description: "Failed to register for the event",
        variant: "destructive",
      })
    }
  }

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = typeFilter === "all" || event.type === typeFilter
    return matchesSearch && matchesType
  })

  const upcomingEvents = filteredEvents.filter((event) => new Date(event.date) >= new Date())
  const pastEvents = filteredEvents.filter((event) => new Date(event.date) < new Date())

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "webinar":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "workshop":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "seminar":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
      case "conference":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-64"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-96"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-64 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Community Events</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Join our educational webinars, workshops, and networking events
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="webinar">Webinars</SelectItem>
              <SelectItem value="workshop">Workshops</SelectItem>
              <SelectItem value="seminar">Seminars</SelectItem>
              <SelectItem value="conference">Conferences</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Events Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="upcoming">
              Upcoming Events ({upcomingEvents.length})
            </TabsTrigger>
            <TabsTrigger value="past">
              Past Events ({pastEvents.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming">
            {upcomingEvents.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <CalendarPlus className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    No upcoming events
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Check back soon for new events and webinars
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingEvents.map((event) => (
                  <Card key={event.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <Badge className={getEventTypeColor(event.type)}>
                          {event.type}
                        </Badge>
                        {event.isOnline && (
                          <Badge variant="outline">
                            <Video className="h-3 w-3 mr-1" />
                            Online
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-lg">{event.title}</CardTitle>
                      <CardDescription className="line-clamp-2">
                        {event.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3 mb-4">
                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                          <Clock className="h-4 w-4 mr-2" />
                          {new Date(event.date).toLocaleString()}
                        </div>
                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                          <Users className="h-4 w-4 mr-2" />
                          {event.attendees}/{event.maxAttendees} registered
                        </div>
                        {event.location && (
                          <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                            <MapPin className="h-4 w-4 mr-2" />
                            {event.location}
                          </div>
                        )}
                        {event.speakerName && (
                          <div className="flex items-center space-x-2">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={event.speakerAvatar || "/placeholder.svg"} alt={event.speakerName} />
                              <AvatarFallback>
                                <User className="h-3 w-3"\
                              <AvatarFallback>
                                <User className="h-3 w-3" />
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {event.speakerName}
                              </p>
                              {event.speakerBio && (
                                <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-1">
                                  {event.speakerBio}
                                </p>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                      
                      <Button
                        onClick={() => handleRegister(event.id)}
                        disabled={event.attendees >= event.maxAttendees}
                        className="w-full"
                      >
                        {event.attendees >= event.maxAttendees ? "Event Full" : "Register Now"}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
\
          <TabsContent value="past">\
            {pastEvents.length === 0 ? (\
              <Card>\
                <CardContent className="p-12 text-center">\
                  <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4\" />\
                  <h3 className=\"text-lg font-semibold text-gray-900 dark:text-white mb-2">\
                    No past events\
                  </h3>\
                  <p className="text-gray-600 dark:text-gray-300">\
                    Past events will appear here once they're completed\
                  </p>\
                </CardContent>\
              </Card>\
            ) : (\
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">\
                {pastEvents.map((event) => (\
                  <Card key={event.id} className="opacity-75">\
                    <CardHeader>\
                      <div className="flex items-start justify-between mb-2">\
                        <Badge className={getEventTypeColor(event.type)}>\
                          {event.type}\
                        </Badge>\
                        <Badge variant="secondary">Completed</Badge>\
                      </div>\
                      <CardTitle className="text-lg">{event.title}</CardTitle>\
                      <CardDescription className="line-clamp-2">\
                        {event.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                          <Clock className="h-4 w-4 mr-2" />
                          {new Date(event.date).toLocaleString()}
                        </div>
                        <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                          <Users className="h-4 w-4 mr-2" />
                          {event.attendees} attended
                        </div>
                        {event.speakerName && (
                          <div className="flex items-center space-x-2">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={event.speakerAvatar || "/placeholder.svg"} alt={event.speakerName} />
                              <AvatarFallback>
                                <User className="h-3 w-3" />
                              </AvatarFallback>
                            </Avatar>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              {event.speakerName}
                            </p>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
