"use client"

import { useState, useEffect } from "react"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, Plus, Edit, Trash2, Users, DollarSign, Calendar, AlertCircle, CheckCircle, Clock } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Competition {
  id: string
  title: string
  description: string
  status: "active" | "upcoming" | "ended"
  startDate: string
  endDate: string
  participants: number
  maxParticipants: number
  prizePool: number
  entryFee: number
  duration: string
  category: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  rules: string[]
  prizes: { position: string; reward: string; percentage: number }[]
  createdAt: string
  updatedAt: string
}

interface CompetitionFormData {
  title: string
  description: string
  status: string
  startDate: string
  endDate: string
  maxParticipants: string
  prizePool: string
  entryFee: string
  category: string
  difficulty: string
  rules: string[]
  prizes: { position: string; reward: string; percentage: number }[]
}

export function CompetitionsManager() {
  const [competitions, setCompetitions] = useState<Competition[]>([])
  const [loading, setLoading] = useState(true)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [editingCompetition, setEditingCompetition] = useState<Competition | null>(null)
  const [formData, setFormData] = useState<CompetitionFormData>({
    title: "",
    description: "",
    status: "upcoming",
    startDate: "",
    endDate: "",
    maxParticipants: "",
    prizePool: "",
    entryFee: "",
    category: "General Trading",
    difficulty: "Intermediate",
    rules: [""],
    prizes: [
      { position: "1st", reward: "", percentage: 50 },
      { position: "2nd", reward: "", percentage: 30 },
      { position: "3rd", reward: "", percentage: 20 },
    ],
  })
  const [submitting, setSubmitting] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchCompetitions()
  }, [])

  const fetchCompetitions = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/admin/competitions")
      const data = await response.json()

      if (data.success) {
        setCompetitions(data.competitions)
      } else {
        throw new Error(data.error)
      }
    } catch (error) {
      console.error("Error fetching competitions:", error)
      toast({
        title: "Error",
        description: "Failed to load competitions",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      status: "upcoming",
      startDate: "",
      endDate: "",
      maxParticipants: "",
      prizePool: "",
      entryFee: "",
      category: "General Trading",
      difficulty: "Intermediate",
      rules: [""],
      prizes: [
        { position: "1st", reward: "", percentage: 50 },
        { position: "2nd", reward: "", percentage: 30 },
        { position: "3rd", reward: "", percentage: 20 },
      ],
    })
  }

  const handleCreateCompetition = async () => {
    try {
      setSubmitting(true)

      // Validate form
      if (!formData.title || !formData.description || !formData.startDate || !formData.endDate) {
        toast({
          title: "Validation Error",
          description: "Please fill in all required fields",
          variant: "destructive",
        })
        return
      }

      // Calculate prize rewards based on prize pool
      const prizePool = Number.parseFloat(formData.prizePool)
      const updatedPrizes = formData.prizes.map((prize) => ({
        ...prize,
        reward: `$${((prizePool * prize.percentage) / 100).toLocaleString()}`,
      }))

      const response = await fetch("/api/admin/competitions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          prizes: updatedPrizes,
          rules: formData.rules.filter((rule) => rule.trim() !== ""),
        }),
      })

      const data = await response.json()

      if (data.success) {
        toast({
          title: "Success",
          description: data.message,
        })
        setIsCreateModalOpen(false)
        resetForm()
        fetchCompetitions()
      } else {
        throw new Error(data.error)
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create competition",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const handleEditCompetition = async () => {
    if (!editingCompetition) return

    try {
      setSubmitting(true)

      // Calculate prize rewards based on prize pool
      const prizePool = Number.parseFloat(formData.prizePool)
      const updatedPrizes = formData.prizes.map((prize) => ({
        ...prize,
        reward: `$${((prizePool * prize.percentage) / 100).toLocaleString()}`,
      }))

      const response = await fetch(`/api/admin/competitions/${editingCompetition.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          prizes: updatedPrizes,
          rules: formData.rules.filter((rule) => rule.trim() !== ""),
        }),
      })

      const data = await response.json()

      if (data.success) {
        toast({
          title: "Success",
          description: data.message,
        })
        setIsEditModalOpen(false)
        setEditingCompetition(null)
        resetForm()
        fetchCompetitions()
      } else {
        throw new Error(data.error)
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to update competition",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteCompetition = async (id: string) => {
    if (!confirm("Are you sure you want to delete this competition?")) return

    try {
      const response = await fetch(`/api/admin/competitions/${id}`, {
        method: "DELETE",
      })

      const data = await response.json()

      if (data.success) {
        toast({
          title: "Success",
          description: data.message,
        })
        fetchCompetitions()
      } else {
        throw new Error(data.error)
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete competition",
        variant: "destructive",
      })
    }
  }

  const openEditModal = (competition: Competition) => {
    setEditingCompetition(competition)
    setFormData({
      title: competition.title,
      description: competition.description,
      status: competition.status,
      startDate: new Date(competition.startDate).toISOString().slice(0, 16),
      endDate: new Date(competition.endDate).toISOString().slice(0, 16),
      maxParticipants: competition.maxParticipants.toString(),
      prizePool: competition.prizePool.toString(),
      entryFee: competition.entryFee.toString(),
      category: competition.category,
      difficulty: competition.difficulty,
      rules: competition.rules.length > 0 ? competition.rules : [""],
      prizes:
        competition.prizes.length > 0
          ? competition.prizes
          : [
              { position: "1st", reward: "", percentage: 50 },
              { position: "2nd", reward: "", percentage: 30 },
              { position: "3rd", reward: "", percentage: 20 },
            ],
    })
    setIsEditModalOpen(true)
  }

  const addRule = () => {
    setFormData((prev) => ({
      ...prev,
      rules: [...prev.rules, ""],
    }))
  }

  const updateRule = (index: number, value: string) => {
    setFormData((prev) => ({
      ...prev,
      rules: prev.rules.map((rule, i) => (i === index ? value : rule)),
    }))
  }

  const removeRule = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      rules: prev.rules.filter((_, i) => i !== index),
    }))
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "upcoming":
        return <Clock className="h-4 w-4 text-blue-500" />
      case "ended":
        return <AlertCircle className="h-4 w-4 text-gray-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "upcoming":
        return "bg-blue-100 text-blue-800"
      case "ended":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800"
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800"
      case "Advanced":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const CompetitionForm = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Title *</label>
          <Input
            value={formData.title}
            onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
            placeholder="Competition title"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Category</label>
          <Select
            value={formData.category}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="General Trading">General Trading</SelectItem>
              <SelectItem value="DeFi">DeFi</SelectItem>
              <SelectItem value="Futures">Futures</SelectItem>
              <SelectItem value="Scalping">Scalping</SelectItem>
              <SelectItem value="Education">Education</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Description *</label>
        <Textarea
          value={formData.description}
          onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
          placeholder="Competition description"
          rows={3}
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Status</label>
          <Select
            value={formData.status}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, status: value }))}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="upcoming">Upcoming</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="ended">Ended</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Difficulty</label>
          <Select
            value={formData.difficulty}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, difficulty: value }))}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Beginner">Beginner</SelectItem>
              <SelectItem value="Intermediate">Intermediate</SelectItem>
              <SelectItem value="Advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Max Participants *</label>
          <Input
            type="number"
            value={formData.maxParticipants}
            onChange={(e) => setFormData((prev) => ({ ...prev, maxParticipants: e.target.value }))}
            placeholder="500"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Start Date *</label>
          <Input
            type="datetime-local"
            value={formData.startDate}
            onChange={(e) => setFormData((prev) => ({ ...prev, startDate: e.target.value }))}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">End Date *</label>
          <Input
            type="datetime-local"
            value={formData.endDate}
            onChange={(e) => setFormData((prev) => ({ ...prev, endDate: e.target.value }))}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Prize Pool ($) *</label>
          <Input
            type="number"
            step="0.01"
            value={formData.prizePool}
            onChange={(e) => setFormData((prev) => ({ ...prev, prizePool: e.target.value }))}
            placeholder="50000"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Entry Fee ($) *</label>
          <Input
            type="number"
            step="0.01"
            value={formData.entryFee}
            onChange={(e) => setFormData((prev) => ({ ...prev, entryFee: e.target.value }))}
            placeholder="100"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Rules</label>
        <div className="space-y-2">
          {formData.rules.map((rule, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={rule}
                onChange={(e) => updateRule(index, e.target.value)}
                placeholder="Enter competition rule"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => removeRule(index)}
                disabled={formData.rules.length === 1}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button type="button" variant="outline" size="sm" onClick={addRule}>
            <Plus className="h-4 w-4 mr-2" />
            Add Rule
          </Button>
        </div>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-48 mb-4"></div>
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
          <h2 className="text-2xl font-bold">Competition Management</h2>
          <p className="text-gray-600">Create and manage trading competitions</p>
        </div>
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}>
              <Plus className="h-4 w-4 mr-2" />
              Create Competition
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Competition</DialogTitle>
            </DialogHeader>
            <CompetitionForm />
            <div className="flex justify-end space-x-2 pt-4">
              <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateCompetition} disabled={submitting}>
                {submitting ? "Creating..." : "Create Competition"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Competitions</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="ended">Ended</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {competitions.length === 0 ? (
            <Card className="p-8 text-center">
              <Trophy className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No competitions found</h3>
              <p className="text-gray-500 mb-4">Create your first competition to get started</p>
              <Button onClick={() => setIsCreateModalOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create Competition
              </Button>
            </Card>
          ) : (
            <div className="grid gap-4">
              {competitions.map((competition) => (
                <Card key={competition.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <CardTitle className="text-xl">{competition.title}</CardTitle>
                          {getStatusIcon(competition.status)}
                          <Badge className={getStatusColor(competition.status)}>{competition.status}</Badge>
                          <Badge className={getDifficultyColor(competition.difficulty)}>{competition.difficulty}</Badge>
                        </div>
                        <p className="text-gray-600 mb-2">{competition.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {new Date(competition.startDate).toLocaleDateString()} -{" "}
                            {new Date(competition.endDate).toLocaleDateString()}
                          </span>
                          <span className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {competition.participants}/{competition.maxParticipants} participants
                          </span>
                          <span className="flex items-center">
                            <DollarSign className="h-4 w-4 mr-1" />${competition.prizePool.toLocaleString()} prize pool
                          </span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" onClick={() => openEditModal(competition)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDeleteCompetition(competition.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="active" className="space-y-4">
          <div className="grid gap-4">
            {competitions
              .filter((c) => c.status === "active")
              .map((competition) => (
                <Card key={competition.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <CardTitle className="text-xl">{competition.title}</CardTitle>
                          {getStatusIcon(competition.status)}
                          <Badge className={getStatusColor(competition.status)}>{competition.status}</Badge>
                        </div>
                        <p className="text-gray-600">{competition.description}</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" onClick={() => openEditModal(competition)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDeleteCompetition(competition.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-4">
          <div className="grid gap-4">
            {competitions
              .filter((c) => c.status === "upcoming")
              .map((competition) => (
                <Card key={competition.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <CardTitle className="text-xl">{competition.title}</CardTitle>
                          {getStatusIcon(competition.status)}
                          <Badge className={getStatusColor(competition.status)}>{competition.status}</Badge>
                        </div>
                        <p className="text-gray-600">{competition.description}</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" onClick={() => openEditModal(competition)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDeleteCompetition(competition.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
          </div>
        </TabsContent>

        <TabsContent value="ended" className="space-y-4">
          <div className="grid gap-4">
            {competitions
              .filter((c) => c.status === "ended")
              .map((competition) => (
                <Card key={competition.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <CardTitle className="text-xl">{competition.title}</CardTitle>
                          {getStatusIcon(competition.status)}
                          <Badge className={getStatusColor(competition.status)}>{competition.status}</Badge>
                        </div>
                        <p className="text-gray-600">{competition.description}</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" onClick={() => openEditModal(competition)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDeleteCompetition(competition.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Edit Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Competition</DialogTitle>
          </DialogHeader>
          <CompetitionForm />
          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditCompetition} disabled={submitting}>
              {submitting ? "Updating..." : "Update Competition"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default CompetitionsManager
