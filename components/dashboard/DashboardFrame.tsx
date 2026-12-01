"use client"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import { motion } from "framer-motion"
import {
  LayoutDashboard,
  Pizza,
  PlusCircle,
  ClipboardList,
  Crown,
  Settings,
  ShoppingBag,
  Users,
  Receipt,
  LogOut,
  Menu,
  X,
  ChevronRight,
  UserRound,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { signOut } from "@/lib/auth-client"
import { dashboardNavigation } from "@/StaticsData/dashboardData/navigation"
import type { DashboardUser, UserRole } from "@/types/dashboard"
import { initials } from "@/lib/dashboard-utils"
import Image from "next/image"
const icons = {
  LayoutDashboard,
  Pizza,
  PlusCircle,
  ClipboardList,
  Crown,
  Settings,
  ShoppingBag,
  Users,
  Receipt,
} satisfies Record<string, LucideIcon>

export default function DashboardFrame({
  user,
  children,
}: {
  user: DashboardUser
  children: React.ReactNode
}) {
  const path = usePathname(),
    router = useRouter(),
    [open, setOpen] = useState(false)

  const role = user.role as UserRole
  
  const links = dashboardNavigation[role] || []
  const current =
    links.find((x) => x.href === path) ||
    links.find((x) => path.startsWith(x.href + "/")) ||
    links[0]
  async function logout() {
    await signOut()
    router.replace("/login")
    router.refresh()
  }
  const Sidebar = () => (
    <aside className="flex h-full flex-col p-4">
      <Link href="/" className="mb-8 flex items-center gap-2 px-2">
        <span className="grid size-10 place-items-center rounded-2xl bg-[var(--color-primary)] text-xl font-[var(--font-heading)] font-bold text-[var(--color-text-on-primary)]">
          P
        </span>
        <span className="text-xl font-[var(--font-heading)] font-bold">
          PizzaHub<span className="text-[var(--color-primary)]">.</span>
        </span>
      </Link>
      <p className="mb-3 px-3 text-[10px] font-[var(--font-label)] tracking-[.18em] text-[var(--color-text-muted)] uppercase">
        Workspace
      </p>
      <nav className="flex-1 space-y-1">
        {links.map((item) => {
          const Icon = icons[item.icon as keyof typeof icons]
          const active = path === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${active ? "bg-[var(--color-primary)] text-[var(--color-text-on-primary)]" : "text-[var(--color-text-muted)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-ink)]"}`}
            >
              <Icon size={18} />
              {item.label}
              {active && <ChevronRight size={15} className="ml-auto" />}
            </Link>
          )
        })}
      </nav>
      <div className="mt-4 rounded-2xl bg-[var(--color-surface-elevated)] p-3">
        <div className="flex items-center gap-3">
          <Avatar>
            <Avatar className="overflow-hidden">
              {user?.image ? (
                <Image
                  src={user.image || ""}
                  alt="Profile image"
                  fill
                  className="absolute object-cover"
                />
              ) : (
                <UserRound size={11} />
              )}
            </Avatar>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">{user.name}</p>
            <p className="truncate text-xs text-[var(--color-text-muted)] capitalize">
              {role}
              {role === "vendor" ? ` · ${user.subscription || "free"}` : ""}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          onClick={logout}
          className="mt-3 w-full cursor-pointer justify-start gap-2 text-[var(--color-text-muted)]"
        >
          <LogOut size={16} />
          Sign out
        </Button>
      </div>
    </aside>
  )
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-ink)]">
      <div className="container mx-auto flex min-h-screen max-w-[1440px] gap-5 px-4 py-4 max-md:px-3">
        <div className="sticky top-4 hidden h-[calc(100vh-2rem)] w-[260px] shrink-0 rounded-3xl border border-[var(--color-divider)] bg-[var(--color-card)] shadow-sm lg:block">
          <Sidebar />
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
                <Sidebar />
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
