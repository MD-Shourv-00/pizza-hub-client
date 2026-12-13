"use client"

import { useEffect, useState } from "react"
import { Search, Trash2, Check, X, Info } from "lucide-react"
import PageHeader from "@/components/dashboard/PageHeader"
import FilterTabs from "@/components/dashboard/FilterTabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import StatusBadge from "@/components/dashboard/StatusBadge"
import EmptyState from "@/components/dashboard/EmptyState"
import toast from "react-hot-toast"
import { getErrorMessage } from "@/lib/dashboard-utils"
import type { MenuItem } from "@/types/dashboard"
import { deleteMenuItem, getVendorMenuItem } from "@/lib/apiAction/vendor"
import Image from "next/image"
import Link from "next/link"
import { updateItemsStatus } from "@/lib/apiAction/admin"

const statusOptions = [
  "pending",
  "approved",
  "rejected",
  "all",
].map((value) => ({
  value,
  label: value === "all" ? "All items" : value,
}))

export default function ManageMenuItems() {
  const [items, setItems] = useState<MenuItem[]>([])
  const [status, setStatus] = useState("pending")
  const [query, setQuery] = useState("")

  useEffect(() => {
    async function loadData() {
      try {
        const result = await getVendorMenuItem(status, query, undefined)
        console.log(result)
        setItems(result)
      } catch (error: unknown) {
        toast.error(getErrorMessage(error))
      }
    }

    loadData()
  }, [status, query])

  async function review(
    item: MenuItem,
    id: string,
    nextStatus: "approved" | "rejected"
  ) {
    try {
      await updateItemsStatus(id, nextStatus)
      toast.success(`Item ${nextStatus}`)
      setItems((prev) =>
        prev.map((el) =>
          el._id === item._id ? { ...item, status: nextStatus } : el
        )
      )
    } catch (error: unknown) {
      toast.error(getErrorMessage(error))
    }
  }

  async function handleRemoveItem(
    item: MenuItem,
    id: string,
    vendorEmail: string | undefined
  ) {
    if (!confirm("Delete this menu item?")) return
    try {
      await deleteMenuItem(id, vendorEmail)

      setItems((prev) => prev.filter((el) => el._id !== item._id))

      toast.success("Item deleted")
    } catch (error: unknown) {
      toast.error(getErrorMessage(error))
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage menu items"
        description="Review vendor submissions and control public menu visibility."
      />

      <section className="space-y-5 rounded-2xl border border-[var(--color-divider)] bg-[var(--color-card)] p-5 max-md:p-4">
        <div className="max-w-lg">
          <label className="mb-2 block text-xs font-semibold text-[var(--color-text-muted)]">
            Search menu items
          </label>
          <div className="relative">
            <Search className="absolute top-3 left-3 size-4 text-[var(--color-text-muted)]" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by item name"
              className="h-10 pl-9"
            />
          </div>
        </div>
        <FilterTabs
          label="Filter by status"
          options={statusOptions}
          value={status}
          onChange={setStatus}
        />
      </section>

      {items.length ? (
        <div className="overflow-hidden rounded-2xl border border-[var(--color-divider)] bg-[var(--color-card)]">
          {items.map((item) => (
            <div
              key={item._id}
              className="flex flex-wrap items-center gap-4 border-b border-[var(--color-divider)] p-5 last:border-0 max-md:p-4"
            >
              <div className="relative h-[70px] w-[70px] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.itemName}
                  fill
                  className="absolute size-[68px] rounded-xl object-cover"
                />
              </div>
              <div className="min-w-[160px] flex-1">
                <p className="font-bold">{item.itemName}</p>
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                  {item.vendorId} · {item.category} · ৳{item.price}
                </p>
                <div className="mt-2">
                  <StatusBadge status={item.status} />
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link href={`/dashboard/admin/menu-items/${item._id}`}>
                  <Button
                    size="icon"
                    variant="outline"
                    aria-label={`Edit ${item.itemName}`}
                    className="cursor-pointer"
                  >
                    <Info size={15} />
                  </Button>
                </Link>
                {item.status === "pending" && (
                  <>
                    <Button
                      size="sm"
                      onClick={() => review(item, item._id, "approved")}
                      className="cursor-pointer bg-[var(--color-primary)] text-[var(--color-text-on-primary)]"
                    >
                      <Check size={14} className="mr-1" />
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => review(item, item._id, "rejected")}
                      className="cursor-pointer"
                    >
                      <X size={14} className="mr-1" />
                      Reject
                    </Button>
                  </>
                )}
                <Button
                  size="icon"
                  variant="outline"
                  aria-label={`Delete ${item.itemName}`}
                  onClick={() =>
                    handleRemoveItem(item, item._id, item.vendorEmail)
                  }
                  className="cursor-pointer"
                >
                  <Trash2 size={15} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState title="No menu items found" />
      )}
    </div>
  )
}
