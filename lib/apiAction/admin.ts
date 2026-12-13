import { AdminOverview, AdminUser, Transaction } from "@/types/dashboard";
import { apiRequest } from "./fetchHelper";

export async function updateItemsStatus(id: string, nextStatus: "approved" | "rejected") {
  const result = await apiRequest<{
    acknowledged: boolean,
    modifiedCount: number
  }>(`/menuItemsUpdateStatus?id=${id}`, { method: "PATCH", body: { nextStatus } })

  return result;
}

// get all user
export async function getAllUsers(paramsString: string) {
  console.log(paramsString);
  const result = await apiRequest<AdminUser[]>(`/all-user?${paramsString}`);

  return result;
}

// get all transactions for admin dashboard
export async function getAdminTransactions(paramsString: string) {
  const result = await apiRequest<{ transactions: Transaction[]; totalRevenue: number }>(
    `/all-transactions?${paramsString}`
  );

  return result;
}

// overview data (stats + recent transactions) for admin dashboard
export async function getAdminOverview() {
  const result = await apiRequest<AdminOverview>("/admin-overview");

  return result;
}

// update user field
export async function updateUserInfo(id: string, updatedField: { isBlocked?: boolean, role?: string }) {
  console.log(id, updatedField)
  const result = await apiRequest(`/update-user?id=${id}`, { method: "PATCH", body: { updatedField } })

  return result;
}

// dekete yser acciybt
export async function deleteUserAccount(id: string){
  const result = await apiRequest<{ deletedCount: number }>(`/delete-user?id=${id}`, {method: "DELETE"});

  return result;
}