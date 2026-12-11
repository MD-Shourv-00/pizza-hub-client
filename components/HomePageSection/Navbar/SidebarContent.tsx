"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChefHat,
  House,
  LayoutDashboard,
  UserRound,
  UtensilsCrossed,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "./ThemeToggle"
import { Button } from "@/components/ui/button"
import { useSession } from "@/lib/auth-client"
import Image from "next/image"

const sidebarLinks = [
  {
    label: "Home",
    hrefLink: "/",
    icon: House,
  },
  {
    label: "Menu",
    hrefLink: "/menu",
    icon: UtensilsCrossed,
  },
  {
    label: "Dashboard",
    hrefLink: "",
    icon: LayoutDashboard,
  },
]

export function SidebarContent() {
  const pathname = usePathname()
  const { data: session, isPending } = useSession()

  const user = session?.user

  if (isPending) return null

  return (
    <div className="flex h-full flex-col px-6 pt-16 pb-6">
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-[var(--color-text-on-primary)]">
          <ChefHat size={22} />
        </div>
        <div>
          <p className="font-heading text-xl font-bold">PizzaHub</p>
          <p className="text-xs text-[var(--color-text-muted)]">
            A better slice starts here
          </p>
        </div>
      </div>

      <nav className="space-y-2" aria-label="Sidebar navigation">
        {sidebarLinks.map(({ label, hrefLink, icon: Icon }) => {
          if (label === "Dashboard") {
            hrefLink = `/dashboard/${user?.role}`
          }

          const active = pathname === hrefLink

          return (
            <Link
              key={hrefLink as string}
              href={hrefLink as string}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition",
                active
                  ? "bg-[var(--color-surface-elevated)] text-[var(--color-primary)]"
                  : "text-[var(--color-text-muted)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-ink)]"
              )}
            >
              <Icon size={18} />
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="mt-auto">
        {user ? (
          <div>
            <div className="mb-5 flex items-center gap-3 rounded-2xl border border-[var(--color-divider)] p-3">
              {/* TODO: Replace demo profile with authenticated user data. */}
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-elevated)] text-[var(--color-text-muted)]">
                {user.image ? (
                  <Image
                    src={user.image || ""}
                    alt="Profile image"
                    fill
                    className="absolute object-cover"
                  />
                ) : (
                  <UserRound size={18} />
                )}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{user.name}</p>
                <p className="truncate text-xs text-[var(--color-text-muted)]">
                  {user.email}
                </p>
                <p className="mt-0.5 text-[10px] tracking-wider text-[var(--color-primary)] uppercase">
                  {user.role}
                  {user.role === "vendor" ? (
                    user.subscription === "premium" ? (
                      <span className="text-[14px] font-bold tracking-wider text-[var(--color-premium)]">
                        . {user.subscription}
                      </span>
                    ) : (
                      <span>. {user.subscription}</span>
                    )
                  ) : (
                    <></>
                  )}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <Link href={"/login"}>
            {" "}
            <Button className="hover:bg-dark hover:text-text-on-dark mb-5 w-full cursor-pointer bg-[var(--color-primary)] text-[var(--color-bg)] transition-colors">
              Login
            </Button>
          </Link>
        )}
        <div className="flex items-center justify-between border-t border-[var(--color-divider)] pt-5">
          <div>
            <p className="text-sm font-semibold">Appearance</p>
            <p className="text-xs text-[var(--color-text-muted)]">
              Switch theme
            </p>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </div>
  )
}
