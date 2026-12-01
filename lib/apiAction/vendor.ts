import { apiRequest, jsonBody } from "./client";
import type { CustomerOrder, MenuItem, Transaction } from "@/types/dashboard";

export async function getVendorOverview() {
  return await apiRequest<{
    stats: Record<string, number>;
    todayOrders: CustomerOrder[];
    subscription: string;
  }>("/api/vendor/overview");
}

export async function getVendorMenuItems(status = "all") {
  return await apiRequest<{ items: MenuItem[] }>(
    `/api/vendor/menu-items?status=${encodeURIComponent(status)}`,
  );
}

export async function createMenuItem(data) {
  const res = await fetch("/menuItems", {
    method: "POST",
    headers:{
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
}

export async function getVendorMenuItem(id: string) {
  return await apiRequest<{ item: MenuItem }>(
    `/api/vendor/menu-items/${encodeURIComponent(id)}`,
  );
}

export async function updateMenuItem(
  id: string,
  data: Record<string, unknown>,
) {
  return await apiRequest(`/api/vendor/menu-items/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: jsonBody(data),
  });
}

export async function deleteMenuItem(id: string) {
  return await apiRequest(`/api/vendor/menu-items/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export async function getVendorOrders(status = "all") {
  return await apiRequest<{ orders: CustomerOrder[] }>(
    `/api/vendor/orders?status=${encodeURIComponent(status)}`,
  );
}

export async function decideOrder(
  id: string,
  decision: "accept" | "reject",
) {
  return await apiRequest(
    `/api/vendor/orders/${encodeURIComponent(id)}/decision`,
    { method: "PATCH", body: jsonBody({ decision }) },
  );
}

export async function updateOrderStatus(id: string, status: string) {
  return await apiRequest(
    `/api/vendor/orders/${encodeURIComponent(id)}/status`,
    { method: "PATCH", body: jsonBody({ status }) },
  );
}

export async function createCheckoutSession(plan: string) {
  return await apiRequest<{ url: string }>(
    "/api/vendor/subscription/checkout",
    { method: "POST", body: jsonBody({ plan }) },
  );
}

export async function getVendorTransactions() {
  return await apiRequest<{ transactions: Transaction[]; subscription?: string; subscriptionPlan?: string }>(
    "/api/vendor/subscription/transactions",
  );
}
