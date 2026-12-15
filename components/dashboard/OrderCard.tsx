"use client"
import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  MapPin,
  CalendarDays,
  Mail,
  MessageSquare,
  UserRound,
  Check,
  X,
  Phone,
  Truck,
} from "lucide-react"
import type { CustomerOrder, MenuItem } from "@/types/dashboard"
import StatusBadge from "./StatusBadge"
import { formatDate, getErrorMessage } from "@/lib/dashboard-utils"
import { menuItemForDetails } from "@/lib/apiAction/vendor"
import toast from "react-hot-toast"
import Image from "next/image"

export default function OrderCard({
  order,
  onDecision,
  customer = false,
  onCancel,
}: {
  order: CustomerOrder
  onDecision?: (d: "accepted" | "rejected" | "delivered") => void
  onStatus?: (s: string) => void
  customer?: boolean
  onCancel?: () => void
}) {
  const [orderedItems, setOrderedItems] = useState<MenuItem | undefined>()
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    async function loadItems() {
      try {
        const result = await menuItemForDetails(order?.productId)
        setOrderedItems(result)
      } catch (error: unknown) {
        toast.error(getErrorMessage(error))
      }
    }
    loadItems()
  }, [orderedItems, order])

  const act = async (fn?: () => void) => {
    if (!fn) return
    setBusy(true)
    try {
      fn()
    } finally {
      setBusy(false)
    }
  }

//   console.log(act);
  return (
    <Card className="rounded-2xl border-[var(--color-divider)] bg-[var(--color-card)] shadow-sm">
      <CardContent className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="relative flex h-[80px] w-[150px] items-center gap-3">
            {orderedItems?.image ? (
              <Image
                src={orderedItems.image}
                alt={orderedItems.itemName}
                fill
                className="absolute size-14 rounded-xl object-cover"
              />
            ) : (
              <span className="grid size-14 place-items-center rounded-xl bg-[var(--color-surface-elevated)]">
                🍕
              </span>
            )}
            <div className="min-w-0">
              <h3 className="truncate font-[var(--font-heading)] font-bold">
                {orderedItems?.itemName || "Menu item"}
              </h3>
              <p className="text-xs text-[var(--color-text-muted)]">
                Order #{orderedItems?._id.slice(-6)} ·{" "}
                {formatDate(order?.createdAt.toString())}
              </p>
            </div>
          </div>
          <StatusBadge status={order.status} />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <p className="flex gap-2">
            <UserRound
              size={16}
              className="shrink-0 text-[var(--color-primary)]"
            />
            {customer ? orderedItems?.vendorEmail || "Vendor" : order.name}
          </p>
          <p className="flex gap-2">
            <CalendarDays
              size={16}
              className="shrink-0 text-[var(--color-primary)]"
            />
            Delivery: {formatDate(order.deliveryDate.toString())}
          </p>
          <p className="col-span-2 flex gap-2">
            <MapPin
              size={16}
              className="shrink-0 text-[var(--color-primary)]"
            />
            {order.address}
          </p>
        </div>
        {order.message && (
          <p className="mt-3 line-clamp-2 text-sm text-[var(--color-text-muted)]">
            <MessageSquare size={14} className="mr-2 inline" />
            {order.message}
          </p>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--color-divider)] pt-4">
          <Dialog>
            <DialogTrigger className="bg-[var(--color-primary)] rounded-2xl px-4 py-3 cursor-pointer hover:bg-amber-800 duration-300">View details</DialogTrigger>
            <DialogContent className="bg-black/70 text-white dark:bg-white/70 dark:text-black">
              <DialogHeader>
                <DialogTitle>Order details</DialogTitle>
              </DialogHeader>
              <div className="space-y-3 text-sm">
                <p>
                  <b>Customer:</b> {order.name}
                </p>
                <p className="flex items-center gap-2">
                  <Phone size={15} />
                  {order.mobile}
                </p>
                <p>
                  <b>Address:</b> {order.address}
                </p>
                <p>
                  <b>Message:</b> {order.message || "No message"}
                </p>
                <p>
                  <b>Delivery date:</b>{" "}
                  {formatDate(order.deliveryDate.toString())}
                </p>
              </div>
            </DialogContent>
          </Dialog>
          {!customer && order.status === "pending" && (
            <>
              <Button
                size="sm"
                disabled={busy}
                onClick={() => act(() => onDecision?.("accepted"))}
                className="cursor-pointer bg-[var(--color-primary)] text-[var(--color-text-on-primary)]"
              >
                <Check size={15} className="mr-1" />
                Accept
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={busy}
                onClick={() => act(() => onDecision?.("rejected"))}
                className="cursor-pointer"
              >
                <X size={15} className="mr-1" />
                Reject
              </Button>
            </>
          )}
          {!customer && ["accepted"].includes(order.status) && (
            <Button
              size="sm"
              variant="outline"
              disabled={busy}
              onClick={() => act(() => onDecision?.("delivered"))}
              className="cursor-pointer"
            >
              <Truck size={15} className="mr-1" />
              Delivered
            </Button>
          )}
          {customer && order.status === "pending" && (
            <Button
              size="sm"
              variant="outline"
              disabled={busy}
              onClick={() => act(onCancel)}
              className="cursor-pointer"
            >
              Cancel order
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
