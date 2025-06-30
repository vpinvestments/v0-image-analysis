"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Plus,
  MessageCircle,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Send,
  Calendar,
  Flag,
  HelpCircle,
  Phone,
  Mail,
  User,
  Headphones,
  Shield,
  CreditCard,
  Settings,
  Star,
  TrendingUp,
} from "lucide-react"
import { toast } from "@/hooks/use-toast"

interface SupportUser {
  id: string
  email: string
  name?: string
}

interface SupportTicket {
  id: string
  subject: string
  message: string
  status: "open" | "in_progress" | "resolved" | "closed" | "pending"
  priority: "low" | "medium" | "high" | "urgent"
  category: string
  created_at: string
  updated_at: string
  messages?: SupportMessage[]
  lastReply?: string
}

interface SupportMessage {
  id: string
  message: string
  is_admin: boolean
  created_at: string
  admin_name?: string
}

interface DashboardSupportClientProps {
  user: SupportUser
}

const statusConfig = {
  open: { label: "Open", color: "bg-red-500", icon: Clock },
  in_progress: { label: "In Progress", color: "bg-yellow-500", icon: AlertCircle },
  resolved: { label: "Resolved", color: "bg-green-500", icon: CheckCircle },
  closed: { label: "Closed", color: "bg-gray-500", icon: XCircle },
  pending: { label: "Pending", color: "bg-blue-500", icon: Clock },
}

const priorityConfig = {
  low: { label: "Low", color: "bg-gray-500" },
  medium: { label: "Medium", color: "bg-blue-500" },
  high: { label: "High", color: "bg-orange-500" },
  urgent: { label: "Urgent", color: "bg-red-500" },
}

const categories = [
  {
    id: "account",
    name: "Account Issues",
    icon: User,
    description: "Login, registration, profile issues",
    color: "bg-blue-50 border-blue-200 text-blue-700",
  },
  {
    id: "trading",
    name: "Trading Support",
    icon: TrendingUp,
    description: "Trading platform, orders, positions",
    color: "bg-green-50 border-green-200 text-green-700",
  },
  {
    id: "payments",
    name: "Payments & Billing",
    icon: CreditCard,
    description: "Deposits, withdrawals, billing",
    color: "bg-purple-50 border-purple-200 text-purple-700",
  },
  {
    id: "technical",
    name: "Technical Issues",
    icon: Settings,
    description: "Platform bugs, performance issues",
    color: "bg-orange-50 border-orange-200 text-orange-700",
  },
  {
    id: "security",
    name: "Security Concerns",
    icon: Shield,
    description: "Account security, suspicious activity",
    color: "bg-red-50 border-red-200 text-red-700",
  },
  {
    id: "general",
    name: "General Inquiry",
    icon: HelpCircle,
    description: "General questions and feedback",
    color: "bg-gray-50 border-gray-200 text-gray-700",
  },
]

