"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Calendar,
  RefreshCw,
  Search,
  Filter,
  Star,
  ExternalLink,
  AlertCircle,
  CheckCircle,
  CalendarIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface CryptoEvent {
  id: string
  title: string
  description: string
  date_event: string
  created_date: string
  is_hot: boolean
  is_important: boolean
  percentage: number
  positive_count: number
  negative_count: number
  coins: Array<{
    id: string
    name: string
    symbol: string
    fullname: string
  }>
  categories: Array<{
    id: string
    name: string
  }>
  source: {
    name: string
    url: string
  }
  proof: string
  can_occur_before: boolean
}

interface EventsResponse {
  events: CryptoEvent[]
  total: number
  page: number
  per_page: number
}

export default function CryptoEventsClient() {
  const [events, setEvents] = useState<CryptoEvent[]>([])
  const [filteredEvents, setFilteredEvents] = useState<CryptoEvent[]>([])
  const [displayedEvents, setDisplayedEvents] = useState<CryptoEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedTimeframe, setSelectedTimeframe] = useState("all")
  const [activeTab, setActiveTab] = useState("upcoming")
  const [currentPage, setCurrentPage] = useState(1)
  const [eventsPerPage] = useState(15)
  const [dateRange, setDateRange] = useState({
    start: new Date(new Date().setFullYear(new Date().getFullYear() - 1)).toISOString().split("T")[0],
    end: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split("T")[0],
  })

  // Fetch events from our API route
  const fetchEvents = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      console.log("Fetching crypto events...")
      const response = await fetch("/api/crypto-events", {
        cache: "no-store",
        headers: {
          "Cache-Control": "no-cache",
        },
      })

      if (!response.ok) {
        throw new Error(`Failed to fetch events: ${response.status}`)
      }

      const data: EventsResponse = await response.json()
      console.log("Fetched events:", data.events?.length || 0)

      // Sort events by date
      const sortedEvents = [...(data.events || [])].sort((a, b) => {
        return new Date(a.date_event).getTime() - new Date(b.date_event).getTime()
      })

      setEvents(sortedEvents)
      setLastUpdated(new Date())
      setCurrentPage(1) // Reset to first page when new data is loaded
    } catch (err) {
      console.error("Error fetching events:", err)
      setError(err instanceof Error ? err.message : "Failed to fetch events")
    } finally {
      setLoading(false)
    }
  }, [])

  // Filter events based on search and filters
  useEffect(() => {
    let filtered = events

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (event) =>
          event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          event.coins.some(
            (coin) =>
              coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
              coin.symbol.toLowerCase().includes(searchTerm.toLowerCase()),
          ),
      )
    }

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((event) =>
        event.categories.some((cat) => cat.name.toLowerCase() === selectedCategory.toLowerCase()),
      )
    }

    // Filter by timeframe
    const now = new Date()
    if (selectedTimeframe !== "all") {
      filtered = filtered.filter((event) => {
        const eventDate = new Date(event.date_event)
        const diffDays = Math.ceil((eventDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))

        switch (selectedTimeframe) {
          case "today":
            return diffDays === 0
          case "week":
            return diffDays >= 0 && diffDays <= 7
          case "month":
            return diffDays >= 0 && diffDays <= 30
          case "year":
            return diffDays >= -365 && diffDays <= 365
          default:
            return true
        }
      })
    }

    // Filter by date range
    filtered = filtered.filter((event) => {
      const eventDate = event.date_event.split("T")[0]
      return eventDate >= dateRange.start && eventDate <= dateRange.end
    })

    // Filter by tab (upcoming vs past)
    const now2 = new Date()
    if (activeTab === "upcoming") {
      filtered = filtered.filter((event) => new Date(event.date_event) >= now2)
    } else if (activeTab === "past") {
      filtered = filtered.filter((event) => new Date(event.date_event) < now2)
    } else if (activeTab === "hot") {
      filtered = filtered.filter((event) => event.is_hot || event.is_important)
    }

    setFilteredEvents(filtered)
    setCurrentPage(1) // Reset to first page when filters change
  }, [events, searchTerm, selectedCategory, selectedTimeframe, activeTab, dateRange])

  // Handle pagination
  useEffect(() => {
    const indexOfLastEvent = currentPage * eventsPerPage
    const indexOfFirstEvent = indexOfLastEvent - eventsPerPage
    setDisplayedEvents(filteredEvents.slice(indexOfFirstEvent, indexOfLastEvent))
  }, [filteredEvents, currentPage, eventsPerPage])

  // Auto-refresh every 5 minutes
  useEffect(() => {
    fetchEvents()
    const interval = setInterval(fetchEvents, 5 * 60 * 1000) // 5 minutes
    return () => clearInterval(interval)
  }, [fetchEvents])

  // Set date range to last year to next year on initial load
  useEffect(() => {
    const oneYearAgo = new Date()
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1)

    const oneYearFromNow = new Date()
    oneYearFromNow.setFullYear(oneYearFromNow.getFullYear() + 1)

    setDateRange({
      start: oneYearAgo.toISOString().split("T")[0],
      end: oneYearFromNow.toISOString().split("T")[0],
    })
  }, [])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getEventTypeColor = (event: CryptoEvent) => {
    if (event.is_hot) return "bg-red-100 text-red-800 border-red-200"
    if (event.is_important) return "bg-blue-100 text-blue-800 border-blue-200"
    return "bg-gray-100 text-gray-800 border-gray-200"
  }

  const getConfidenceColor = (percentage: number) => {
    if (percentage >= 80) return "text-green-600"
    if (percentage >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const categories = Array.from(new Set(events.flatMap((event) => event.categories.map((cat) => cat.name))))

  // Pagination controls
  const totalPages = Math.ceil(filteredEvents.length / eventsPerPage)

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
      window.scrollTo(0, 0)
    }
  }

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
      window.scrollTo(0, 0)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Cryptocurrency Events Calendar</h1>
              <p className="text-gray-600">Stay updated with important crypto events and announcements</p>
              {lastUpdated && (
                <p className="text-sm text-gray-500 mt-1">Last updated: {lastUpdated.toLocaleTimeString()}</p>
              )}
            </div>
            <Button
              onClick={fetchEvents}
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white"
            >
              <RefreshCw className={cn("h-4 w-4 mr-2", loading && "animate-spin")} />
              Refresh
            </Button>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
              <SelectTrigger>
                <SelectValue placeholder="Timeframe" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="year">Past Year</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-600">{filteredEvents.length} events</span>
            </div>
          </div>

          {/* Date Range Filter */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label htmlFor="start-date" className="block text-sm font-medium text-gray-700 mb-1">
                From Date
              </label>
              <Input
                id="start-date"
                type="date"
                value={dateRange.start}
                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="end-date" className="block text-sm font-medium text-gray-700 mb-1">
                To Date
              </label>
              <Input
                id="end-date"
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              />
            </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
              <TabsTrigger value="past">Past Events</TabsTrigger>
              <TabsTrigger value="hot">Hot Events</TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="mt-6">
              <EventsList
                events={displayedEvents}
                loading={loading}
                error={error}
                formatDate={formatDate}
                getEventTypeColor={getEventTypeColor}
                getConfidenceColor={getConfidenceColor}
              />
            </TabsContent>

            <TabsContent value="past" className="mt-6">
              <EventsList
                events={displayedEvents}
                loading={loading}
                error={error}
                formatDate={formatDate}
                getEventTypeColor={getEventTypeColor}
                getConfidenceColor={getConfidenceColor}
              />
            </TabsContent>

            <TabsContent value="hot" className="mt-6">
              <EventsList
                events={displayedEvents}
                loading={loading}
                error={error}
                formatDate={formatDate}
                getEventTypeColor={getEventTypeColor}
                getConfidenceColor={getConfidenceColor}
              />
            </TabsContent>
          </Tabs>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-8 border-t pt-4">
              <div className="text-sm text-gray-500">
                Showing {(currentPage - 1) * eventsPerPage + 1} to{" "}
                {Math.min(currentPage * eventsPerPage, filteredEvents.length)} of {filteredEvents.length} events
              </div>
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={prevPage}
                  disabled={currentPage === 1}
                  className="flex items-center"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" /> Previous
                </Button>
                <div className="flex items-center space-x-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    // Show pages around current page
                    let pageNum
                    if (totalPages <= 5) {
                      pageNum = i + 1
                    } else if (currentPage <= 3) {
                      pageNum = i + 1
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i
                    } else {
                      pageNum = currentPage - 2 + i
                    }

                    return (
                      <Button
                        key={pageNum}
                        variant={currentPage === pageNum ? "default" : "outline"}
                        size="sm"
                        onClick={() => {
                          setCurrentPage(pageNum)
                          window.scrollTo(0, 0)
                        }}
                        className="w-8 h-8 p-0"
                      >
                        {pageNum}
                      </Button>
                    )
                  })}

                  {totalPages > 5 && currentPage < totalPages - 2 && (
                    <>
                      <span className="px-2">...</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setCurrentPage(totalPages)
                          window.scrollTo(0, 0)
                        }}
                        className="w-8 h-8 p-0"
                      >
                        {totalPages}
                      </Button>
                    </>
                  )}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={nextPage}
                  disabled={currentPage === totalPages}
                  className="flex items-center"
                >
                  Next <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

