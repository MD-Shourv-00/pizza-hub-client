"use client";

import { useEffect, useState } from "react";
import { Search, Trash2, Check, X } from "lucide-react";
import PageHeader from "@/components/dashboard/PageHeader";
import FilterTabs from "@/components/dashboard/FilterTabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import StatusBadge from "@/components/dashboard/StatusBadge";
import EmptyState from "@/components/dashboard/EmptyState";
import {
  getAdminMenuItems,
  reviewMenuItem,
  deleteAdminMenuItem,
} from "@/lib/apiAction/admin";
import toast from "react-hot-toast";
import { getErrorMessage } from "@/lib/dashboard-utils";
import type { MenuItem } from "@/types/dashboard";

const statusOptions = ["pending", "approved", "rejected", "inactive", "all"].map((value) => ({
  value,
  label: value === "all" ? "All items" : value,
}));

export default function ManageMenuItems() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [status, setStatus] = useState("pending");
  const [query, setQuery] = useState("");

  async function load() {
    try {
      const result = await getAdminMenuItems(status, query);
      setItems(result.items);
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  }

  useEffect(() => {
    load();
  }, [status]);

  async function review(id: string, nextStatus: "approved" | "rejected" | "inactive") {
    try {
      await reviewMenuItem(id, nextStatus);
      toast.success(`Item ${nextStatus}`);
      await load();
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this menu item?")) return;
    try {
      await deleteAdminMenuItem(id);
      toast.success("Item deleted");
      await load();
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage menu items"
        description="Review vendor submissions and control public menu visibility."
      />

      <section className="rounded-2xl border border-[var(--color-divider)] bg-[var(--color-card)] p-5 max-md:p-4">
        <div className="mb-5 flex flex-wrap items-end gap-3">
          <div className="min-w-[220px] flex-1">
            <label className="mb-2 block text-xs font-semibold text-[var(--color-text-muted)]">
              Search menu items or vendors
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-3 size-4 text-[var(--color-text-muted)]" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => event.key === "Enter" && load()}
                placeholder="Search by item or vendor name"
                className="h-10 pl-9"
              />
            </div>
          </div>
          <Button onClick={load} className="h-10 cursor-pointer bg-[var(--color-primary)] px-5 text-[var(--color-text-on-primary)]">
            Search
          </Button>
        </div>
        <FilterTabs label="Filter by status" options={statusOptions} value={status} onChange={setStatus} />
      </section>

      {items.length ? (
        <div className="overflow-hidden rounded-2xl border border-[var(--color-divider)] bg-[var(--color-card)]">
          {items.map((item) => (
            <div key={item._id} className="flex flex-wrap items-center gap-4 border-b border-[var(--color-divider)] p-5 last:border-0 max-md:p-4">
              <img src={item.image} alt={item.itemName} className="size-[68px] rounded-xl object-cover" />
              <div className="min-w-[160px] flex-1">
                <p className="font-bold">{item.itemName}</p>
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                  {item.vendorName || item.vendorId} · {item.category} · ৳{item.price}
                </p>
                <div className="mt-2"><StatusBadge status={item.status} /></div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {item.status === "pending" && (
                  <>
                    <Button size="sm" onClick={() => review(item._id, "approved")} className="cursor-pointer bg-[var(--color-primary)] text-[var(--color-text-on-primary)]">
                      <Check size={14} className="mr-1" />Approve
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => review(item._id, "rejected")} className="cursor-pointer">
                      <X size={14} className="mr-1" />Reject
                    </Button>
                  </>
                )}
                {item.status === "approved" && (
                  <Button size="sm" variant="outline" onClick={() => review(item._id, "inactive")} className="cursor-pointer">
                    Set inactive
                  </Button>
                )}
                <Button size="icon" variant="outline" aria-label={`Delete ${item.itemName}`} onClick={() => remove(item._id)} className="cursor-pointer">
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
  );
}
