"use client"

import { useState } from "react"
import { Loader2, Mail, Pencil, UserRound } from "lucide-react"
import toast from "react-hot-toast"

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
import { updateUser } from "@/lib/auth-client"
import { getErrorMessage } from "@/lib/dashboard-utils"

type User = {
  name: string
  email: string
}

/**
 * Shared by the customer / vendor / admin profile pages.
 * Saves through Better Auth: name via /update-user, email via /change-email
 * (Better Auth rejects `email` on /update-user).
 */
export default function EditProfileDialog({ user }: { user: User }) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const nextName = name.trim()

    if (!nextName) {
      toast.error("Name cannot be empty")
      return
    }

    setSaving(true)
    try {
      if (nextName !== user.name) {
        const res = await updateUser({ name: nextName })
        if (res.error) {
          throw new Error(res.error.message || "Could not update your name.")
        }
      }

      toast.success("Profile updated")
      setOpen(false)
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="flex cursor-pointer items-center gap-2 rounded-2xl bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-btn-hover)]">
        <Pencil size={16} />
        Edit Profile
      </DialogTrigger>

      <DialogContent
        className="border sm:max-w-[425px]"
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
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-10 border-[var(--color-divider)] bg-[var(--color-bg)] pl-9 text-[var(--color-ink)]"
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
                value={email}
                disabled
                className="h-10 border-[var(--color-divider)] bg-[var(--color-bg)] pl-9 text-[var(--color-ink)]"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <Button type="submit" disabled={saving} className="h-11 w-full">
              {saving ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
