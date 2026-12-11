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
import { getVendorSubscription } from "@/lib/apiAction/vendor"
import { useSessionClient } from "@/lib/currentUserSession/useSessionClient"

export default function SubscriptionPage() {
  const [currentPlan, setCurrentPlan] = useState("free"),
    [transactions, setTransactions] = useState<Transaction[]>([])

  const { user } = useSessionClient()

  useEffect(() => {
    try {
      async function LoadUser() {
        const res = await getVendorSubscription(user?.id)
        console.log(res)
        if (res.subscription === "premium") {
          setCurrentPlan("pro")
        }
      }

      LoadUser()
    } catch (error: unknown) {
      toast.error(getErrorMessage(error))
    }
  }, [user])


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
      <div className="grid grid-cols-2 gap-10 max-md:grid-cols-1">
        {subscriptionPlans.map((p) => (
          <Card
            key={p.name}
            className={`rounded-2xl border-[var(--color-divider)] bg-[var(--color-card)] ${currentPlan === p.name.toLowerCase() ? "ring-2 ring-[var(--color-premium)]" : ""}`}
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
              {p.checkout ? (
                currentPlan !== "pro" ? (
                  <form action="/api/checkout_sessions" method="POST">
                    <section>
                      <button
                        type="submit"
                        role="link"
                        className="rounded-[10px] bg-[var(--color-primary)] px-4 py-3 font-bold tracking-wider text-amber-100 shadow-sm shadow-amber-300 hover:-translate-y-1 active:translate-0"
                      >
                        Checkout
                      </button>
                    </section>
                  </form>
                ) : (
                  <span className="text-[18px] font-bold tracking-wider text-[var(--color-premium)] uppercase">
                    Premium User
                  </span>
                )
              ) : (
                <></>
              )}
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
