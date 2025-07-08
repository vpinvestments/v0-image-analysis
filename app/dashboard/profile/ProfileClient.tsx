"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Camera, Upload, X, User, Mail, Calendar, Shield, Crown } from "lucide-react"
import { FluidContainer } from "@/components/fluid-container"

interface ProfileUser {
  id: string
  email: string
  name: string
  avatarUrl?: string
  investmentExperience?: string
  riskTolerance?: string
  kycStatus?: string
  createdAt?: Date
  isAdmin?: boolean
}

export default function ProfileClient({ user: initialUser }: { user: ProfileUser }) {
  const { user, token } = useAuth()
  const [profileData, setProfileData] = useState(initialUser)
  const [isEditing, setIsEditing] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [editForm, setEditForm] = useState({
    name: initialUser.name,
    email: initialUser.email,
  })
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Update profile data when user context changes
  useEffect(() => {
    if (user) {
      setProfileData(user)
      setEditForm({
        name: user.name,
        email: user.email,
      })
    }
  }, [user])

  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file || !token) return

    setIsUploading(true)

    try {
      const formData = new FormData()
      formData.append("avatar", file)

      const response = await fetch("/api/profile/avatar", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        setProfileData((prev) => ({ ...prev, avatarUrl: data.avatarUrl }))
        // Update auth context would happen here in a real app
      } else {
        alert(data.error || "Failed to upload avatar")
      }
    } catch (error) {
      console.error("Avatar upload error:", error)
      alert("Failed to upload avatar")
    } finally {
      setIsUploading(false)
    }
  }

  const handleRemoveAvatar = async () => {
    if (!token) return

    try {
      const response = await fetch("/api/profile/avatar", {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (data.success) {
        setProfileData((prev) => ({ ...prev, avatarUrl: undefined }))
      } else {
        alert(data.error || "Failed to remove avatar")
      }
    } catch (error) {
      console.error("Avatar removal error:", error)
      alert("Failed to remove avatar")
    }
  }

  const handleSaveProfile = async () => {
    if (!token) return

    try {
      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editForm),
      })

      const data = await response.json()

      if (data.success) {
        setProfileData(data.user)
        setIsEditing(false)
      } else {
        alert(data.error || "Failed to update profile")
      }
    } catch (error) {
      console.error("Profile update error:", error)
      alert("Failed to update profile")
    }
  }

  const getKycStatusColor = (status?: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getRiskToleranceColor = (risk?: string) => {
    switch (risk) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <FluidContainer>
      <div className="py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">Profile Settings</h1>
            <p className="text-gray-600 mt-2">Manage your account information and preferences</p>
          </div>

          {/* Profile Picture Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Profile Picture
              </CardTitle>
              <CardDescription>Upload a custom profile picture or use the default avatar</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-6">
                <div className="relative">
                  {profileData.avatarUrl ? (
                    <img
                      src={profileData.avatarUrl || "/placeholder.svg"}
                      alt="Profile"
                      className="w-24 h-24 rounded-full object-cover border-4 border-gray-200"
                    />
                  ) : (
                    <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center border-4 border-gray-200">
                      <span className="text-white font-bold text-2xl">
                        {profileData.name?.charAt(0).toUpperCase() || profileData.email?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  {isUploading && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                      className="bg-blue-600 hover:bg-blue-700"
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      {profileData.avatarUrl ? "Change Picture" : "Upload Picture"}
                    </Button>
                    {profileData.avatarUrl && (
                      <Button variant="outline" onClick={handleRemoveAvatar} disabled={isUploading}>
                        <X className="h-4 w-4 mr-2" />
                        Remove
                      </Button>
                    )}
                  </div>
                  <p className="text-sm text-gray-500">JPG, PNG, GIF or WebP. Max size 2MB.</p>
                </div>
              </div>

              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
            </CardContent>
          </Card>

          {/* Personal Information Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Personal Information
              </CardTitle>
              <CardDescription>Update your personal details and contact information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {isEditing ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={editForm.name}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button onClick={handleSaveProfile} className="bg-green-600 hover:bg-green-700">
                      Save Changes
                    </Button>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-center space-x-3">
                      <User className="h-5 w-5 text-gray-400" />
                      <div>
                        <p className="text-sm font-medium text-gray-500">Full Name</p>
                        <p className="text-lg font-semibold">{profileData.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-gray-400" />
                      <div>
                        <p className="text-sm font-medium text-gray-500">Email Address</p>
                        <p className="text-lg font-semibold">{profileData.email}</p>
                      </div>
                    </div>
                  </div>
                  <Button onClick={() => setIsEditing(true)} variant="outline">
                    Edit Information
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Account Status Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Account Status
              </CardTitle>
              <CardDescription>Your account verification and investment profile</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Calendar className="h-6 w-6 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-gray-500">Member Since</p>
                  <p className="text-lg font-semibold">
                    {profileData.createdAt ? new Date(profileData.createdAt).toLocaleDateString() : "N/A"}
                  </p>
                </div>

                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <Shield className="h-6 w-6 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-gray-500">KYC Status</p>
                  <Badge className={`mt-1 ${getKycStatusColor(profileData.kycStatus)}`}>
                    {profileData.kycStatus?.toUpperCase() || "NOT STARTED"}
                  </Badge>
                </div>

                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <User className="h-6 w-6 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-gray-500">Experience Level</p>
                  <Badge variant="outline" className="mt-1">
                    {profileData.investmentExperience?.toUpperCase() || "BEGINNER"}
                  </Badge>
                </div>

                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="h-6 w-6 text-gray-400 mx-auto mb-2 flex items-center justify-center">📊</div>
                  <p className="text-sm font-medium text-gray-500">Risk Tolerance</p>
                  <Badge className={`mt-1 ${getRiskToleranceColor(profileData.riskTolerance)}`}>
                    {profileData.riskTolerance?.toUpperCase() || "MEDIUM"}
                  </Badge>
                </div>
              </div>

              {profileData.isAdmin && (
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Crown className="h-5 w-5 text-purple-600" />
                    <span className="font-semibold text-purple-800">Administrator Account</span>
                  </div>
                  <p className="text-purple-700 text-sm mt-1">You have administrative privileges on this platform.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </FluidContainer>
  )
}
