"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"
import { Plus, Edit, Trash2, Calendar, Clock, Users, Video, MapPin, Star, UserCheck, TrendingUp } from "lucide-react"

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

interface EventStats {
  total_events: number
  upcoming_events: number
  live_events: number
  ended_events: number
  total_attendees: number
  avg_attendees_per_event: number
}

export function EventsManager() {
  const [events, setEvents] = useState<Event[]>([])
  const [stats, setStats] = useState<EventStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterType, setFilterType] = useState<string>("all")
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "webinar" as const,
    status: "upcoming" as const,
    dateEvent: "",
    timeEvent: "",
    duration: "",
    timezone: "UTC",
    maxAttendees: "",
    price: "",
    speakerName: "",
    speakerAvatar: "",
    speakerTitle: "",
    speakerCompany: "",
    speakerBio: "",
    topics: [] as string[],
    level: "All Levels" as const,
    language: "English",
    category: "",
    recordingAvailable: false,
    recordingUrl: "",
    materialsSlides: "",
  })

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/admin/events")
      const data = await response.json()

      if (data.success) {
        setEvents(data.events)
        setStats(data.stats)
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

  const handleCreateEvent = async () => {
    try {
      const response = await fetch("/api/admin/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          maxAttendees: Number.parseInt(formData.maxAttendees),
          price: Number.parseFloat(formData.price) || 0,
          speaker: {
            name: formData.speakerName,
            avatar: formData.speakerAvatar,
            title: formData.speakerTitle,
            company: formData.speakerCompany,
            bio: formData.speakerBio,
          },
          recording: {
            available: formData.recordingAvailable,
            url: formData.recordingUrl,
          },
          materials: {
            slides: formData.materialsSlides,
          },
          createdBy: "admin", // This should come from auth context
        }),
      })

      const data = await response.json()

      if (data.success) {
        toast({
          title: "Success",
          description: "Event created successfully",
        })
        setIsCreateModalOpen(false)
        resetForm()
        fetchEvents()
      } else {
        toast({
          title: "Error",
          description: data.error || "Failed to create event",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error creating event:", error)
      toast({
        title: "Error",
        description: "Failed to create event",
        variant: "destructive",
      })
    }
  }

  const handleUpdateEvent = async () => {
    if (!selectedEvent) return

    try {
      const response = await fetch(`/api/admin/events/${selectedEvent.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          maxAttendees: Number.parseInt(formData.maxAttendees),
          price: Number.parseFloat(formData.price) || 0,
          speaker: {
            name: formData.speakerName,
            avatar: formData.speakerAvatar,
            title: formData.speakerTitle,
            company: formData.speakerCompany,
            bio: formData.speakerBio,
          },
          recording: {
            available: formData.recordingAvailable,
            url: formData.recordingUrl,
          },
          materials: {
            slides: formData.materialsSlides,
          },
        }),
      })

      const data = await response.json()

      if (data.success) {
        toast({
          title: "Success",
          description: "Event updated successfully",
        })
        setIsEditModalOpen(false)
        setSelectedEvent(null)
        resetForm()
        fetchEvents()
      } else {
        toast({
          title: "Error",
          description: data.error || "Failed to update event",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error updating event:", error)
      toast({
        title: "Error",
        description: "Failed to update event",
        variant: "destructive",
      })
    }
  }

  const handleDeleteEvent = async (eventId: string) => {
    if (!confirm("Are you sure you want to delete this event?")) return

    try {
      const response = await fetch(`/api/admin/events/${eventId}`, {
        method: "DELETE",
      })

      const data = await response.json()

      if (data.success) {
        toast({
          title: "Success",
          description: "Event deleted successfully",
        })
        fetchEvents()
      } else {
        toast({
          title: "Error",
          description: data.error || "Failed to delete event",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error deleting event:", error)
      toast({
        title: "Error",
        description: "Failed to delete event",
        variant: "destructive",
      })
    }
  }

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      type: "webinar",
      status: "upcoming",
      dateEvent: "",
      timeEvent: "",
      duration: "",
      timezone: "UTC",
      maxAttendees: "",
      price: "",
      speakerName: "",
      speakerAvatar: "",
      speakerTitle: "",
      speakerCompany: "",
      speakerBio: "",
      topics: [],
      level: "All Levels",
      language: "English",
      category: "",
      recordingAvailable: false,
      recordingUrl: "",
      materialsSlides: "",
    })
  }

  const openEditModal = (event: Event) => {
    setSelectedEvent(event)
    setFormData({
      title: event.title,
      description: event.description,
      type: event.type,
      status: event.status,
      dateEvent: event.dateEvent,
      timeEvent: event.timeEvent,
      duration: event.duration,
      timezone: event.timezone,
      maxAttendees: event.maxAttendees.toString(),
      price: event.price.toString(),
      speakerName: event.speaker.name,
      speakerAvatar: event.speaker.avatar || "",
      speakerTitle: event.speaker.title,
      speakerCompany: event.speaker.company,
      speakerBio: event.speaker.bio || "",
      topics: event.topics,
      level: event.level,
      language: event.language,
      category: event.category,
      recordingAvailable: event.recording?.available || false,
      recordingUrl: event.recording?.url || "",
      materialsSlides: event.materials?.slides || "",
    })
    setIsEditModalOpen(true)
  }

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.speaker.name.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = filterStatus === "all" || event.status === filterStatus
    const matchesType = filterType === "all" || event.type === filterType

    return matchesSearch && matchesStatus && matchesType
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "live":
        return "bg-red-500 text-white"
      case "upcoming":
        return "bg-blue-500 text-white"
      case "ended":
        return "bg-gray-500 text-white"
      default:
        return "bg-gray-500 text-white"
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

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-16"></div>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Events Management</h2>
          <p className="text-muted-foreground">Manage webinars, workshops, and other events</p>
        </div>
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Event
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Event</DialogTitle>
            </DialogHeader>
            <EventForm
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleCreateEvent}
              onCancel={() => {
                setIsCreateModalOpen(false)
                resetForm()
              }}
              isEdit={false}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Events</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total_events}</div>
              <p className="text-xs text-muted-foreground">All time events</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.upcoming_events}</div>
              <p className="text-xs text-muted-foreground">Scheduled events</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Attendees</CardTitle>
              <UserCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total_attendees}</div>
              <p className="text-xs text-muted-foreground">Registered users</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Attendees</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round(stats.avg_attendees_per_event || 0)}</div>
              <p className="text-xs text-muted-foreground">Per event</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          placeholder="Search events..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="upcoming">Upcoming</SelectItem>
            <SelectItem value="live">Live</SelectItem>
            <SelectItem value="ended">Ended</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="webinar">Webinars</SelectItem>
            <SelectItem value="workshop">Workshops</SelectItem>
            <SelectItem value="conference">Conferences</SelectItem>
            <SelectItem value="meetup">Meetups</SelectItem>
            <SelectItem value="ama">AMA Sessions</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Events List */}
      <div className="space-y-4">
        {filteredEvents.map((event) => (
          <Card key={event.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold">{event.title}</h3>
                    <Badge className={getStatusColor(event.status)}>{event.status}</Badge>
                    <Badge variant="outline" className="flex items-center gap-1">
                      {getTypeIcon(event.type)}
                      {event.type}
                    </Badge>
                  </div>

                  <p className="text-muted-foreground mb-3 line-clamp-2">{event.description}</p>

                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(event.dateEvent).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {event.timeEvent} ({event.duration})
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {event.attendees}/{event.maxAttendees} attendees
                    </div>
                    {event.price > 0 && (
                      <div className="flex items-center gap-1">
                        <span className="font-medium">${event.price}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        {event.speaker.avatar ? (
                          <img
                            src={event.speaker.avatar || "/placeholder.svg"}
                            alt={event.speaker.name}
                            className="w-8 h-8 rounded-full"
                          />
                        ) : (
                          <span className="text-xs font-medium">{event.speaker.name.charAt(0)}</span>
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{event.speaker.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {event.speaker.title} at {event.speaker.company}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {event.topics.map((topic, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 ml-4">
                  <Button variant="outline" size="sm" onClick={() => openEditModal(event)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleDeleteEvent(event.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Edit Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Event</DialogTitle>
          </DialogHeader>
          <EventForm
            formData={formData}
            setFormData={setFormData}
            onSubmit={handleUpdateEvent}
            onCancel={() => {
              setIsEditModalOpen(false)
              setSelectedEvent(null)
              resetForm()
            }}
            isEdit={true}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}

interface EventFormProps {
  formData: any
  setFormData: (data: any) => void
  onSubmit: () => void
  onCancel: () => void
  isEdit: boolean
}

function EventForm({ formData, setFormData, onSubmit, onCancel, isEdit }: EventFormProps) {
  const handleTopicAdd = (topic: string) => {
    if (topic && !formData.topics.includes(topic)) {
      setFormData({
        ...formData,
        topics: [...formData.topics, topic],
      })
    }
  }

  const handleTopicRemove = (index: number) => {
    setFormData({
      ...formData,
      topics: formData.topics.filter((_, i) => i !== index),
    })
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="speaker">Speaker</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="media">Media</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Title *</label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Event title"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Category *</label>
              <Input
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                placeholder="e.g., Technical Analysis"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Description *</label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Event description"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Type *</label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="webinar">Webinar</SelectItem>
                  <SelectItem value="workshop">Workshop</SelectItem>
                  <SelectItem value="conference">Conference</SelectItem>
                  <SelectItem value="meetup">Meetup</SelectItem>
                  <SelectItem value="ama">AMA Session</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Status</label>
              <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="upcoming">Upcoming</SelectItem>
                  <SelectItem value="live">Live</SelectItem>
                  <SelectItem value="ended">Ended</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium">Date *</label>
              <Input
                type="date"
                value={formData.dateEvent}
                onChange={(e) => setFormData({ ...formData, dateEvent: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Time *</label>
              <Input
                type="time"
                value={formData.timeEvent}
                onChange={(e) => setFormData({ ...formData, timeEvent: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Duration *</label>
              <Input
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="e.g., 2 hours"
              />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="speaker" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Speaker Name *</label>
              <Input
                value={formData.speakerName}
                onChange={(e) => setFormData({ ...formData, speakerName: e.target.value })}
                placeholder="Speaker full name"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Speaker Avatar URL</label>
              <Input
                value={formData.speakerAvatar}
                onChange={(e) => setFormData({ ...formData, speakerAvatar: e.target.value })}
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Speaker Title *</label>
              <Input
                value={formData.speakerTitle}
                onChange={(e) => setFormData({ ...formData, speakerTitle: e.target.value })}
                placeholder="e.g., Senior Technical Analyst"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Speaker Company *</label>
              <Input
                value={formData.speakerCompany}
                onChange={(e) => setFormData({ ...formData, speakerCompany: e.target.value })}
                placeholder="e.g., Goldman Sachs"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Speaker Bio</label>
            <Textarea
              value={formData.speakerBio}
              onChange={(e) => setFormData({ ...formData, speakerBio: e.target.value })}
              placeholder="Brief speaker biography"
              rows={3}
            />
          </div>
        </TabsContent>

        <TabsContent value="details" className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium">Max Attendees *</label>
              <Input
                type="number"
                value={formData.maxAttendees}
                onChange={(e) => setFormData({ ...formData, maxAttendees: e.target.value })}
                placeholder="500"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Price ($)</label>
              <Input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Timezone</label>
              <Input
                value={formData.timezone}
                onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                placeholder="UTC"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Level *</label>
              <Select value={formData.level} onValueChange={(value) => setFormData({ ...formData, level: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Beginner">Beginner</SelectItem>
                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                  <SelectItem value="Advanced">Advanced</SelectItem>
                  <SelectItem value="All Levels">All Levels</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Language</label>
              <Input
                value={formData.language}
                onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                placeholder="English"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Topics</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {formData.topics.map((topic: string, index: number) => (
                <Badge key={index} variant="secondary" className="flex items-center gap-1">
                  {topic}
                  <button
                    type="button"
                    onClick={() => handleTopicRemove(index)}
                    className="ml-1 text-xs hover:text-red-500"
                  >
                    ×
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Add topic"
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    handleTopicAdd(e.currentTarget.value)
                    e.currentTarget.value = ""
                  }
                }}
              />
              <Button
                type="button"
                variant="outline"
                onClick={(e) => {
                  const input = e.currentTarget.previousElementSibling as HTMLInputElement
                  handleTopicAdd(input.value)
                  input.value = ""
                }}
              >
                Add
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="media" className="space-y-4">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="recordingAvailable"
              checked={formData.recordingAvailable}
              onChange={(e) => setFormData({ ...formData, recordingAvailable: e.target.checked })}
            />
            <label htmlFor="recordingAvailable" className="text-sm font-medium">
              Recording Available
            </label>
          </div>

          {formData.recordingAvailable && (
            <div>
              <label className="text-sm font-medium">Recording URL</label>
              <Input
                value={formData.recordingUrl}
                onChange={(e) => setFormData({ ...formData, recordingUrl: e.target.value })}
                placeholder="https://..."
              />
            </div>
          )}

          <div>
            <label className="text-sm font-medium">Materials/Slides URL</label>
            <Input
              value={formData.materialsSlides}
              onChange={(e) => setFormData({ ...formData, materialsSlides: e.target.value })}
              placeholder="https://..."
            />
          </div>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button onClick={onSubmit}>{isEdit ? "Update Event" : "Create Event"}</Button>
      </div>
    </div>
  )
}
