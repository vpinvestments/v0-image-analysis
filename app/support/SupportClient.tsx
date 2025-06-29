"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  MessageSquare,
  Phone,
  Mail,
  Shield,
  Clock,
  User,
  Zap,
  CreditCard,
  Settings,
  HelpCircle,
  Send,
  RefreshCw,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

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
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("tickets")
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null)

  // Support ticket state
  const [tickets, setTickets] = useState<SupportTicket[]>([])
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null)
  const [ticketMessages, setTicketMessages] = useState<SupportMessage[]>([])
  const [showTicketDialog, setShowTicketDialog] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [replyMessage, setReplyMessage] = useState("")

  // New ticket form state
  const [newTicket, setNewTicket] = useState({
    subject: "",
    message: "",
    category: "",
    priority: "medium",
    name: "",
    email: "",
  })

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

  const faqData = [
    {
      question: "How do I reset my password?",
      answer:
        "You can reset your password by clicking the 'Forgot Password' link on the login page and following the instructions sent to your email.",
    },
    {
      question: "How long does KYC verification take?",
      answer:
        "KYC verification typically takes 1-3 business days. You'll receive an email notification once your verification is complete.",
    },
    {
      question: "What trading fees do you charge?",
      answer:
        "Our trading fees vary by volume and membership tier. Please check our fee schedule in your account settings for detailed information.",
    },
    {
      question: "How do I deposit funds?",
      answer:
        "You can deposit funds through bank transfer, credit card, or cryptocurrency. Go to your wallet section and select 'Deposit' to see available options.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Yes, we use industry-standard encryption and security measures to protect your data. We're also compliant with relevant financial regulations.",
    },
  ]

  // Support ticket functions
  const fetchTickets = async () => {
    try {
      console.log("🎫 Support: Fetching support tickets...")
      const response = await fetch("/api/support/tickets")
      if (response.ok) {
        const data = await response.json()
        setTickets(data.tickets || [])
        console.log("🎫 Support: Fetched", data.tickets?.length || 0, "tickets")
      } else {
        console.error("🎫 Support: Failed to fetch tickets:", response.status)
      }
    } catch (error) {
      console.error("🎫 Support: Error fetching tickets:", error)
      toast({
        title: "Error",
        description: "Failed to fetch support tickets",
        variant: "destructive",
      })
    }
  }

  const fetchTicketDetails = async (ticketId: string) => {
    try {
      console.log("🎫 Support: Fetching ticket details for:", ticketId)
      const response = await fetch(`/api/support/tickets/${ticketId}`)
      if (response.ok) {
        const data = await response.json()
        setSelectedTicket(data.ticket)
        setTicketMessages(data.messages || [])
        setShowTicketDialog(true)
        console.log("🎫 Support: Fetched ticket details:", data.ticket.ticket_number)
      } else {
        console.error("🎫 Support: Failed to fetch ticket details:", response.status)
      }
    } catch (error) {
      console.error("🎫 Support: Error fetching ticket details:", error)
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
      console.log("🎫 Support: Submitting support ticket:", newTicket)

      const response = await fetch("/api/support/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTicket),
      })

      if (response.ok) {
        const data = await response.json()
        const createdTicket = data.ticket
        console.log("🎫 Support: ✅ Support ticket created:", createdTicket.ticket_number)

        // Show success toast with ticket number
        toast({
          title: "✅ Support Ticket Created!",
          description: (
            <div className="space-y-2">
              <p>Ticket #{createdTicket.ticket_number} has been created successfully.</p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setActiveTab("tickets")
                  // Small delay to ensure tab switch happens
                  setTimeout(() => {
                    const element = document.getElementById("support-tickets-section")
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" })
                    }
                  }, 100)
                }}
                className="mt-2"
              >
                View My Tickets
              </Button>
            </div>
          ),
          duration: 8000, // Show for 8 seconds
        })

        // Update local state immediately for better UX
        setTickets((prevTickets) => [createdTicket, ...prevTickets])

        // Reset form
        setNewTicket({
          subject: "",
          message: "",
          category: "",
          priority: "medium",
          name: "",
          email: "",
        })

        // Switch to tickets tab after a short delay
        setTimeout(() => {
          setActiveTab("tickets")
        }, 2000)
      } else {
        const errorData = await response.json()
        console.error("🎫 Support: Failed to submit ticket:", errorData)
        throw new Error(errorData.error || "Failed to submit ticket")
      }
    } catch (error) {
      console.error("🎫 Support: Error submitting ticket:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to submit support ticket",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const submitReply = async () => {
    if (!selectedTicket || !replyMessage.trim()) return

    try {
      console.log("🎫 Support: Submitting reply to ticket:", selectedTicket.id)

      const response = await fetch(`/api/support/tickets/${selectedTicket.id}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: replyMessage }),
      })

      if (response.ok) {
        console.log("🎫 Support: ✅ Reply submitted")
        setReplyMessage("")
        fetchTicketDetails(selectedTicket.id)
        fetchTickets()
        toast({
          title: "Success",
          description: "Reply sent successfully",
        })
      } else {
        const errorData = await response.json()
        console.error("🎫 Support: Failed to submit reply:", errorData)
        throw new Error(errorData.error || "Failed to send reply")
      }
    } catch (error) {
      console.error("🎫 Support: Error sending reply:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send reply",
        variant: "destructive",
      })
    }
  }

  useEffect(() => {
    fetchTickets()
  }, [])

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-4 mb-8">
          <h1 className="text-4xl font-bold text-white">Support Center</h1>
          <p className="text-slate-300 max-w-2xl mx-auto">
            Get help with your account, trading, and technical issues. Our support team is here to assist you 24/7.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/10 backdrop-blur-md border border-white/20">
            <TabsTrigger value="tickets" className="data-[state=active]:bg-white/20 text-white">
              My Tickets
            </TabsTrigger>
            <TabsTrigger value="new" className="data-[state=active]:bg-white/20 text-white">
              Submit Ticket
            </TabsTrigger>
            <TabsTrigger value="help" className="data-[state=active]:bg-white/20 text-white">
              Help Center
            </TabsTrigger>
          </TabsList>

          {/* My Tickets Tab */}
          <TabsContent value="tickets" className="space-y-6" id="support-tickets-section">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold text-white">My Support Tickets</h2>
              <Button
                onClick={fetchTickets}
                variant="outline"
                size="sm"
                className="border-white/20 text-white hover:bg-white/10 bg-transparent"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>

            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                {tickets.length === 0 ? (
                  <div className="text-center py-8 text-slate-300">
                    <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No support tickets found</p>
                    <p className="text-sm">Submit a new ticket to get help from our support team</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow className="border-white/20">
                        <TableHead className="text-slate-300">Ticket #</TableHead>
                        <TableHead className="text-slate-300">Subject</TableHead>
                        <TableHead className="text-slate-300">Category</TableHead>
                        <TableHead className="text-slate-300">Priority</TableHead>
                        <TableHead className="text-slate-300">Status</TableHead>
                        <TableHead className="text-slate-300">Created</TableHead>
                        <TableHead className="text-slate-300">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tickets.map((ticket) => (
                        <TableRow key={ticket.id} className="border-white/10">
                          <TableCell className="font-mono text-sm text-white">{ticket.ticket_number}</TableCell>
                          <TableCell className="max-w-xs truncate text-white">{ticket.subject}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {getCategoryIcon(ticket.category)}
                              <Badge variant="outline" className="text-white border-white/20">
                                {ticket.category}
                              </Badge>
                            </div>
                          </TableCell>
                          <TableCell>{getPriorityBadge(ticket.priority)}</TableCell>
                          <TableCell>{getStatusBadge(ticket.status)}</TableCell>
                          <TableCell className="text-white">
                            {new Date(ticket.created_at).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => fetchTicketDetails(ticket.id)}
                              className="border-white/20 text-white hover:bg-white/10"
                            >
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
            <h2 className="text-2xl font-semibold text-white">Submit New Ticket</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {categories.map((category) => (
                <Card
                  key={category.id}
                  className={`cursor-pointer transition-colors hover:bg-white/10 bg-white/5 border-white/20 ${
                    newTicket.category === category.id ? "ring-2 ring-blue-500" : ""
                  }`}
                  onClick={() => setNewTicket({ ...newTicket, category: category.id })}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      {getCategoryIcon(category.id)}
                      <h3 className="font-semibold text-white">{category.name}</h3>
                    </div>
                    <p className="text-sm text-slate-300">{category.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Ticket Details</CardTitle>
                <CardDescription className="text-slate-300">
                  Provide details about your issue to help us assist you better
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={submitTicket} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="text-white">
                        Name
                      </Label>
                      <Input
                        id="name"
                        value={newTicket.name}
                        onChange={(e) => setNewTicket({ ...newTicket, name: e.target.value })}
                        required
                        className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-white">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={newTicket.email}
                        onChange={(e) => setNewTicket({ ...newTicket, email: e.target.value })}
                        required
                        className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="subject" className="text-white">
                      Subject *
                    </Label>
                    <Input
                      id="subject"
                      value={newTicket.subject}
                      onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                      placeholder="Brief description of your issue"
                      required
                      className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                    />
                  </div>

                  <div>
                    <Label htmlFor="priority" className="text-white">
                      Priority
                    </Label>
                    <Select
                      value={newTicket.priority}
                      onValueChange={(value) => setNewTicket({ ...newTicket, priority: value })}
                    >
                      <SelectTrigger className="bg-white/10 border-white/20 text-white">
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
                    <Label htmlFor="message" className="text-white">
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      value={newTicket.message}
                      onChange={(e) => setNewTicket({ ...newTicket, message: e.target.value })}
                      placeholder="Describe your issue in detail..."
                      rows={6}
                      required
                      className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting || !newTicket.category}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  >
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
            <h2 className="text-2xl font-semibold text-white">Frequently Asked Questions</h2>

            <div className="space-y-4">
              {faqData.map((faq, index) => (
                <Card key={index} className="bg-white/10 backdrop-blur-md border-white/20">
                  <CardContent className="p-0">
                    <button
                      className="w-full p-4 text-left flex justify-between items-center hover:bg-white/5"
                      onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                    >
                      <span className="font-medium text-white">{faq.question}</span>
                      <span className="text-slate-400">{expandedFAQ === index ? "−" : "+"}</span>
                    </button>
                    {expandedFAQ === index && (
                      <div className="px-4 pb-4 text-slate-300 border-t border-white/10 pt-4">{faq.answer}</div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 text-white">
                  <Mail className="h-5 w-5 text-blue-400" />
                  <span>support@vpinvestments.com</span>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <Phone className="h-5 w-5 text-green-400" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <Clock className="h-5 w-5 text-purple-400" />
                  <span>Monday - Friday, 9:00 AM - 6:00 PM EST</span>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Ticket Details Dialog */}
        <Dialog open={showTicketDialog} onOpenChange={setShowTicketDialog}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-slate-900 border-white/20">
            <DialogHeader>
              <DialogTitle className="text-white">
                Ticket #{selectedTicket?.ticket_number} - {selectedTicket?.subject}
              </DialogTitle>
              <DialogDescription className="text-slate-300">
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-2">
                    {selectedTicket && getCategoryIcon(selectedTicket.category)}
                    <span>{selectedTicket?.category}</span>
                  </div>
                  {selectedTicket && getPriorityBadge(selectedTicket.priority)}
                  {selectedTicket && getStatusBadge(selectedTicket.status)}
                  <span>Created: {selectedTicket && new Date(selectedTicket.created_at).toLocaleDateString()}</span>
                </div>
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              {/* Original Message */}
              <Card className="bg-white/5 border-white/10">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {(selectedTicket?.subject || "U").charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium text-white">You</span>
                        <span className="text-xs text-slate-400">
                          {selectedTicket && new Date(selectedTicket.created_at).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-slate-300 whitespace-pre-wrap">{selectedTicket?.message}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Messages */}
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {ticketMessages.map((message) => (
                  <Card key={message.id} className="bg-white/5 border-white/10">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                            message.is_internal ? "bg-purple-500" : "bg-blue-500"
                          }`}
                        >
                          {message.is_internal
                            ? (message.admin_name || "A").charAt(0)
                            : (message.user_name || "U").charAt(0)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium text-white">
                              {message.is_internal ? message.admin_name || "Support" : message.user_name || "You"}
                            </span>
                            {message.is_internal && (
                              <Badge variant="outline" className="text-purple-400 border-purple-400/50">
                                Support
                              </Badge>
                            )}
                            <span className="text-xs text-slate-400">
                              {new Date(message.created_at).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-slate-300 whitespace-pre-wrap">{message.message}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Reply Form */}
              {selectedTicket?.status !== "closed" && (
                <Card className="bg-white/5 border-white/10">
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <Label htmlFor="reply" className="text-white">
                        Add Reply
                      </Label>
                      <Textarea
                        id="reply"
                        value={replyMessage}
                        onChange={(e) => setReplyMessage(e.target.value)}
                        placeholder="Type your reply..."
                        rows={3}
                        className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                      />
                      <Button
                        onClick={submitReply}
                        disabled={!replyMessage.trim()}
                        className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Send Reply
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
