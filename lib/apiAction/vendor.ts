import { apiRequest } from "./fetchHelper";

interface TypeOfItemsData {
  image: string;
  price: number;
  status: string;
}

export async function createMenuItem(data: TypeOfItemsData) {
  const result = await apiRequest<Response>("/menuItems", { method: "POST", body: data});

  return result;
}

