"use client"
import Link from "next/link"
import {
  ArrowLeft,
  BadgeCheck,
  Crown,
  Mail,
  Pencil,
  ShieldCheck,
  Store,
  UserRound,
  LogOut,
} from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useSession } from "@/lib/auth-client"


export default function ProfilePage() {
  const { data: session } = useSession()
  const user = session?.user

  const isVendor = user?.role === "vendor"
  // const isPremium = user?.subscription === "premium"

  return (
    <main
      className="min-h-screen px-4 py-10 md:px-8"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm transition-opacity hover:opacity-70"
            style={{ color: "var(--color-text-muted)" }}
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <h1
            className="text-3xl font-bold tracking-tight md:text-4xl"
            style={{ color: "var(--color-ink)" }}
          >
            My Profile
          </h1>

          <p style={{ color: "var(--color-text-muted)" }}>
            Manage your account and personal information.
          </p>
        </div>

        {/* Profile Card */}
        <section
          className="rounded-2xl border p-6 md:p-8"
          style={{
            backgroundColor: "var(--color-card)",
            borderColor: "var(--color-divider)",
          }}
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Avatar className="size-20 border-2">
                {user?.image ? (
                  <AvatarImage
                    src={user.image || ""}
                    alt="Profile image"
                  />
                ) : (
                  <UserRound size={18} />
                )}
                <AvatarFallback
                  className="text-2xl font-bold"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    color: "var(--color-primary)",
                  }}
                >
                  {user?.name.charAt(0)}
                </AvatarFallback>
              </Avatar>

              <div className="space-y-2">
                <h2
                  className="text-xl font-bold"
                  style={{ color: "var(--color-ink)" }}
                >
                  {user?.name}
                </h2>

                <div
                  className="flex items-center gap-2 text-sm"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  <Mail size={15} />
                  {user?.email}
                </div>

                <Badge
                  className="capitalize"
                  style={{
                    backgroundColor: "var(--color-surface)",
                    color: "var(--color-primary)",
                  }}
                >
                  {user?.role}
                </Badge>
              </div>
            </div>

            <Button
              asChild
              className="gap-2"
              style={{
                backgroundColor: "var(--color-primary)",
                color: "var(--color-bg)",
              }}
            >
              <Link href="/profile/edit">
                <Pencil size={16} />
                Edit Profile
              </Link>
            </Button>
          </div>
        </section>

        {/* Account Information */}
        <section className="space-y-4">
          <h2
            className="text-lg font-semibold"
            style={{ color: "var(--color-ink)" }}
          >
            Account Information
          </h2>

          <div
            className="grid gap-4 rounded-2xl border p-6 sm:grid-cols-2"
            style={{
              backgroundColor: "var(--color-card)",
              borderColor: "var(--color-divider)",
            }}
          >
            <InfoItem
              icon={<UserRound size={18} />}
              label="Full Name"
              value={user?.name}
            />

            <InfoItem
              icon={<Mail size={18} />}
              label="Email Address"
              value={user?.email}
            />

            <InfoItem
              icon={<ShieldCheck size={18} />}
              label="Account Role"
              value={user?.role}
            />

            <InfoItem
              icon={<BadgeCheck size={18} />}
              label="Account Status"
              value="Active"
            />
          </div>
        </section>

        {/* Vendor Subscription */}
        {isVendor && (
          <section className="space-y-4">
            <h2
              className="text-lg font-semibold"
              style={{ color: "var(--color-ink)" }}
            >
              My Subscription
            </h2>

            <div
              className="rounded-2xl border p-6 md:p-8"
              style={{
                backgroundColor: "var(--color-dark)",
                borderColor: "var(--color-border-dark)",
              }}
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-3">
                  <div
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "var(--color-text-on-dark)" }}
                  >
                    <Store size={17} />
                    Vendor Membership
                  </div>

                  <div className="flex items-center gap-3">
                    <h3
                      className="text-3xl font-bold capitalize"
                      style={{ color: "var(--color-bg)" }}
                    >
                      {user?.subscription} Plan
                    </h3>

                    {isPremium && (
                      <Crown
                        size={25}
                        style={{ color: "var(--color-primary)" }}
                      />
                    )}
                  </div>

                  <p
                    className="max-w-md text-sm"
                    style={{ color: "var(--color-text-on-dark)" }}
                  >
                    {isPremium
                      ? "Enjoy your premium membership and grow your pizza business with PizzaHub."
                      : "You are currently using the free plan. Upgrade to unlock more features."}
                  </p>
                </div>

                <Badge
                  className="w-fit capitalize"
                  style={{
                    backgroundColor: "var(--color-primary)",
                    color: "var(--color-bg)",
                  }}
                >
                  {isPremium ? "Premium Member" : "Free Member"}
                </Badge>
              </div>

              {!isPremium && (
                <div className="mt-6">
                  <Button
                    asChild
                    style={{
                      backgroundColor: "var(--color-primary)",
                      color: "var(--color-bg)",
                    }}
                  >
                    <Link href="/pricing">
                      <Crown size={16} className="mr-2" />
                      Upgrade Plan
                    </Link>
                  </Button>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Actions */}
        <section
          className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:justify-between"
          style={{ borderColor: "var(--color-divider)" }}
        >
          <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
            Manage your PizzaHub account securely.
          </p>

          <Button
            variant="outline"
            className="gap-2"
            style={{
              borderColor: "var(--color-primary)",
              color: "var(--color-primary)",
            }}
            onClick={() => {
              // Connect your authentication sign-out function here.
            }}
          >
            <LogOut size={16} />
            Sign Out
          </Button>
        </section>
      </div>
    </main>
  )
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-start gap-3">
      <div
        className="rounded-lg p-2"
        style={{
          backgroundColor: "var(--color-surface)",
          color: "var(--color-primary)",
        }}
      >
        {icon}
      </div>

      <div className="min-w-0 space-y-1">
        <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
          {label}
        </p>
        <p
          className="font-medium break-words capitalize"
          style={{ color: "var(--color-ink)" }}
        >
          {value}
        </p>
      </div>
    </div>
  )
}
