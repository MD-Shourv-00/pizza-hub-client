import { apiRequest, jsonBody } from "./fetchHelper";
import type { AdminOverview, AdminUser, MenuItem, Transaction } from "@/types/dashboard";

export async function getAdminOverview() {
  return await apiRequest<AdminOverview>("/api/admin/overview");
}

export async function getAdminUsers(params = "") {
  return await apiRequest<{ users: AdminUser[] }>(`/api/admin/users${params}`);
}

export async function updateUser(
  id: string,
  data: Record<string, unknown>,
) {
  return await apiRequest(`/api/admin/users/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: jsonBody(data),
  });
}

export async function deleteUser(id: string) {
  return await apiRequest(`/api/admin/users/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export async function getAdminMenuItems(status = "all", q = "") {
  const query = new URLSearchParams({ status, q });
  return await apiRequest<{ items: MenuItem[] }>(
    `/api/admin/menu-items?${query.toString()}`,
  );
}

export async function reviewMenuItem(
  id: string,
  status: "approved" | "rejected" | "inactive",
) {
  return await apiRequest(
    `/api/admin/menu-items/${encodeURIComponent(id)}/review`,
    { method: "PATCH", body: jsonBody({ status }) },
  );
}

export async function deleteAdminMenuItem(id: string) {
  return await apiRequest(`/api/admin/menu-items/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export async function getAdminTransactions(params = "") {
  return await apiRequest<{
    transactions: Transaction[];
    totalRevenue: number;
  }>(`/api/admin/transactions${params}`);
}
