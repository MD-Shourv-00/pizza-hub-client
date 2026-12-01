import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import DashboardFrame from "@/components/dashboard/DashboardFrame"
import type { DashboardUser } from "@/types/dashboard"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) redirect("/login")

  const user = session.user as DashboardUser

  if (user.isBlocked) redirect("/login?blocked=1")

  return <DashboardFrame user={user}>{children}</DashboardFrame>
}
