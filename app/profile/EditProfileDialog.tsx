"use client"

import { useState } from "react"
import { Pencil, UserRound, Mail, ImagePlus } from "lucide-react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

type User = {
  name: string
  email: string
  image: string
}

export default function EditProfileDialog({ user }: { user: User }) {
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    image: user.image,
  })

  const handleChange = (field: keyof User, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // TODO: Update user profile through your API
    console.log(formData)
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          className="gap-2"
          style={{
            backgroundColor: "var(--color-primary)",
            color: "var(--color-bg)",
          }}
        >
          <Pencil size={16} />
          Edit Profile
        </Button>
      </DialogTrigger>

      <DialogContent
        className="sm:max-w-[425px]"
        style={{
          backgroundColor: "var(--color-card)",
          color: "var(--color-ink)",
          borderColor: "var(--color-divider)",
        }}
      >
        <DialogHeader>
          <DialogTitle className="text-xl">Edit Profile</DialogTitle>

          <DialogDescription style={{ color: "var(--color-text-muted)" }}>
            Update your personal information.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Profile Image */}
          <div className="flex items-center gap-4">
            <Avatar className="size-16">
              <AvatarImage src={formData.image} />
              <AvatarFallback
                style={{
                  backgroundColor: "var(--color-surface)",
                  color: "var(--color-primary)",
                }}
              >
                {formData.name.charAt(0)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-2">
              <Label>Profile Image URL</Label>
              <Input
                value={formData.image}
                onChange={(e) => handleChange("image", e.target.value)}
                placeholder="Enter image URL"
              />
            </div>
          </div>

          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <div className="relative">
              <UserRound
                size={16}
                className="absolute top-1/2 left-3 -translate-y-1/2"
                style={{ color: "var(--color-text-muted)" }}
              />
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="pl-9"
                placeholder="Your full name"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <div className="relative">
              <Mail
                size={16}
                className="absolute top-1/2 left-3 -translate-y-1/2"
                style={{ color: "var(--color-text-muted)" }}
              />
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="pl-9"
                placeholder="Your email"
                required
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="submit"
              className="w-full"
              style={{
                backgroundColor: "var(--color-primary)",
                color: "var(--color-bg)",
              }}
            >
              Save Changes
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
