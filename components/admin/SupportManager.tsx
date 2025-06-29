"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MessageSquare, RefreshCw, Send, User, Zap, CreditCard, Settings, Shield, HelpCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface SupportTicket {
  id: string
  ticket_number: string
  subject: string
  message: string
  category: string
  priority: string
  status: string
  user_name: string
  user_email: string
  user_id?: string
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

export default function SupportManager() {
  const { toast } = useToast()
  const [tickets, setTickets] = useState<SupportTicket[]>([])
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null)
  const [ticketMessages, setTicketMessages] = useState<SupportMessage[]>([])
  const [showTicketDialog, setShowTicketDialog] = useState(false)
  const [loading, setLoading] = useState(true)
  const [replyMessage, setReplyMessage] = useState("")
  const [newStatus, setNewStatus] = useState("")
  const [submittingReply, setSubmittingReply] = useState(false)

  const fetchTickets = async () => {
    try {
      setLoading(true)
      console.log("🎫 Admin: Fetching all support tickets...")

      const response = await fetch("/api/admin/support")
      if (response.ok) {
        const data = await response.json()
        setTickets(data.tickets || [])
        console.log("🎫 Admin: Fetched", data.tickets?.length || 0, "tickets")
      } else {
        console.error("🎫 Admin: Failed to fetch tickets:", response.status)
        toast({
          title: "Error",
          description: "Failed to fetch support tickets",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("🎫 Admin: Error fetching tickets:", error)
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
      console.log("🎫 Admin: Fetching ticket details for:", ticketId)

      const response = await fetch(`/api/admin/support/${ticketId}`)
      if (response.ok) {
        const data = await response.json()
        console.log("🎫 Admin: Ticket data received:", data.ticket)
        console.log("🎫 Admin: Messages received:", data.messages)

        setSelectedTicket(data.ticket)
        setTicketMessages(data.messages || [])
        setNewStatus(data.ticket.status)
        setShowTicketDialog(true)
        console.log("🎫 Admin: Fetched ticket details:", data.ticket.ticket_number)
      } else {
        console.error("🎫 Admin: Failed to fetch ticket details:", response.status)
        const errorData = await response.json()
        console.error("🎫 Admin: Error details:", errorData)
        toast({
          title: "Error",
          description: "Failed to fetch ticket details",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("🎫 Admin: Error fetching ticket details:", error)
      toast({
        title: "Error",
        description: "Failed to fetch ticket details",
        variant: "destructive",
      })
    }
  }

  const updateTicketStatus = async () => {
    if (!selectedTicket || !newStatus) return

    try {
      console.log("🎫 Admin: Updating ticket status:", selectedTicket.id, "to", newStatus)

      const response = await fetch(`/api/admin/support/${selectedTicket.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        console.log("🎫 Admin: ✅ Ticket status updated")
        await fetchTickets()
        await fetchTicketDetails(selectedTicket.id)
        toast({
          title: "Success",
          description: "Ticket status updated successfully",
        })
      } else {
        const errorData = await response.json()
        console.error("🎫 Admin: Failed to update ticket status:", errorData)
        throw new Error(errorData.error || "Failed to update ticket status")
      }
    } catch (error) {
      console.error("🎫 Admin: Error updating ticket status:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to update ticket status",
        variant: "destructive",
      })
    }
  }

  const submitReply = async () => {
    if (!selectedTicket || !replyMessage.trim()) {
      console.log("🎫 Admin: Cannot submit reply - missing ticket or message")
      return
    }

    try {
      setSubmittingReply(true)
      console.log("🎫 Admin: Submitting admin reply to ticket:", selectedTicket.id)
      console.log("🎫 Admin: Reply message:", replyMessage.substring(0, 100))

      const response = await fetch(`/api/admin/support/${selectedTicket.id}/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: replyMessage,
          is_internal: true,
          admin_name: "Admin Support",
        }),
      })

      console.log("🎫 Admin: Reply response status:", response.status)

      if (response.ok) {
        const responseData = await response.json()
        console.log("🎫 Admin: ✅ Admin reply submitted successfully:", responseData)
        setReplyMessage("")
        await fetchTicketDetails(selectedTicket.id)
        await fetchTickets()
        toast({
          title: "Success",
          description: "Reply sent successfully",
        })
      } else {
        const errorData = await response.json()
        console.error("🎫 Admin: Failed to submit reply:", errorData)
        throw new Error(errorData.error || "Failed to send reply")
      }
    } catch (error) {
      console.error("🎫 Admin: Error sending reply:", error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send reply",
        variant: "destructive",
      })
    } finally {
      setSubmittingReply(false)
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

  const getInitials = (name: string | undefined | null): string => {
    if (!name || typeof name !== "string") return "?"
    return name.charAt(0).toUpperCase()
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <RefreshCw className="h-8 w-8 animate-spin" />
          <span className="ml-2">Loading support tickets...</span>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Support Management</h2>
          <p className="text-muted-foreground">Manage customer support tickets and responses</p>
        </div>
        <Button onClick={fetchTickets} variant="outline">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Support Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tickets</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{tickets.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Tickets</CardTitle>
            <MessageSquare className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">{tickets.filter((t) => t.status === "open").length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <MessageSquare className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-500">
              {tickets.filter((t) => t.status === "in_progress").length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved</CardTitle>
            <MessageSquare className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">
              {tickets.filter((t) => t.status === "resolved").length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tickets Table */}
      <Card>
        <CardHeader>
          <CardTitle>Support Tickets</CardTitle>
          <CardDescription>All customer support tickets</CardDescription>
        </CardHeader>
        <CardContent>
          {tickets.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No support tickets found</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ticket #</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Customer</TableHead>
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
                      <div>
                        <div className="font-medium">{ticket.user_name || ticket.name || "Unknown User"}</div>
                        <div className="text-sm text-muted-foreground">{ticket.user_email || ticket.email}</div>
                      </div>
                    </TableCell>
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

      {/* Ticket Details Dialog */}
      <Dialog open={showTicketDialog} onOpenChange={setShowTicketDialog}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              Ticket #{selectedTicket?.ticket_number} - {selectedTicket?.subject}
            </DialogTitle>
            <DialogDescription>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-2">
                  {selectedTicket && getCategoryIcon(selectedTicket.category)}
                  <span>{selectedTicket?.category}</span>
                </div>
                {selectedTicket && getPriorityBadge(selectedTicket.priority)}
                {selectedTicket && getStatusBadge(selectedTicket.status)}
                <span>
                  Customer: {selectedTicket?.user_name || selectedTicket?.name || "Unknown"} (
                  {selectedTicket?.user_email || selectedTicket?.email})
                </span>
              </div>
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Status Update */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <Label htmlFor="status">Update Status</Label>
                    <Select value={newStatus} onValueChange={setNewStatus}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="open">Open</SelectItem>
                        <SelectItem value="in_progress">In Progress</SelectItem>
                        <SelectItem value="waiting_customer">Waiting for Customer</SelectItem>
                        <SelectItem value="resolved">Resolved</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={updateTicketStatus} disabled={newStatus === selectedTicket?.status}>
                    Update Status
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Original Message */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {getInitials(selectedTicket?.user_name || selectedTicket?.name)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-medium">
                        {selectedTicket?.user_name || selectedTicket?.name || "Unknown User"}
                      </span>
                      <Badge variant="outline">Customer</Badge>
                      <span className="text-xs text-muted-foreground">
                        {selectedTicket && new Date(selectedTicket.created_at).toLocaleString()}
                      </span>
                    </div>
                    <p className="whitespace-pre-wrap">{selectedTicket?.message}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Messages */}
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {ticketMessages.length === 0 ? (
                <div className="text-center py-4 text-muted-foreground">
                  <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>No additional messages</p>
                </div>
              ) : (
                ticketMessages.map((message) => (
                  <Card key={message.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                            message.is_internal ? "bg-purple-500" : "bg-blue-500"
                          }`}
                        >
                          {message.is_internal ? getInitials(message.admin_name) : getInitials(message.user_name)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-medium">
                              {message.is_internal ? message.admin_name || "Support" : message.user_name || "Customer"}
                            </span>
                            <Badge variant={message.is_internal ? "default" : "outline"}>
                              {message.is_internal ? "Support" : "Customer"}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {new Date(message.created_at).toLocaleString()}
                            </span>
                          </div>
                          <p className="whitespace-pre-wrap">{message.message}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>

            {/* Reply Form */}
            <Card>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <Label htmlFor="reply">Admin Reply</Label>
                  <Textarea
                    id="reply"
                    value={replyMessage}
                    onChange={(e) => setReplyMessage(e.target.value)}
                    placeholder="Type your reply to the customer..."
                    rows={4}
                    disabled={submittingReply}
                  />
                  <Button onClick={submitReply} disabled={!replyMessage.trim() || submittingReply} className="w-full">
                    {submittingReply ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Sending Reply...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Send Reply to Customer
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
