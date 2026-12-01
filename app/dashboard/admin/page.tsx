"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import {
  Users,
  Store,
  UserRound,
  Pizza,
  Clock3,
  Receipt,
  ArrowRight,
} from "lucide-react"
import PageHeader from "@/components/dashboard/PageHeader"
import StatCard from "@/components/dashboard/StatCard"
import { Card, CardContent } from "@/components/ui/card"
import StatusBadge from "@/components/dashboard/StatusBadge"
import { getAdminOverview } from "@/lib/apiAction/admin"
import { formatCurrency, formatDate } from "@/lib/dashboard-utils"
import toast from "react-hot-toast"
import { getErrorMessage } from "@/lib/dashboard-utils"
import type { AdminOverview, Transaction } from "@/types/dashboard"

export default function AdminOverview() {
  const [data, setData] = useState<AdminOverview | null>(null)

  //api use
  useEffect(() => {
    getAdminOverview()
      .then(setData)
      .catch((error: unknown) => toast.error(getErrorMessage(error)))
  }, [])

  return (
    <div>
      <PageHeader
        title="Admin overview"
        description="Monitor users, menu submissions and platform revenue."
      />
      <div className="grid grid-cols-3 gap-4 max-lg:grid-cols-2 max-sm:gap-2">
        <StatCard
          label="Registered users"
          value={data?.stats?.users ?? "—"}
          icon={Users}
        />
        <StatCard
          label="Vendors"
          value={data?.stats?.vendors ?? "—"}
          icon={Store}
        />
        <StatCard
          label="Customers"
          value={data?.stats?.customers ?? "—"}
          icon={UserRound}
        />
        <StatCard
          label="Menu items"
          value={data?.stats?.menuItems ?? "—"}
          icon={Pizza}
        />
        <StatCard
          label="Pending approval"
          value={data?.stats?.pendingItems ?? "—"}
          icon={Clock3}
        />
        <StatCard
          label="Transactions"
          value={data?.stats?.transactions ?? "—"}
          icon={Receipt}
        />
      </div>
      <Link
        href="/dashboard/admin/menu-items?status=pending"
        className="mt-5 flex items-center justify-between rounded-2xl border border-[var(--color-divider)] bg-[var(--color-card)] p-5"
      >
        <div>
          <p className="font-bold">Items waiting for approval</p>
          <p className="text-sm text-[var(--color-text-muted)]">
            Review vendor submissions
          </p>
        </div>
        <span className="flex items-center gap-2 font-bold text-[var(--color-primary)]">
          {data?.stats?.pendingItems ?? 0}
          <ArrowRight size={17} />
        </span>
      </Link>
      <section className="mt-8">
        <h3 className="mb-4 text-xl font-[var(--font-heading)] font-bold">
          Recent transactions
        </h3>
        <Card className="rounded-2xl border-[var(--color-divider)] bg-[var(--color-card)]">
          <CardContent className="overflow-x-auto p-0">
            <table className="w-full min-w-[580px] text-left text-sm">
              <thead className="bg-[var(--color-surface-elevated)]">
                <tr>
                  {["Vendor", "Plan", "Amount", "Status", "Date"].map((x) => (
                    <th key={x} className="p-4">
                      {x}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data?.recentTransactions?.map((t: Transaction) => (
                  <tr
                    key={t._id}
                    className="border-t border-[var(--color-divider)]"
                  >
                    <td className="p-4">{t.vendorName || t.vendorEmail}</td>
                    <td className="p-4 capitalize">{t.plan}</td>
                    <td className="p-4">
                      {formatCurrency(t.amount, t.currency || "BDT")}
                    </td>
                    <td className="p-4">
                      <StatusBadge status={t.status} />
                    </td>
                    <td className="p-4">{formatDate(t.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
