import { MenuItem } from "@/types/dashboard";
import { apiRequest } from "./fetchHelper";

/*============= vendor api action =============*/

interface TypeOfItemsData {
  image: string;
  price: number;
  status: string;
  vendorId: string | undefined;
  vendorEmail: string | undefined;
}

export async function createMenuItem(data: TypeOfItemsData) {
  const result = await apiRequest<Response>("/menuItems", { method: "POST", body: data});

  return result;
}

export async function getVendorMenuItem(status: string, query: string) {
  const search = new URLSearchParams({
    status, 
    query
  })
  const result = await apiRequest<MenuItem[]>(`/menuItems?search=${search}`);

  return result;
}



