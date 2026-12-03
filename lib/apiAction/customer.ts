import { apiRequest, jsonBody } from "./fetchHelper";
import type { CustomerOrder } from "@/types/dashboard";

export async function getCustomerOverview() {
  return await apiRequest<{
    stats: Record<string, number>;
    latestOrder: CustomerOrder | null;
  }>("/api/customer/overview");
}

export async function getCustomerOrders(status = "all") {
  return await apiRequest<{ orders: CustomerOrder[] }>(
    `/api/customer/orders?status=${encodeURIComponent(status)}`,
  );
}

export async function cancelCustomerOrder(id: string) {
  return await apiRequest(
    `/api/customer/orders/${encodeURIComponent(id)}/cancel`,
    { method: "PATCH", body: jsonBody({}) },
  );
}
