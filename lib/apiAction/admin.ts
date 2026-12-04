import { apiRequest } from "./fetchHelper";

export async function updateItemsStatus(id: string, nextStatus: "approved" | "rejected") {
  const result = await apiRequest<{
    acknowledged: boolean,
    modifiedCount: number
  }>(`/menuItemsUpdateStatus?id=${id}`, { method: "PATCH", body: { nextStatus } })

  return result;
}