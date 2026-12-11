"use client"
import Link from "next/link"
import { Crown, Mail, Store, UserRound } from "lucide-react"

import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useSession } from "@/lib/auth-client"
import GoBackHomeBtn from "@/components/goBackhomeBtn"
import EditProfileDialog from "./EditProfileDialog"
import Image from "next/image"
import SignOutBtn from "../../components/SignOutBtn"

export default function ProfilePage() {
  const { data: session, isPending } = useSession()
  const user = session?.user

  if (isPending || !user) return null

  const isVendor = user?.role === "vendor"
  const isPremium = user?.subscription === "premium"

  return (
    <main
      className="min-h-screen px-4 py-10 md:px-8"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="mx-auto mt-30 max-w-4xl space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <div className="mb-5">
            <GoBackHomeBtn />
          </div>

          <h1
            className="text-3xl font-bold tracking-tight md:text-4xl"
            style={{ color: "var(--color-ink)" }}
          >
            My Profile
          </h1>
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
              <Avatar className="size-20 overflow-hidden">
                {user?.image ? (
                  <Image
                    src={user.image || ""}
                    alt="Profile image"
                    fill
                    className="absolute object-cover"
                  />
                ) : (
                  <UserRound size={18} />
                )}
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
            {/* dialog open btn */}
            <EditProfileDialog
              user={{
                name: user?.name as string,
                email: user?.email as string,
              }}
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
                        style={{ color: "var(--color-premium)" }}
                      />
                    )}
                  </div>

                  <p
                    className="max-w-md text-sm"
                    style={{ color: "var(--color-premium)" }}
                  >
                    {isPremium
                      ? "Enjoy your premium membership and grow your pizza business with PizzaHub."
                      : "You are currently using the free plan. Upgrade to unlock more features."}
                  </p>
                </div>

                <Badge
                  className="w-fit px-3 py-4 text-[16px] font-bold tracking-wider capitalize uppercase"
                  style={{
                    backgroundColor: "var(--color-premium)",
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

          {/* sign out btn */}
          <SignOutBtn />
        </section>
      </div>
    </main>
  )
}
