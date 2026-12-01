"use client";

import { useEffect, useState } from "react";
import { Search, ShieldCheck, ShieldOff, Trash2 } from "lucide-react";
import PageHeader from "@/components/dashboard/PageHeader";
import FilterTabs from "@/components/dashboard/FilterTabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import StatusBadge from "@/components/dashboard/StatusBadge";
import EmptyState from "@/components/dashboard/EmptyState";
import { getAdminUsers, updateUser, deleteUser } from "@/lib/apiAction/admin";
import toast from "react-hot-toast";
import { getErrorMessage } from "@/lib/dashboard-utils";
import type { AdminUser, UserRole } from "@/types/dashboard";

const roleFilters = ["all", "admin", "vendor", "customer"].map((value) => ({
  value,
  label: value === "all" ? "All roles" : value,
}));

export default function ManageUsers() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");

  async function load() {
    try {
      const params = new URLSearchParams();
      if (role !== "all") params.set("role", role);
      if (query) params.set("q", query);
      const result = await getAdminUsers(`?${params.toString()}`);
      setUsers(result.users);
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  }

  useEffect(() => { load(); }, [role]);

  async function block(user: AdminUser) {
    try {
      await updateUser(user.id, { isBlocked: !user.isBlocked });
      toast.success("User updated");
      await load();
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  }

  async function remove(id: string) {
    if (!confirm("Permanently delete this user?")) return;
    try {
      await deleteUser(id);
      toast.success("User deleted");
      await load();
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  }

  async function changeRole(id: string, nextRole: UserRole) {
    try {
      await updateUser(id, { role: nextRole });
      toast.success("Role updated");
      await load();
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Manage users" description="Search accounts, manage roles and restrict abusive accounts." />
      <section className="space-y-5 rounded-2xl border border-[var(--color-divider)] bg-[var(--color-card)] p-5 max-md:p-4">
        <div className="flex flex-wrap items-end gap-3">
          <div className="min-w-[220px] max-w-lg flex-1">
            <label className="mb-2 block text-xs font-semibold text-[var(--color-text-muted)]">Search users</label>
            <div className="relative">
              <Search className="absolute left-3 top-3 size-4 text-[var(--color-text-muted)]" />
              <Input value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={(event) => event.key === "Enter" && load()} placeholder="Search name or email" className="h-10 pl-9" />
            </div>
          </div>
          <Button onClick={load} className="h-10 cursor-pointer bg-[var(--color-primary)] px-5 text-[var(--color-text-on-primary)]">Search</Button>
        </div>
        <FilterTabs label="Filter by role" options={roleFilters} value={role} onChange={setRole} />
      </section>

      {users.length ? (
        <div className="overflow-x-auto rounded-2xl border border-[var(--color-divider)] bg-[var(--color-card)]">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="bg-[var(--color-surface-elevated)] text-xs uppercase tracking-wide text-[var(--color-text-muted)]">
              <tr>{["User", "Role", "Subscription", "Status", "Actions"].map((heading) => <th key={heading} className="p-4 font-semibold">{heading}</th>)}</tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-t border-[var(--color-divider)]">
                  <td className="p-4"><p className="font-semibold">{user.name}</p><p className="text-xs text-[var(--color-text-muted)]">{user.email}</p></td>
                  <td className="p-4">
                    <Select value={user.role} onValueChange={(value) => changeRole(user.id, value as UserRole)}>
                      <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
                      <SelectContent>{["customer", "vendor", "admin"].map((value) => <SelectItem key={value} value={value}>{value}</SelectItem>)}</SelectContent>
                    </Select>
                  </td>
                  <td className="p-4">{user.role === "vendor" ? <StatusBadge status={user.subscription || "free"} /> : "—"}</td>
                  <td className="p-4"><StatusBadge status={user.isBlocked ? "blocked" : "active"} /></td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => block(user)} className="cursor-pointer">
                        {user.isBlocked ? <ShieldCheck size={14} /> : <ShieldOff size={14} />}
                        <span className="ml-1">{user.isBlocked ? "Unblock" : "Block"}</span>
                      </Button>
                      <Button size="icon" variant="outline" aria-label={`Delete ${user.name}`} onClick={() => remove(user.id)} className="cursor-pointer"><Trash2 size={14} /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState title="No users found" />
      )}
    </div>
  );
}
