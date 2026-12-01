import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import type { DashboardUser } from "@/types/dashboard"
export default async function RoleLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect("/login")
  const role = (session.user as DashboardUser).role
  if (role !== "customer")
    redirect(
      role === "admin"
        ? "/dashboard/admin"
        : role === "vendor"
          ? "/dashboard/vendor"
          : "/dashboard/customer"
    )
  return children
}