export default function DashboardSupportClient({ user }: DashboardSupportClientProps) {
  const [tickets, setTickets] = useState<SupportTicket[]>([])
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [replyMessage, setReplyMessage] = useState("")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newTicket, setNewTicket] = useState({
    subject: "",
    message: "",
    category: "",
    priority: "medium" as const,
  })

  const fetchTickets = async () => {
    try {
      const response = await fetch("/api/support/tickets")
      if (response.ok) {
        const data = await response.json()
        setTickets(data.tickets || [])
      }
    } catch (error) {
      console.error("Error fetching tickets:", error)
      toast({
        title: "Error",
        description: "Failed to load support tickets",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const fetchTicketDetails = async (ticketId: string) => {
    try {
      const response = await fetch(`/api/support/tickets/${ticketId}`)
      if (response.ok) {
        const data = await response.json()
        setSelectedTicket(data.ticket)
      }
    } catch (error) {
      console.error("Error fetching ticket details:", error)
      toast({
        title: "Error",
        description: "Failed to load ticket details",
        variant: "destructive",
      })
    }
  }

  const submitTicket = async () => {
    if (!newTicket.subject || !newTicket.message || !newTicket.category) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    setSubmitting(true)
    try {
      const response = await fetch("/api/support/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTicket),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Support ticket created successfully",
        })
        setNewTicket({ subject: "", message: "", category: "", priority: "medium" })
        setIsCreateDialogOpen(false)
        fetchTickets()
      } else {
        throw new Error("Failed to create ticket")
      }
    } catch (error) {
      console.error("Error creating ticket:", error)
      toast({
        title: "Error",
        description: "Failed to create support ticket",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const submitReply = async () => {
    if (!selectedTicket || !replyMessage.trim()) return

    setSubmitting(true)
    try {
      const response = await fetch(`/api/support/tickets/${selectedTicket.id}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: replyMessage }),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Reply sent successfully",
        })
        setReplyMessage("")
        fetchTicketDetails(selectedTicket.id)
        fetchTickets()
      } else {
        throw new Error("Failed to send reply")
      }
    } catch (error) {
      console.error("Error sending reply:", error)
      toast({
        title: "Error",
        description: "Failed to send reply",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  useEffect(() => {
    fetchTickets()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        <div className="container mx-auto px-4 py-8">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
              <div className="h-10 w-32 bg-gray-200 rounded animate-pulse" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white p-6 rounded-xl shadow-sm border">
                  <div className="h-6 w-24 bg-gray-200 rounded animate-pulse mb-2" />
                  <div className="h-8 w-16 bg-gray-200 rounded animate-pulse" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  const ticketStats = {
    total: tickets.length,
    open: tickets.filter((t) => t.status === "open").length,
    inProgress: tickets.filter((t) => t.status === "in_progress").length,
    resolved: tickets.filter((t) => t.status === "resolved").length,
    pending: tickets.filter((t) => t.status === "pending").length,
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-green-500 rounded-full mb-4">
            <Headphones className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
            Support Center
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get expert help with your account, trading, and technical questions. Our dedicated support team is here to
            assist you 24/7.
          </p>
        </div>

        {/* Action Button */}
        <div className="flex justify-center">
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <Plus className="h-5 w-5 mr-2" />
                Create New Ticket
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-gray-900">Create Support Ticket</DialogTitle>
                <DialogDescription className="text-gray-600">
                  Describe your issue and we'll get back to you as soon as possible.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                {/* Category Selection */}
                <div>
                  <Label className="text-base font-semibold text-gray-900 mb-4 block">Select Category *</Label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {categories.map((cat) => (
                      <div
                        key={cat.id}
                        className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-md ${
                          newTicket.category === cat.id
                            ? `${cat.color} border-current shadow-md`
                            : "bg-white border-gray-200 hover:border-gray-300"
                        }`}
                        onClick={() => setNewTicket({ ...newTicket, category: cat.id })}
                      >
                        <div className="flex items-center space-x-3">
                          <cat.icon className="h-5 w-5" />
                          <div>
                            <h3 className="font-semibold">{cat.name}</h3>
                            <p className="text-sm opacity-75">{cat.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="priority" className="text-base font-semibold text-gray-900">
                      Priority
                    </Label>
                    <Select
                      value={newTicket.priority}
                      onValueChange={(value: any) => setNewTicket({ ...newTicket, priority: value })}
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">🟢 Low</SelectItem>
                        <SelectItem value="medium">🟡 Medium</SelectItem>
                        <SelectItem value="high">🟠 High</SelectItem>
                        <SelectItem value="urgent">🔴 Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="subject" className="text-base font-semibold text-gray-900">
                    Subject *
                  </Label>
                  <Input
                    id="subject"
                    value={newTicket.subject}
                    onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                    placeholder="Brief description of your issue"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-base font-semibold text-gray-900">
                    Message *
                  </Label>
                  <Textarea
                    id="message"
                    value={newTicket.message}
                    onChange={(e) => setNewTicket({ ...newTicket, message: e.target.value })}
                    placeholder="Provide detailed information about your issue..."
                    rows={6}
                    className="mt-2"
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button
                    onClick={submitTicket}
                    disabled={submitting || !newTicket.category}
                    className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600"
                  >
                    {submitting ? "Creating..." : "Create Ticket"}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Tickets</p>
                  <p className="text-3xl font-bold text-gray-900">{ticketStats.total}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <MessageCircle className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Open</p>
                  <p className="text-3xl font-bold text-red-600">{ticketStats.open}</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending</p>
                  <p className="text-3xl font-bold text-blue-600">{ticketStats.pending}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">In Progress</p>
                  <p className="text-3xl font-bold text-yellow-600">{ticketStats.inProgress}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <AlertCircle className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Resolved</p>
                  <p className="text-3xl font-bold text-green-600">{ticketStats.resolved}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="tickets" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 bg-white/80 backdrop-blur-sm">
            <TabsTrigger
              value="tickets"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-green-500 data-[state=active]:text-white"
            >
              My Tickets
            </TabsTrigger>
            <TabsTrigger
              value="help"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-green-500 data-[state=active]:text-white"
            >
              Help Center
            </TabsTrigger>
          </TabsList>

          <TabsContent value="tickets" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900">Support Tickets</CardTitle>
                <CardDescription className="text-gray-600">View and manage your support requests</CardDescription>
              </CardHeader>
              <CardContent>
                {tickets.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <MessageCircle className="h-12 w-12 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No support tickets</h3>
                    <p className="text-gray-600 mb-6 max-w-md mx-auto">
                      You haven't created any support tickets yet. Create your first ticket to get help from our support
                      team.
                    </p>
                    <Button
                      onClick={() => setIsCreateDialogOpen(true)}
                      className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Create Your First Ticket
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {tickets.map((ticket) => {
                      const StatusIcon = statusConfig[ticket.status].icon
                      const category = categories.find((c) => c.id === ticket.category)
                      return (
                        <div
                          key={ticket.id}
                          className="border border-gray-200 rounded-xl p-6 hover:bg-gray-50 cursor-pointer transition-all duration-200 hover:shadow-md"
                          onClick={() => fetchTicketDetails(ticket.id)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-3">
                                <h3 className="font-semibold text-gray-900 text-lg">{ticket.subject}</h3>
                                <Badge className={`${statusConfig[ticket.status].color} text-white px-3 py-1`}>
                                  <StatusIcon className="h-3 w-3 mr-1" />
                                  {statusConfig[ticket.status].label}
                                </Badge>
                                <Badge className={`${priorityConfig[ticket.priority].color} text-white px-3 py-1`}>
                                  <Flag className="h-3 w-3 mr-1" />
                                  {priorityConfig[ticket.priority].label}
                                </Badge>
                              </div>
                              <div className="flex items-center space-x-6 text-sm text-gray-600">
                                <span className="flex items-center">
                                  {category?.icon && <category.icon className="h-4 w-4 mr-2" />}
                                  {category?.name || ticket.category}
                                </span>
                                <span className="flex items-center">
                                  <Calendar className="h-4 w-4 mr-2" />
                                  {new Date(ticket.created_at).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="help">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center text-xl font-bold text-gray-900">
                    <HelpCircle className="h-6 w-6 mr-3 text-blue-600" />
                    Frequently Asked Questions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    {[
                      {
                        question: "How do I reset my password?",
                        answer:
                          "You can reset your password by clicking the 'Forgot Password' link on the login page. We'll send you an email with instructions to create a new password.",
                      },
                      {
                        question: "How do I update my profile information?",
                        answer:
                          "Go to your Dashboard and click on 'Profile' in the navigation menu. You can update your personal information, contact details, and preferences there.",
                      },
                      {
                        question: "How do I contact support?",
                        answer:
                          "You can create a support ticket using the 'Create New Ticket' button above, or contact us directly using the information in the Contact section.",
                      },
                      {
                        question: "What are your response times?",
                        answer:
                          "We typically respond to tickets within 2-4 hours during business hours. Urgent issues are prioritized and handled immediately.",
                      },
                    ].map((faq, index) => (
                      <details key={index} className="group">
                        <summary className="flex cursor-pointer items-center justify-between rounded-lg bg-gray-50 p-4 font-medium hover:bg-gray-100 transition-colors">
                          {faq.question}
                          <Plus className="h-4 w-4 group-open:rotate-45 transition-transform" />
                        </summary>
                        <div className="mt-3 px-4 pb-4">
                          <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                        </div>
                      </details>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center text-xl font-bold text-gray-900">
                    <Phone className="h-6 w-6 mr-3 text-green-600" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Email Support</p>
                        <p className="text-gray-600">support@vp-investments.eu</p>
                        <p className="text-sm text-gray-500 mt-1">Response within 2-4 hours</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 p-4 bg-green-50 rounded-lg">
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Phone className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Phone Support</p>
                        <p className="text-gray-600">+1 (555) 123-4567</p>
                        <p className="text-sm text-gray-500 mt-1">Available 24/7</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4 p-4 bg-purple-50 rounded-lg">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Clock className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Business Hours</p>
                        <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                        <p className="text-sm text-gray-500 mt-1">Emergency support available 24/7</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center space-x-2 text-amber-600 mb-2">
                      <Star className="h-4 w-4" />
                      <span className="font-semibold text-sm">Premium Support</span>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      For urgent issues outside business hours, please create a support ticket with "Urgent" priority
                      and we'll respond immediately.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Ticket Details Dialog */}
        {selectedTicket && (
          <Dialog open={!!selectedTicket} onOpenChange={() => setSelectedTicket(null)}>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="flex items-center space-x-3 text-xl">
                  <span>{selectedTicket.subject}</span>
                  <Badge className={`${statusConfig[selectedTicket.status].color} text-white`}>
                    {statusConfig[selectedTicket.status].label}
                  </Badge>
                  <Badge className={`${priorityConfig[selectedTicket.priority].color} text-white`}>
                    {priorityConfig[selectedTicket.priority].label}
                  </Badge>
                </DialogTitle>
                <DialogDescription>
                  Ticket #{selectedTicket.id} • Created {new Date(selectedTicket.created_at).toLocaleString()}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6">
                {/* Original Message */}
                <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 border border-blue-200">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">{user.name?.charAt(0) || user.email.charAt(0)}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900">{user.name || user.email}</span>
                      <p className="text-sm text-gray-500">{new Date(selectedTicket.created_at).toLocaleString()}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{selectedTicket.message}</p>
                </div>

                {/* Messages */}
                {selectedTicket.messages && selectedTicket.messages.length > 0 && (
                  <div className="space-y-4">
                    {selectedTicket.messages.map((message) => (
                      <div
                        key={message.id}
                        className={`rounded-xl p-6 ${
                          message.is_admin
                            ? "bg-gradient-to-r from-gray-50 to-blue-50 border border-blue-200"
                            : "bg-gradient-to-r from-green-50 to-blue-50 border border-green-200"
                        }`}
                      >
                        <div className="flex items-center space-x-3 mb-4">
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${
                              message.is_admin
                                ? "bg-gradient-to-r from-gray-600 to-blue-600"
                                : "bg-gradient-to-r from-blue-600 to-green-500"
                            }`}
                          >
                            <span className="text-white font-semibold">
                              {message.is_admin
                                ? message.admin_name?.charAt(0) || "S"
                                : user.name?.charAt(0) || user.email.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <span className="font-semibold text-gray-900">
                              {message.is_admin ? message.admin_name || "Support Team" : user.name || user.email}
                            </span>
                            <p className="text-sm text-gray-500">{new Date(message.created_at).toLocaleString()}</p>
                          </div>
                        </div>
                        <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{message.message}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Reply Form */}
                {selectedTicket.status !== "closed" && (
                  <div className="border-t pt-6">
                    <Label htmlFor="reply" className="text-base font-semibold text-gray-900 mb-3 block">
                      Add Reply
                    </Label>
                    <Textarea
                      id="reply"
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
                      placeholder="Type your reply..."
                      rows={4}
                      className="mb-4"
                    />
                    <div className="flex justify-end">
                      <Button
                        onClick={submitReply}
                        disabled={submitting || !replyMessage.trim()}
                        className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        {submitting ? "Sending..." : "Send Reply"}
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}

export { DashboardSupportClient }
