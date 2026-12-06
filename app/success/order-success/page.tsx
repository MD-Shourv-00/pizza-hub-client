import Link from "next/link"
import {
  CheckCircle2,
  Clock3,
  MapPin,
  Phone,
  Receipt,
  ArrowRight,
  Bike,
  ChefHat,
} from "lucide-react"
import { Button } from "@/components/ui/button"

// Temporary dummy data
const order = {
  orderId: "PH-20261205-0082",
  deliveryCharge: 70,
  totalPrice: 1150,
  status: "Pending",
}

const formatPrice = (price: number) => `৳${price.toLocaleString("en-BD")}`

export default function OrderSuccessPage() {

  return (
    <main className="min-h-screen bg-[var(--color-bg)] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-2xl">
        {/* SUCCESS MESSAGE */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-[var(--color-primary)]/10">
            <CheckCircle2 className="size-9 text-[var(--color-primary)]" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-dark)] sm:text-4xl">
            Order Received!
          </h1>

          <p className="mt-2 text-[var(--color-text-muted)]">
            Thank you for ordering from PizzaHub. Your pizza journey has
            started!
          </p>
        </div>

        {/* RECEIPT */}
        <div className="relative overflow-hidden rounded-2xl bg-[var(--color-cream)] shadow-[var(--color-dark)]/10 shadow-xl">
          {/* Receipt Header */}
          <div className="bg-[var(--color-dark)] px-6 py-8 text-center text-[var(--color-cream)]">
            <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-[var(--color-primary)]">
              <Receipt className="size-6" />
            </div>

            <h2 className="text-2xl font-black tracking-widest">PIZZAHUB</h2>

            <p className="mt-1 text-xs tracking-[0.25em] text-[var(--color-text-on-dark)]">
              FRESHLY MADE, HAPPINESS DELIVERED
            </p>

            <div className="mt-6">
              <p className="text-xs text-[var(--color-text-on-dark)]">
                ORDER NUMBER
              </p>
              <p className="mt-1 font-mono text-xl font-bold tracking-wider">
                {order.orderId}
              </p>
            </div>
          </div>

          {/* Receipt Body */}
          <div className="space-y-6 p-6 sm:p-8">
            {/* Status */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-[var(--color-primary)]/40 bg-[var(--color-primary)]/5 p-4">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-[var(--color-primary)]/10">
                  <Clock3 className="size-5 text-[var(--color-primary)]" />
                </div>

                <div>
                  <p className="font-semibold text-[var(--color-dark)]">
                    Order Status
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Waiting for restaurant confirmation
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-[var(--color-primary)] px-3 py-1 text-xs font-bold tracking-wide text-[var(--color-cream)] uppercase">
                {order.status}
              </span>
            </div>

            <div className="border-t border-dashed border-[var(--color-divider)]" />

            <div className="border-t border-dashed border-[var(--color-divider)]" />


            <div className="border-t border-dashed border-[var(--color-divider)]" />


            {/* Receipt Footer */}
            <div className="border-t border-dashed border-[var(--color-divider)] pt-6 text-center">
              <ChefHat className="mx-auto mb-2 size-7 text-[var(--color-primary)]" />

              <p className="font-bold text-[var(--color-dark)]">
                Thank You for Choosing PizzaHub!
              </p>

              <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                We hope every bite makes you happy.
              </p>

              <p className="mt-5 font-mono text-xs tracking-[0.3em] text-[var(--color-text-muted)]">
                * * * ENJOY YOUR MEAL * * *
              </p>
            </div>
          </div>
        </div>

        {/* Dashboard Button */}
        <div className="mt-8 text-center">
          <Button
            asChild
            className="h-12 rounded-xl bg-[var(--color-primary)] px-7 font-semibold text-[var(--color-cream)] hover:bg-[var(--color-dark)] dark:hover:bg-[var(--color-btn-hover)]"
          >
            <Link href="/dashboard/customer/orders">
              Go to My Orders
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
