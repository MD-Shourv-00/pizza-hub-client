"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import {
  ShoppingBag,
  Clock3,
  CheckCircle2,
  XCircle,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import PageHeader from "@/components/dashboard/PageHeader"
import StatCard from "@/components/dashboard/StatCard"
import OrderCard from "@/components/dashboard/OrderCard"
import EmptyState from "@/components/dashboard/EmptyState"
import { getCustomerOverview } from "@/lib/apiAction/customer"
import { useSessionClient } from "@/lib/currentUserSession/useSessionClient"
import toast from "react-hot-toast"
import { getErrorMessage } from "@/lib/dashboard-utils"
import type { CustomerOrder } from "@/types/dashboard"
export default function CustomerOverview() {
  const [data, setData] = useState<{
    stats: Record<string, number>
    latestOrder: CustomerOrder | null
  } | null>(null)
  const { user } = useSessionClient()

  useEffect(() => {
    if (!user) return // wait until session is ready
    getCustomerOverview(user.id)
      .then(setData)
      .catch((error: unknown) => toast.error(getErrorMessage(error)))
  }, [user])
  return (
    <div>
      <PageHeader
        title="Your overview"
        description="Track your PizzaHub orders in one place."
        action={
          <Link href="/menu">
            <Button className="cursor-pointer bg-[var(--color-primary)] text-[var(--color-text-on-primary)]">
              Browse menu <ArrowRight size={16} className="ml-2" />
            </Button>
          </Link>
        }
      />
      <div className="grid grid-cols-2 gap-4 max-sm:gap-2">
        <StatCard
          label="Total orders"
          value={data?.stats?.total ?? "—"}
          icon={ShoppingBag}
        />
        <StatCard
          label="Pending"
          value={data?.stats?.pending ?? "—"}
          icon={Clock3}
        />
        <StatCard
          label="Accepted"
          value={data?.stats?.accepted ?? "—"}
          icon={CheckCircle2}
        />
        <StatCard
          label="Rejected"
          value={data?.stats?.rejected ?? "—"}
          icon={XCircle}
        />
      </div>
      <section className="mt-8">
        <h3 className="mb-4 text-xl font-[var(--font-heading)] font-bold">
          Latest order
        </h3>
        {data?.latestOrder ? (
          <OrderCard order={data.latestOrder} customer />
        ) : (
          <EmptyState
            title="No orders yet"
            description="Browse the menu and place your first order."
          />
        )}
      </section>
    </div>
  )
}
