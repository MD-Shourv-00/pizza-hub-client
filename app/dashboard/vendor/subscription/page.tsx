"use client"
import { useEffect, useState } from "react"
import { Crown, Check } from "lucide-react"
import PageHeader from "@/components/dashboard/PageHeader"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import StatusBadge from "@/components/dashboard/StatusBadge"
import { subscriptionPlans } from "@/StaticsData/dashboardData/plans"
import { formatCurrency, formatDate } from "@/lib/dashboard-utils"
import toast from "react-hot-toast"
import { getErrorMessage } from "@/lib/dashboard-utils"
import type { Transaction } from "@/types/dashboard"

export default function SubscriptionPage() {
  const [current, setCurrent] = useState("free"),
    [currentPlan, setCurrentPlan] = useState("free"),
    [transactions, setTransactions] = useState<Transaction[]>([]),
    [busy, setBusy] = useState("")
//   useEffect(() => {
//     getVendorTransactions()
//       .then((x) => {
//         setTransactions(x.transactions)
//         setCurrent(x.subscription || "free")
//         setCurrentPlan(x.subscriptionPlan || "free")
//       })
//       .catch((error: unknown) => toast.error(getErrorMessage(error)))
//   }, [])
//   async function upgrade(plan: string) {
//     setBusy(plan)
//     try {
//       const result = await createCheckoutSession(plan)
//       window.location.href = result.url
//     } catch (e: unknown) {
//       toast.error(getErrorMessage(e))
//     } finally {
//       setBusy("")
//     }
//   }
  return (
    <div>
      <PageHeader
        title="Subscription"
        description="Choose a plan that helps your kitchen grow."
      />
      <div className="grid grid-cols-3 gap-4">
        {subscriptionPlans.map((p) => (
          <Card
            key={p.name}
            className={`rounded-2xl border-[var(--color-divider)] bg-[var(--color-card)] ${currentPlan === p.name.toLowerCase() ? "ring-2 ring-[var(--color-primary)]" : ""}`}
          >
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-[var(--font-heading)] font-bold">
                  {p.name}
                </h3>
                {p.name === "Pro" && (
                  <Crown className="text-[var(--color-primary)]" />
                )}
              </div>
              <p className="mt-4 text-3xl font-[var(--font-heading)] font-bold">
                {p.price === 0 ? "Free" : formatCurrency(p.price)}
                <span className="text-sm font-normal text-[var(--color-text-muted)]">
                  {" "}
                  / month
                </span>
              </p>
              <ul className="my-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm">
                    <Check size={16} className="text-[var(--color-primary)]" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                disabled={
                  currentPlan === p.name.toLowerCase() ||
                  busy !== "" ||
                  p.price === 0
                }
                // onClick={() => upgrade(p.name.toLowerCase())}
                className="w-full cursor-pointer bg-[var(--color-primary)] text-[var(--color-text-on-primary)]"
              >
                {currentPlan === p.name.toLowerCase()
                  ? "Current plan"
                  : busy === p.name.toLowerCase()
                    ? "Redirecting..."
                    : "Upgrade"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      <section className="mt-8">
        <h3 className="mb-4 text-xl font-[var(--font-heading)] font-bold">
          Payment history
        </h3>
        {transactions.length ? (
          <div className="overflow-x-auto rounded-2xl border border-[var(--color-divider)] bg-[var(--color-card)]">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-[var(--color-surface-elevated)]">
                <tr>
                  {["Plan", "Amount", "Status", "Date"].map((x) => (
                    <th key={x} className="p-4">
                      {x}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr
                    key={t._id}
                    className="border-t border-[var(--color-divider)]"
                  >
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
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-[var(--color-divider)] p-8 text-center text-sm text-[var(--color-text-muted)]">
            No transactions yet.
          </p>
        )}
      </section>
    </div>
  )
}

