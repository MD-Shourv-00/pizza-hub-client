"use client";

import { useEffect, useState } from "react";
import PageHeader from "@/components/dashboard/PageHeader";
import FilterTabs from "@/components/dashboard/FilterTabs";
import { Input } from "@/components/ui/input";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { getAdminTransactions } from "@/lib/apiAction/admin";
import { formatCurrency, formatDate, getErrorMessage } from "@/lib/dashboard-utils";
import toast from "react-hot-toast";
import type { Transaction } from "@/types/dashboard";

const statusOptions = ["all", "pending", "paid", "failed", "refunded"].map((value) => ({
  value,
  label: value === "all" ? "All statuses" : value,
}));
const planOptions = ["all", "basic", "pro"].map((value) => ({
  value,
  label: value === "all" ? "All plans" : value,
}));

export default function Transactions() {
  const [data, setData] = useState<{ transactions: Transaction[]; totalRevenue: number }>({
    transactions: [],
    totalRevenue: 0,
  });
  const [status, setStatus] = useState("all");
  const [plan, setPlan] = useState("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  async function load() {
    try {
      const params = new URLSearchParams();
      if (status !== "all") params.set("status", status);
      if (plan !== "all") params.set("plan", plan);
      if (from) params.set("from", from);
      if (to) params.set("to", to);
      setData(await getAdminTransactions(`?${params.toString()}`));
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  }

  useEffect(() => { load(); }, [status]);

  return (
    <div className="space-y-6">
      <PageHeader title="Transactions" description="Read-only payment records and platform revenue." />

      <section className="rounded-2xl bg-[var(--color-dark)] p-6 text-[var(--color-text-on-dark)] max-md:p-5">
        <p className="text-sm opacity-75">Total paid revenue</p>
        <p className="mt-2 font-[var(--font-heading)] text-3xl font-bold">
          {formatCurrency(data.totalRevenue || 0, "BDT")}
        </p>
      </section>

      <section className="space-y-5 rounded-2xl border border-[var(--color-divider)] bg-[var(--color-card)] p-5 max-md:p-4">
        <div className="grid gap-5">
          <FilterTabs label="Payment status" options={statusOptions} value={status} onChange={setStatus} />
          <FilterTabs label="Subscription plan" options={planOptions} value={plan} onChange={setPlan} />
        </div>
        <div className="flex flex-wrap items-end gap-3 border-t border-[var(--color-divider)] pt-4">
          <div>
            <label className="mb-2 block text-xs font-semibold text-[var(--color-text-muted)]">From date</label>
            <Input type="date" value={from} onChange={(event) => setFrom(event.target.value)} className="h-10 w-44 max-sm:w-full" />
          </div>
          <div>
            <label className="mb-2 block text-xs font-semibold text-[var(--color-text-muted)]">To date</label>
            <Input type="date" value={to} onChange={(event) => setTo(event.target.value)} className="h-10 w-44 max-sm:w-full" />
          </div>
          <button
            type="button"
            onClick={load}
            className="h-10 rounded-lg bg-[var(--color-primary)] px-5 text-sm font-semibold text-[var(--color-text-on-primary)] transition-opacity hover:opacity-90"
          >
            Apply filters
          </button>
        </div>
      </section>

      <div className="overflow-x-auto rounded-2xl border border-[var(--color-divider)] bg-[var(--color-card)]">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="bg-[var(--color-surface-elevated)] text-xs uppercase tracking-wide text-[var(--color-text-muted)]">
            <tr>{["Vendor", "Plan", "Amount", "Payment status", "Transaction date"].map((heading) => <th key={heading} className="px-5 py-4 font-semibold">{heading}</th>)}</tr>
          </thead>
          <tbody>
            {data.transactions.map((transaction) => (
              <tr key={transaction._id} className="border-t border-[var(--color-divider)]">
                <td className="px-5 py-4 font-medium">{transaction.vendorName || transaction.vendorEmail}</td>
                <td className="px-5 py-4 capitalize">{transaction.plan}</td>
                <td className="px-5 py-4">{formatCurrency(transaction.amount, transaction.currency || "BDT")}</td>
                <td className="px-5 py-4"><StatusBadge status={transaction.status} /></td>
                <td className="px-5 py-4 text-[var(--color-text-muted)]">{formatDate(transaction.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!data.transactions.length && <p className="p-8 text-center text-sm text-[var(--color-text-muted)]">No transactions found.</p>}
      </div>
    </div>
  );
}
