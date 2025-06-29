"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FluidContainer } from "@/components/fluid-container"
import { useAuth } from "@/lib/auth-context"
import { toast } from "@/hooks/use-toast"
import {
  MessageSquare,
  RefreshCw,
  Send,
  Clock,
  User,
  Mail,
  Phone,
  HelpCircle,
  FileText,
  Zap,
  Shield,
  CreditCard,
  Settings,
} from "lucide-react"

interface SupportTicket {
  id: string
  ticket_number: string
  subject: string
  message: string
  category: string
  priority: string
  status: string
  created_at: string
  updated_at: string
}

interface SupportMessage {
  id: string
  message: string
  is_internal: boolean
  user_name?: string
  admin_name?: string
  created_at: string
}

interface SupportCategory {
  id: string
  name: string
  description: string
  icon: string
}

export default function SupportClient() {
  const { user } = useAuth()
  const [tickets, setTickets] = useState<SupportTicket[]>([])
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null)
  const [ticketMessages, setTicketMessages] = useState<SupportMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [showTicketDialog, setShowTicketDialog] = useState(false)

  // New ticket form state
  const [newTicket, setNewTicket] = useState({
    subject: "",
    message: "",
    category: "",
    priority: "medium",
    name: user?.name || "",
    email: user?.email || "",
  })

  // Reply form state
  const [replyMessage, setReplyMessage] = useState("")

  const categories: SupportCategory[] = [
    { id: "account", name: "Account Issues", description: "Login, registration, profile problems", icon: "User" },
    { id: "trading", name: "Trading Support", description: "Trading platform, orders, positions", icon: "Zap" },
    {
      id: "payments",
      name: "Payments & Billing",
      description: "Deposits, withdrawals, billing issues",
      icon: "CreditCard",
    },
    { id: "technical", name: "Technical Issues", description: "Website bugs, app problems", icon: "Settings" },
    { id: "security", name: "Security Concerns", description: "Account security, suspicious activity", icon: "Shield" },
    { id: "general", name: "General Inquiry", description: "Other questions and feedback", icon: "HelpCircle" },
  ]

  const fetchTickets = async () => {
    if (!user) return

    try {
      setLoading(true)
      const response = await fetch("/api/support/tickets")
      if (response.ok) {
        const data = await response.json()
        setTickets(data.tickets || [])
      }
    } catch (error) {
      console.error("Error fetching tickets:", error)
      toast({
        title: "Error",
        description: "Failed to fetch support tickets",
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
        setTicketMessages(data.messages || [])
        setShowTicketDialog(true)
      }
    } catch (error) {
      console.error("Error fetching ticket details:", error)
      toast({
        title: "Error",
        description: "Failed to fetch ticket details",
        variant: "destructive",
      })
    }
  }

  const submitTicket = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTicket.subject.trim() || !newTicket.message.trim() || !newTicket.category) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    try {
      setSubmitting(true)
      const response = await fetch("/api/support/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTicket),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Support ticket submitted successfully",
        })
        setNewTicket({
          subject: "",
          message: "",
          category: "",
          priority: "medium",
          name: user?.name || "",
          email: user?.email || "",
        })
        fetchTickets()
      } else {
        throw new Error("Failed to submit ticket")
      }
    } catch (error) {
      console.error("Error submitting ticket:", error)
      toast({
        title: "Error",
        description: "Failed to submit support ticket",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const submitReply = async () => {
    if (!selectedTicket || !replyMessage.trim()) return

    try {
      const response = await fetch(`/api/support/tickets/${selectedTicket.id}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: replyMessage }),
      })

      if (response.ok) {
        setReplyMessage("")
        fetchTicketDetails(selectedTicket.id)
        fetchTickets()
        toast({
          title: "Success",
          description: "Reply sent successfully",
        })
      }
    } catch (error) {
      console.error("Error sending reply:", error)
      toast({
        title: "Error",
        description: "Failed to send reply",
        variant: "destructive",
      })
    }
  }

  useEffect(() => {
    if (user) {
      fetchTickets()
    }
  }, [user])

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "destructive" | "outline" | "secondary"> = {
      open: "destructive",
      in_progress: "default",
      waiting_customer: "secondary",
      resolved: "outline",
      closed: "secondary",
    }
    return <Badge variant={variants[status] || "default"}>{status.replace("_", " ")}</Badge>
  }

  const getPriorityBadge = (priority: string) => {
    const variants: Record<string, "default" | "destructive" | "outline" | "secondary"> = {
      low: "secondary",
      medium: "default",
      high: "destructive",
      urgent: "destructive",
    }
    return <Badge variant={variants[priority] || "default"}>{priority}</Badge>
  }

  const getCategoryIcon = (category: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      account: <User className="h-4 w-4" />,
      trading: <Zap className="h-4 w-4" />,
      payments: <CreditCard className="h-4 w-4" />,
      technical: <Settings className="h-4 w-4" />,
      security: <Shield className="h-4 w-4" />,
      general: <HelpCircle className="h-4 w-4" />,
    }
    return iconMap[category] || <HelpCircle className="h-4 w-4" />
  }

  if (!user) {
    return (
      <FluidContainer>
        <div className="min-h-screen flex items-center justify-center">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <CardTitle>Sign In Required</CardTitle>
              <CardDescription>Please sign in to access support</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button asChild>
                <a href="/login">Sign In</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </FluidContainer>
    )
  }

  return (
    <FluidContainer>
      <div className="py-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-gray-900">Support Center</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get help with your account, trading, and technical issues. Our support team is here to assist you.
          </p>
        </div>

        <Tabs defaultValue="tickets" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="tickets">My Tickets</TabsTrigger>
            <TabsTrigger value="new">Submit Ticket</TabsTrigger>
            <TabsTrigger value="help">Help Center</TabsTrigger>
          </TabsList>

          {/* My Tickets Tab */}
          <TabsContent value="tickets" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold">My Support Tickets</h2>
              <Button onClick={fetchTickets} variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>

            <Card>
              <CardContent className="p-6">
                {loading ? (
                  <div className="flex items-center justify-center py-8">
                    <RefreshCw className="h-8 w-8 animate-spin" />
                  </div>
                ) : tickets.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No support tickets found</p>
                    <p className="text-sm">Submit a new ticket to get help from our support team</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Ticket #</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Priority</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Created</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tickets.map((ticket) => (
                        <TableRow key={ticket.id}>
                          <TableCell className="font-mono text-sm">{ticket.ticket_number}</TableCell>
                          <TableCell className="max-w-xs truncate">{ticket.subject}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {getCategoryIcon(ticket.category)}
                              <Badge variant="outline">{ticket.category}</Badge>
                            </div>
                          </TableCell>
                          <TableCell>{getPriorityBadge(ticket.priority)}</TableCell>
                          <TableCell>{getStatusBadge(ticket.status)}</TableCell>
                          <TableCell>{new Date(ticket.created_at).toLocaleDateString()}</TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm" onClick={() => fetchTicketDetails(ticket.id)}>
                              View
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Submit Ticket Tab */}
          <TabsContent value="new" className="space-y-6">
            <h2 className="text-2xl font-semibold">Submit New Ticket</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {categories.map((category) => (
                <Card
                  key={category.id}
                  className={`cursor-pointer transition-colors hover:bg-gray-50 ${
                    newTicket.category === category.id ? "ring-2 ring-blue-500" : ""
                  }`}
                  onClick={() => setNewTicket({ ...newTicket, category: category.id })}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      {getCategoryIcon(category.id)}
                      <h3 className="font-semibold">{category.name}</h3>
                    </div>
                    <p className="text-sm text-gray-600">{category.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Ticket Details</CardTitle>
                <CardDescription>Provide details about your issue to help us assist you better</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={submitTicket} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        value={newTicket.name}
                        onChange={(e) => setNewTicket({ ...newTicket, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={newTicket.email}
                        onChange={(e) => setNewTicket({ ...newTicket, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      value={newTicket.subject}
                      onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                      placeholder="Brief description of your issue"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="priority">Priority</Label>
                    <Select
                      value={newTicket.priority}
                      onValueChange={(value) => setNewTicket({ ...newTicket, priority: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      value={newTicket.message}
                      onChange={(e) => setNewTicket({ ...newTicket, message: e.target.value })}
                      placeholder="Describe your issue in detail..."
                      rows={6}
                      required
                    />
                  </div>

                  <Button type="submit" disabled={submitting || !newTicket.category}>
                    {submitting ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Submit Ticket
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Help Center Tab */}
          <TabsContent value="help" className="space-y-6">
            <h2 className="text-2xl font-semibold">Help Center</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Frequently Asked Questions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold">How do I reset my password?</h4>
                    <p className="text-sm text-gray-600">
                      Go to the login page and click "Forgot Password" to receive a reset link via email.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold">How do I deposit funds?</h4>
                    <p className="text-sm text-gray-600">
                      Navigate to your dashboard and click on "Deposit" to see available payment methods.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold">Is my data secure?</h4>
                    <p className="text-sm text-gray-600">
                      Yes, we use industry-standard encryption and security measures to protect your data.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <div>
                      <p className="font-medium">Email Support</p>
                      <p className="text-sm text-gray-600">support@vpinvestments.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <div>
                      <p className="font-medium">Phone Support</p>
                      <p className="text-sm text-gray-600">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <div>
                      <p className="font-medium">Business Hours</p>
                      <p className="text-sm text-gray-600">Mon-Fri: 9AM-6PM EST</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Ticket Details Dialog */}
        <Dialog open={showTicketDialog} onOpenChange={setShowTicketDialog}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Ticket #{selectedTicket?.ticket_number}</DialogTitle>
              <DialogDescription>{selectedTicket?.subject}</DialogDescription>
            </DialogHeader>

            {selectedTicket && (
              <div className="space-y-6">
                {/* Ticket Info */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label>Category</Label>
                    <div className="mt-1 flex items-center gap-2">
                      {getCategoryIcon(selectedTicket.category)}
                      <Badge variant="outline">{selectedTicket.category}</Badge>
                    </div>
                  </div>
                  <div>
                    <Label>Priority</Label>
                    <div className="mt-1">{getPriorityBadge(selectedTicket.priority)}</div>
                  </div>
                  <div>
                    <Label>Status</Label>
                    <div className="mt-1">{getStatusBadge(selectedTicket.status)}</div>
                  </div>
                </div>

                {/* Messages */}
                <div className="space-y-4">
                  <Label>Conversation</Label>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {/* Original message */}
                    <div className="p-3 rounded-lg bg-gray-50">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          <span className="font-medium">You</span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {new Date(selectedTicket.created_at).toLocaleString()}
                        </span>
                      </div>
                      <div className="text-sm whitespace-pre-wrap">{selectedTicket.message}</div>
                    </div>

                    {/* Additional messages */}
                    {ticketMessages.map((message) => (
                      <div
                        key={message.id}
                        className={`p-3 rounded-lg ${
                          message.admin_name ? "bg-blue-50 border-l-4 border-blue-400" : "bg-gray-50"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span className="font-medium">{message.admin_name || "You"}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {new Date(message.created_at).toLocaleString()}
                          </span>
                        </div>
                        <div className="text-sm whitespace-pre-wrap">{message.message}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reply Form */}
                {selectedTicket.status !== "closed" && (
                  <div className="space-y-4">
                    <Label>Add Reply</Label>
                    <Textarea
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
                      placeholder="Type your reply here..."
                      rows={3}
                    />
                    <Button onClick={submitReply} disabled={!replyMessage.trim()}>
                      <Send className="h-4 w-4 mr-2" />
                      Send Reply
                    </Button>
                  </div>
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </FluidContainer>
  )
}
