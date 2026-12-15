"use client"

import { useEffect, useState } from "react"
import PageHeader from "@/components/dashboard/PageHeader"
import FilterTabs from "@/components/dashboard/FilterTabs"
import OrderCard from "@/components/dashboard/OrderCard"
import EmptyState from "@/components/dashboard/EmptyState"
// import { getCustomerOrders, cancelCustomerOrder } from "@/lib/apiAction/customer";
import toast from "react-hot-toast"
import { getErrorMessage } from "@/lib/dashboard-utils"
import type { CustomerOrder } from "@/types/dashboard"
import { getCustomerOrders, updateOrderStatus } from "@/lib/apiAction/customer"
import { useSessionClient } from "@/lib/currentUserSession/useSessionClient"
import { useRouter } from "next/navigation"

const statusOptions = [
  "all",
  "pending",
  "accepted",
  "delivered",
  "rejected",
  "cancelled",
].map((value) => ({
  value,
  label: value === "all" ? "All orders" : value,
}))

export default function CustomerOrders() {
  const [orders, setOrders] = useState<CustomerOrder[]>([])
  const [status, setStatus] = useState("all")
  const { user, isLoading } = useSessionClient()

  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  const userId = user?.id

  useEffect(() => {
    // wait for the session before asking the API for "my" orders
    if (!userId) return

    async function load() {
      try {
        const result = await getCustomerOrders(status, userId)
        setOrders(result)
      } catch (error: unknown) {
        toast.error(getErrorMessage(error))
      }
    }
    load()
  }, [status, userId])

  async function cancel(orderId: string) {
    try {
      const updatedOrder = {
        newStatus: "cancelled",
      }
      const res = await updateOrderStatus(updatedOrder, orderId)
      if (res.modifiedCount > 0) {
        toast.success("Order cancelled")
        setOrders((prev) =>
          prev.map((el) => (el.status ? { ...el, status: "cancelled" } : el))
        )
      }
    } catch (error: unknown) {
      toast.error(getErrorMessage(error))
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="My orders"
        description="See order details, delivery information and current status."
      />
      <section className="rounded-2xl border border-[var(--color-divider)] bg-[var(--color-card)] p-5 max-md:p-4">
        <FilterTabs
          label="Filter orders"
          options={statusOptions}
          value={status}
          onChange={setStatus}
        />
      </section>
      {orders.length ? (
        <div className="grid gap-4">
          {orders.map((order) => (
            <OrderCard
              key={order._id}
              order={order}
              customer
              onCancel={() => cancel(order._id)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="You have no orders"
          description="Your order history will appear here."
        />
      )}
    </div>
  )
}
