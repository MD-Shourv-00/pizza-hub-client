"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import {
  Pizza,
  CheckCircle2,
  Clock3,
  PackageCheck,
  ArrowRight,
  Crown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import PageHeader from "@/components/dashboard/PageHeader"
import StatCard from "@/components/dashboard/StatCard"
import OrderCard from "@/components/dashboard/OrderCard"
import EmptyState from "@/components/dashboard/EmptyState"
import toast from "react-hot-toast"
import { getErrorMessage } from "@/lib/dashboard-utils"
import type { CustomerOrder } from "@/types/dashboard"
import { getVendorOverview } from "@/lib/apiAction/vendor"
import { updateOrderStatus } from "@/lib/apiAction/customer"
import { useSessionClient } from "@/lib/currentUserSession/useSessionClient"

export default function VendorOverview() {
  const [data, setData] = useState<Awaited<
    ReturnType<typeof getVendorOverview>
  > | null>(null)
  
  const [error, setError] = useState("")
  const { user } = useSessionClient()

  async function load() {
    if (!user) return // wait until session is ready
    try {
      setData(await getVendorOverview(user.id))
    } catch (e: unknown) {
      setError(getErrorMessage(e))
    }
  }
  useEffect(() => {
    load()
  }, [user])
  // vendor accepts / rejects / delivers an order
  async function decision(
    id: string,
    action: "accepted" | "rejected" | "delivered"
  ) {
    try {
      await updateOrderStatus({ newStatus: action }, id)
      toast.success(`Order ${action}`)
      load()
    } catch (e: unknown) {
      toast.error(getErrorMessage(e))
    }
  }

  // update order status (ready for OrderCard onStatus)
  async function status(id: string, s: string) {
    try {
      await updateOrderStatus({ newStatus: s }, id)
      toast.success("Order status updated")
      load()
    } catch (e: unknown) {
      toast.error(getErrorMessage(e))
    }
  }
  return (
    <div>
      <PageHeader
        title="Vendor overview"
        description="A quick look at your kitchen's performance."
        action={
          <Link href="/dashboard/vendor/orders">
            <Button className="cursor-pointer bg-[var(--color-primary)] text-[var(--color-text-on-primary)]">
              All orders <ArrowRight size={16} className="ml-2" />
            </Button>
          </Link>
        }
      />
      {data?.subscription && (
        <div className="mb-5 flex items-center justify-between rounded-2xl bg-[var(--color-dark)] p-4 text-[var(--color-text-on-dark)]">
          <div className="flex items-center gap-3">
            <Crown className="text-[var(--color-primary)]" />
            <div>
              <p className="font-semibold capitalize">
                {data.subscription} plan
              </p>
              <p className="text-xs opacity-75">
                Your current vendor subscription
              </p>
            </div>
          </div>
          <span className="rounded-full bg-[var(--color-primary)] px-3 py-1 text-xs font-bold text-[var(--color-text-on-primary)] capitalize">
            {data.subscription}
          </span>
        </div>
      )}
      {error && (
        <p className="mb-4 text-sm text-[var(--color-primary)]">{error}</p>
      )}
      <div className="grid grid-cols-2 gap-4 max-sm:gap-2">
        <StatCard
          label="Total menu items"
          value={data?.stats?.totalItems ?? "—"}
          icon={Pizza}
        />
        <StatCard
          label="Active menu items"
          value={data?.stats?.activeItems ?? "—"}
          icon={CheckCircle2}
        />
        <StatCard
          label="Pending orders"
          value={data?.stats?.pendingOrders ?? "—"}
          icon={Clock3}
        />
        <StatCard
          label="Accepted orders"
          value={data?.stats?.acceptedOrders ?? "—"}
          icon={PackageCheck}
        />
      </div>
      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-[var(--font-heading)] font-bold">
              Today&apos;s orders
            </h3>
            <p className="text-sm text-[var(--color-text-muted)]">
              Pending and preparing orders that need attention.
            </p>
          </div>
        </div>
        {data?.todayOrders?.length ? (
          <div className="grid gap-4">
            {data.todayOrders.map((o: CustomerOrder) => (
              <OrderCard
                key={o._id}
                order={o}
                onDecision={(d) => decision(o._id, d)}
                onStatus={(s) => status(o._id, s)}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No orders for today"
            description="New customer orders will show up here."
          />
        )}
      </section>
    </div>
  )
}
