import { MenuItem } from "@/types/dashboard";
import { apiRequest } from "./fetchHelper";

export async function getPublicMenuItems(selectedCategory?: string | null, limit = 0) {
  const result = await apiRequest<MenuItem[]>(`/all-menuItems?selectedCategory=${selectedCategory}&limit=${limit}`)

  return result;
}
