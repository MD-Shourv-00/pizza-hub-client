"use client"

import { useState } from "react"
import { Pencil, UserRound, Mail } from "lucide-react"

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

type User = {
  name: string
  email: string
}

export default function EditProfileDialog({ user }: { user: User }) {
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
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
      <DialogTrigger className="hover:bg-[var(--color-btn-hover)] flex cursor-pointer items-center gap-2 rounded-2xl bg-[var(--color-primary)] px-2 py-3 text-white">
        <Pencil size={16} />
        Edit Profile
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
                onChange={(e) => handleChange("name", e.target.value)}
                className="pl-9"
                defaultValue={formData.name}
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
                onChange={(e) => handleChange("email", e.target.value)}
                className="pl-9"
                defaultValue={formData.email}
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
