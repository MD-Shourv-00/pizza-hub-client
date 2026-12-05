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

const statusOptions = [
  "all",
  "pending",
  "accepted",
  "rejected",
  "preparing",
  "delivered",
  "cancelled",
].map((value) => ({
  value,
  label: value === "all" ? "All orders" : value,
}))

export default function CustomerOrders() {
  const [orders, setOrders] = useState<CustomerOrder[]>([])
  const [status, setStatus] = useState("all")

  // async function load() {
  //   try {
  //     const result = await getCustomerOrders(status);
  //     setOrders(result.orders);
  //   } catch (error: unknown) {
  //     toast.error(getErrorMessage(error));
  //   }
  // }

  // useEffect(() => { load(); }, [status]);

  // async function cancel(id: string) {
  //   try {
  //     await cancelCustomerOrder(id);
  //     toast.success("Order cancelled");
  //     await load();
  //   } catch (error: unknown) {
  //     toast.error(getErrorMessage(error));
  //   }
  // }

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
              onCancel={() => order._id}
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