interface EventsListProps {
  events: CryptoEvent[]
  loading: boolean
  error: string | null
  formatDate: (date: string) => string
  getEventTypeColor: (event: CryptoEvent) => string
  getConfidenceColor: (percentage: number) => string
}

function EventsList({ events, loading, error, formatDate, getEventTypeColor, getConfidenceColor }: EventsListProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </CardHeader>
            <CardContent>
              <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-2/3"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <Card className="border-red-200 bg-red-50">
        <CardContent className="flex items-center justify-center p-8">
          <div className="text-center">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-red-800 mb-2">Error Loading Events</h3>
            <p className="text-red-600">{error}</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (events.length === 0) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center p-8">
          <div className="text-center">
            <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No Events Found</h3>
            <p className="text-gray-500">Try adjusting your filters or search terms.</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map((event) => (
        <Card key={event.id} className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <CardTitle className="text-lg font-semibold line-clamp-2 flex-1">{event.title}</CardTitle>
              <div className="flex flex-col items-end space-y-1 ml-2">
                {event.is_hot && (
                  <Badge className="bg-red-100 text-red-800 border-red-200">
                    <Star className="h-3 w-3 mr-1" />
                    Hot
                  </Badge>
                )}
                {event.is_important && (
                  <Badge className="bg-blue-100 text-blue-800 border-blue-200">
                    <AlertCircle className="h-3 w-3 mr-1" />
                    Important
                  </Badge>
                )}
              </div>
            </div>

            <div className="flex items-center text-sm text-gray-600 mt-2">
              <Calendar className="h-4 w-4 mr-1" />
              {formatDate(event.date_event)}
              {new Date(event.date_event) < new Date() && (
                <Badge variant="outline" className="ml-2 text-xs">
                  Past Event
                </Badge>
              )}
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <p className="text-gray-700 text-sm line-clamp-3">{event.description}</p>

            {/* Coins */}
            {event.coins && event.coins.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {event.coins.slice(0, 3).map((coin) => (
                  <Badge key={coin.id} variant="outline" className="text-xs">
                    {coin.symbol}
                  </Badge>
                ))}
                {event.coins.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{event.coins.length - 3} more
                  </Badge>
                )}
              </div>
            )}

            {/* Categories */}
            {event.categories && event.categories.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {event.categories.map((category) => (
                  <Badge key={category.id} className={getEventTypeColor(event)}>
                    {category.name}
                  </Badge>
                ))}
              </div>
            )}

            {/* Confidence and Votes */}
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-gray-600">Confidence:</span>
                <span className={cn("font-semibold", getConfidenceColor(event.percentage))}>{event.percentage}%</span>
              </div>

              <div className="flex items-center space-x-2 text-xs text-gray-500">
                <span className="flex items-center">
                  <CheckCircle className="h-3 w-3 text-green-500 mr-1" />
                  {event.positive_count}
                </span>
                <span className="flex items-center">
                  <AlertCircle className="h-3 w-3 text-red-500 mr-1" />
                  {event.negative_count}
                </span>
              </div>
            </div>

            {/* Source */}
            {event.source && (
              <div className="flex items-center justify-between pt-2 border-t">
                <span className="text-xs text-gray-500">Source: {event.source.name}</span>
                {event.source.url && (
                  <Button variant="ghost" size="sm" asChild>
                    <a href={event.source.url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
