"use client"

import { useEffect, useState } from "react"
import PageHeader from "@/components/dashboard/PageHeader"
import FilterTabs from "@/components/dashboard/FilterTabs"
import OrderCard from "@/components/dashboard/OrderCard"
import EmptyState from "@/components/dashboard/EmptyState"
import toast from "react-hot-toast"
import { getErrorMessage } from "@/lib/dashboard-utils"
import type { CustomerOrder } from "@/types/dashboard"
import { getCustomerOrders, updateOrderStatus } from "@/lib/apiAction/customer"
import { useSessionClient } from "@/lib/currentUserSession/useSessionClient"
import { getCusomerOrdersForVendor } from "@/lib/apiAction/vendor"

const statusOptions = [
  "all",
  "pending",
  "accepted",
  "delivered",
  "rejected",
  "cancelled"
].map((value) => ({
  value,
  label: value === "all" ? "All orders" : value,
}))

export default function VendorOrders() {
  const [orders, setOrders] = useState<CustomerOrder[]>([])
  const [status, setStatus] = useState("all")
  const { user } = useSessionClient()

  useEffect(() => {
    async function load() {
      try {
        const result = await getCusomerOrdersForVendor(status, user?.id)
        setOrders(result)
      } catch (error: unknown) {
        toast.error(getErrorMessage(error))
      }
    }
    load()
  }, [status, user])

  async function decision(
    orderId: string,
    action: "accepted" | "rejected" | "delivered"
  ) {
    try {
      const updatedOrder = {
        newStatus: action,
      }
      const res = await updateOrderStatus(updatedOrder, orderId)
      if (res.modifiedCount > 0) {
        toast.success(`Order ${action}`)
        setOrders((prev) =>
          prev.map((el) => (el.status ? { ...el, status: action } : el))
        )
      }
    } catch (error: unknown) {
      toast.error(getErrorMessage(error))
    }
  }

  async function change(id: string, nextStatus: string) {
    try {
      await updateOrderStatus(id, nextStatus)
      toast.success("Status updated")
      await load()
    } catch (error: unknown) {
      toast.error(getErrorMessage(error))
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer orders"
        description="Review incoming orders and keep customers updated."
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
              onDecision={(action) => decision(order._id, action)}
            />
          ))}
        </div>
      ) : (
        <EmptyState title="No orders found" />
      )}
    </div>
  )
}
