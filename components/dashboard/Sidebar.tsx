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
  ChevronRight,
  UserRound,
  LucideIcon,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Avatar } from "../ui/avatar"
import SignOutBtn from "@/app/dashboard/components/SignOutBtn"
import { DashboardUser } from "@/types/dashboard"
import { Dispatch, SetStateAction } from "react"
import { usePathname } from "next/navigation"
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

interface PropsType {
  user: DashboardUser
  setOpen: Dispatch<SetStateAction<boolean>>
  links: { label: string; href: string; icon: string }[]
  role: string
}

export const Sidebar = ({ user, setOpen, links, role }: PropsType) => {
  const path = usePathname()
  return (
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
        <div className="flex items-center mb-5 gap-3">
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
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">{user.name}</p>
            <p className="truncate text-xs text-[var(--color-text-muted)] capitalize">
              {role}
              {user.role === "vendor" ? (
                user.subscription === "premium" ? (
                  <span className="text-[14px] font-bold tracking-wider text-[var(--color-premium)]">
                    . {user.subscription}
                  </span>
                ) : (
                  <span> . {user.subscription}</span>
                )
              ) : (
                <></>
              )}
            </p>
          </div>
        </div>
        {/* sign out btn */}
        <SignOutBtn />
      </div>
    </aside>
  )
}
