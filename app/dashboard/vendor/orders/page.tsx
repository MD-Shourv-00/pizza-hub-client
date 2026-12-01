"use client";

import { useEffect, useState } from "react";
import PageHeader from "@/components/dashboard/PageHeader";
import FilterTabs from "@/components/dashboard/FilterTabs";
import OrderCard from "@/components/dashboard/OrderCard";
import EmptyState from "@/components/dashboard/EmptyState";
import { getVendorOrders, decideOrder, updateOrderStatus } from "@/lib/apiAction/vendor";
import toast from "react-hot-toast";
import { getErrorMessage } from "@/lib/dashboard-utils";
import type { CustomerOrder } from "@/types/dashboard";

const statusOptions = ["all", "pending", "accepted", "rejected", "preparing", "delivered", "cancelled"].map((value) => ({
  value,
  label: value === "all" ? "All orders" : value,
}));

export default function VendorOrders() {
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [status, setStatus] = useState("all");

  async function load() {
    try {
      const result = await getVendorOrders(status);
      setOrders(result.orders);
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  }

  useEffect(() => { load(); }, [status]);

  async function decision(id: string, action: "accept" | "reject") {
    try {
      await decideOrder(id, action);
      toast.success("Order updated");
      await load();
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  }

  async function change(id: string, nextStatus: string) {
    try {
      await updateOrderStatus(id, nextStatus);
      toast.success("Status updated");
      await load();
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Customer orders" description="Review incoming orders and keep customers updated." />
      <section className="rounded-2xl border border-[var(--color-divider)] bg-[var(--color-card)] p-5 max-md:p-4">
        <FilterTabs label="Filter orders" options={statusOptions} value={status} onChange={setStatus} />
      </section>
      {orders.length ? (
        <div className="grid gap-4">
          {orders.map((order) => (
            <OrderCard
              key={order._id}
              order={order}
              onDecision={(action) => decision(order._id, action)}
              onStatus={(nextStatus) => change(order._id, nextStatus)}
            />
          ))}
        </div>
      ) : (
        <EmptyState title="No orders found" />
      )}
    </div>
  );
}
