"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Plus, Search, Trash2, Pencil, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import FilterTabs from "@/components/dashboard/FilterTabs"
import PageHeader from "@/components/dashboard/PageHeader"
import StatusBadge from "@/components/dashboard/StatusBadge"
import EmptyState from "@/components/dashboard/EmptyState"
import { getVendorMenuItem, updateActiveField } from "@/lib/apiAction/vendor"
import { formatCurrency, getErrorMessage } from "@/lib/dashboard-utils"
import toast from "react-hot-toast"
import type { MenuItem } from "@/types/dashboard"
import Image from "next/image"

const statusOptions = [
  "all",
  "pending",
  "approved",
  "rejected",
  "inactive",
].map((value) => ({
  value,
  label: value === "all" ? "All items" : value,
}))

export default function VendorMenuItems() {
  const [items, setItems] = useState<MenuItem[]>([])
  const [status, setStatus] = useState("all")
  const [query, setQuery] = useState("")

  useEffect(() => {
    async function loadData() {
      try {
        const result = await getVendorMenuItem(status, query)
        setItems(result)
      } catch (error: unknown) {
        toast.error(getErrorMessage(error))
      }
    }

    loadData()
  }, [status, query])

  //handleAvailablity
  async function availability(item: MenuItem) {
    try {
      const updatedData = {
        id: item._id,
        isActive: !item.active,
      }

      const result = await updateActiveField(updatedData)

      if (result.modifiedCount > 0) {
        setItems((prev) =>
          prev.map((el) =>
            el._id === item._id ? { ...el, active: updatedData.isActive } : el
          )
        )

        toast.success("Availability updated!")
      }
    } catch (error: unknown) {
      toast.error(getErrorMessage(error))
    }
  }

  // async function availability(item: MenuItem) {
  //   try {
  //     await updateMenuItem(item._id, { isActive: !item.isActive })
  //     toast.success("Availability updated")
  //     await load()
  //   } catch (error: unknown) {
  //     toast.error(getErrorMessage(error))
  //   }
  // }

  // async function remove(id: string) {
  //   if (!confirm("Delete this menu item?")) return
  //   try {
  //     await deleteMenuItem(id)
  //     toast.success("Item deleted")
  //     await load()
  //   } catch (error: unknown) {
  //     toast.error(getErrorMessage(error))
  //   }
  // }

  return (
    <div className="space-y-6">
      <PageHeader
        title="My menu items"
        description="Manage your submitted items and their availability."
        action={
          <Link href="/dashboard/vendor/add-menu-item">
            <Button className="cursor-pointer bg-[var(--color-primary)] text-[var(--color-text-on-primary)]">
              <Plus size={16} className="mr-2" />
              Add new item
            </Button>
          </Link>
        }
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
                  {item.category} · {formatCurrency(item.price)}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <StatusBadge status={item.status} />
                  {item.status === "approved" && (
                    <label className="flex cursor-pointer items-center gap-2 text-xs text-[var(--color-text-muted)]">
                      <input
                        type="checkbox"
                        checked={item.active}
                        onChange={() => availability(item)}
                      />
                      Available
                    </label>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <Link href={`/dashboard/vendor/menu-items/${item._id}`}>
                  <Button
                    size="icon"
                    variant="outline"
                    aria-label={`Edit ${item.itemName}`}
                    className="cursor-pointer"
                  >
                    <Info size={15} />
                  </Button>
                </Link>
                <Button
                  size="icon"
                  variant="outline"
                  aria-label={`Edit ${item.itemName}`}
                  className="cursor-pointer"
                >
                  <Pencil size={15} />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  aria-label={`Delete ${item.itemName}`}
                  // onClick={() => remove(item._id)}
                  className="cursor-pointer"
                >
                  <Trash2 size={15} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No menu items found"
          description="Try another filter or add your first menu item."
        />
      )}
    </div>
  )
}
