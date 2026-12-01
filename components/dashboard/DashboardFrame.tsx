"use client"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { dashboardNavigation } from "@/StaticsData/dashboardData/navigation"
import type { DashboardUser, UserRole } from "@/types/dashboard"
import { initials } from "@/lib/dashboard-utils"
import { Sidebar } from "./Sidebar"

export default function DashboardFrame({
  user,
  children,
}: {
  user: DashboardUser
  children: React.ReactNode
}) {
  const path = usePathname(),
    [open, setOpen] = useState(false)

  const role = user.role as UserRole

  const links = dashboardNavigation[role] || []

  const current =
    links.find((x) => x.href === path) ||
    links.find((x) => path.startsWith(x.href + "/")) ||
    links[0]

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-ink)]">
      <div className="container mx-auto flex min-h-screen max-w-[1440px] gap-5 px-4 py-4 max-md:px-3">
        <div className="sticky top-4 hidden h-[calc(100vh-2rem)] w-[260px] shrink-0 rounded-3xl border border-[var(--color-divider)] bg-[var(--color-card)] shadow-sm lg:block">
          <Sidebar user={user} setOpen={setOpen} links={links} role={role} />
        </div>
        <div className="min-w-0 flex-1">
          <header className="sticky top-3 z-30 mb-5 flex items-center justify-between rounded-2xl border border-[var(--color-divider)] bg-[var(--color-card)]/90 px-4 py-3 shadow-sm backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="hidden cursor-pointer max-lg:block"
                onClick={() => setOpen(!open)}
              >
                {open ? <X /> : <Menu />}
              </Button>
              <div>
                <p className="text-[10px] font-[var(--font-label)] tracking-widest text-[var(--color-text-muted)] uppercase">
                  {role} workspace
                </p>
                <h1 className="text-lg font-[var(--font-heading)] font-bold">
                  {current?.label || "Dashboard"}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden text-xs text-[var(--color-text-muted)] capitalize max-sm:hidden">
                {role} account
              </span>
              <Avatar className="size-9">
                <AvatarImage src={user.image || undefined} />
                <AvatarFallback>{initials(user.name)}</AvatarFallback>
              </Avatar>
            </div>
          </header>
          {open && (
            <div
              className="fixed inset-0 z-50 bg-[var(--color-dark)]/40 max-lg:block"
              onClick={() => setOpen(false)}
            >
              <motion.div
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                className="h-full w-[290px] bg-[var(--color-card)]"
                onClick={(e) => e.stopPropagation()}
              >
                <Sidebar
                  user={user}
                  setOpen={setOpen}
                  links={links}
                  role={role}
                />
              </motion.div>
            </div>
          )}
          <main className="pb-24 max-lg:pb-28">{children}</main>
          <footer className="border-t border-[var(--color-divider)] py-4 text-center text-[10px] font-[var(--font-label)] text-[var(--color-text-muted)]">
            PIZZAHUB DASHBOARD · {new Date().getFullYear()}
          </footer>
          <div className="fixed inset-x-3 bottom-3 z-40 hidden items-center justify-between rounded-2xl border border-[var(--color-divider)] bg-[var(--color-card)]/95 px-4 py-3 shadow-xl backdrop-blur-xl max-lg:flex">
            <div>
              <p className="text-[9px] font-[var(--font-label)] tracking-widest text-[var(--color-text-muted)] uppercase">
                Current page
              </p>
              <p className="text-sm font-bold">
                {current?.label || "Dashboard"}
              </p>
            </div>
            <Avatar className="size-9">
              <AvatarImage src={user.image || undefined} />
              <AvatarFallback>{initials(user.name)}</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </div>
  )
}
