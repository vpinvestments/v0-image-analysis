"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, MapPin, Filter, Search, CalendarPlus, Calendar } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"

type EventItem = {
  id: string
  title: string
  type: string
  dateEvent: string
  timezone: string
  location?: string
}

export default function EventsClient() {
  const { user, token } = useAuth()
  const { toast } = useToast()
  const [events, setEvents] = useState<EventItem[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [activeTab, setActiveTab] = useState("upcoming")

  useEffect(() => {
    ;(async () => {
      try {
        const res = await fetch("/api/events")
        const data = (await res.json()) as EventItem[]
        setEvents(data)
      } catch {
        // eslint-ignore on purpose – show empty list
      } finally {
        setLoading(false)
      }
    })()
  }, [])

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
        // Refresh to update attendee count
        ;(async () => {
          try {
            const res = await fetch("/api/events")
            const data = (await res.json()) as EventItem[]
            setEvents(data)
          } catch {
            // eslint-ignore on purpose – show empty list
          }
        })()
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
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = typeFilter === "all" || event.type === typeFilter
    return matchesSearch && matchesType
  })

  const upcomingEvents = filteredEvents.filter((event) => new Date(event.dateEvent) >= new Date())
  const pastEvents = filteredEvents.filter((event) => new Date(event.dateEvent) < new Date())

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
            <div className="h-8 w-64 rounded bg-gray-200 dark:bg-gray-700"></div>
            <div className="h-4 w-96 rounded bg-gray-200 dark:bg-gray-700"></div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-64 rounded-lg bg-gray-200 dark:bg-gray-700"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (events.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          <p className="p-4 text-sm text-muted-foreground">No upcoming events.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white">Community Events</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Join our educational webinars, workshops, and networking events
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 transform text-gray-400" />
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
              <Filter className="mr-2 h-4 w-4" />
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
            <TabsTrigger value="upcoming">Upcoming Events ({upcomingEvents.length})</TabsTrigger>
            <TabsTrigger value="past">Past Events ({pastEvents.length})</TabsTrigger>
          </TabsList>

          {/* UPCOMING */}
          <TabsContent value="upcoming">
            {upcomingEvents.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <CalendarPlus className="mx-auto mb-4 h-16 w-16 text-gray-400" />
                  <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">No upcoming events</h3>
                  <p className="text-gray-600 dark:text-gray-300">Check back soon for new events and webinars</p>
                </CardContent>
              </Card>
            ) : (
              <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {upcomingEvents.map((event) => (
                  <Card key={event.id} className="transition-shadow hover:shadow-lg">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between gap-2 text-base">
                        {event.title}
                        <Badge className={getEventTypeColor(event.type)}>{event.type}</Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      <p className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {new Date(event.dateEvent).toLocaleString(undefined, {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}{" "}
                        ({event.timezone})
                      </p>
                      {event.location && (
                        <p className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" /> {event.location}
                        </p>
                      )}
                      <Button
                        onClick={() => handleRegister(event.id)}
                        disabled={false} // Assuming there's no max attendees check in the updated code
                        className="w-full"
                      >
                        Register Now
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </section>
            )}
          </TabsContent>

          {/* PAST */}
          <TabsContent value="past">
            {pastEvents.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Calendar className="mx-auto mb-4 h-16 w-16 text-gray-400" />
                  <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">No past events</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Past events will appear here once they're completed
                  </p>
                </CardContent>
              </Card>
            ) : (
              <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {pastEvents.map((event) => (
                  <Card key={event.id} className="opacity-75">
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between gap-2 text-base">
                        {event.title}
                        <Badge className={getEventTypeColor(event.type)}>{event.type}</Badge>
                        <Badge variant="secondary">Completed</Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      <p className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {new Date(event.dateEvent).toLocaleString(undefined, {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}{" "}
                        ({event.timezone})
                      </p>
                      {event.location && (
                        <p className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" /> {event.location}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </section>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
