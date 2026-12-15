import { CustomerOrder, DashboardUser, MenuItem } from "@/types/dashboard";
import { apiRequest } from "./fetchHelper";

/*============= vendor api action =============*/

interface TypeOfItemsData {
  image: string;
  price: number;
  status: string;
  vendorId: string | undefined;
  vendorEmail: string | undefined;
  active: boolean;
}

export async function createMenuItem(data: TypeOfItemsData) {
  const result = await apiRequest<Response>("/menuItems", { method: "POST", body: data});

  return result;
}

export async function getVendorMenuItem(status: string, query: string, vendorId: string | undefined) {
  const params = new URLSearchParams({
    status, 
    query,
  }).toString();

  console.log(vendorId)

  const result = await apiRequest<MenuItem[]>(`/menuItems?${params}&vendorId=${vendorId}`);

  return result;
}

//  common details fetch
export async function menuItemForDetails(id:string ) {

  const result = await apiRequest<MenuItem>(`/menuItems/${id}`);

  return result;
}

type updatedDataType = {
  id: string,
  isActive: boolean,
}

export async function updateActiveField(updatedData: updatedDataType){
  const result = await apiRequest<{
    acknowledged: boolean,
    modifiedCount: number
}>(`/menuItems`, {method: "PATCH", body: updatedData })

  return result;
}

// menu delete by vendor and admin both
export async function deleteMenuItem(id: string, vendorEmail:string | undefined){
  const result = await apiRequest<{
    deletedCount: number
}>(`/menuItems?id=${id}&vendorEmail=${vendorEmail}`, {method: "DELETE"})

  return result;
}


export async function updateMenuItem(id: string, updatedData: {image: string}){
  const result = await apiRequest<{
    modifiedCount: number
  }>(`/updateMenuItems?id=${id}`, {method: "PATCH", body: updatedData})

  return result;
}

// get my order
export const getCusomerOrdersForVendor = async (status: string, vendorId?: string | undefined) => {
  const result = await apiRequest<CustomerOrder[]>(`/orderItems?id=${vendorId}&status=${status}`,)
    return result;
}

//get vendor subscription and isBlocked field 
export const getVendorSubscription = async (vendorId?: string | undefined) => {
  const result = await apiRequest<DashboardUser>(`/vendor/sub-and-block?vendorId=${vendorId}`)
    
  return result;
}

// count vendor created menu item by vendor id
export const countVendorMenuItem = async (vendorId?: string | undefined) => {
  const result = await apiRequest<number>(`/count-my-menuItems?vendorId=${vendorId}`)
    
  return result;
}

// overview data for vendor dashboard
export const getVendorOverview = async (vendorId?: string | undefined) => {
  const result = await apiRequest<{
    subscription: string;
    stats: {
      totalItems: number;
      activeItems: number;
      pendingOrders: number;
      acceptedOrders: number;
    };
    todayOrders: CustomerOrder[];
  }>(`/vendor-overview?vendorId=${vendorId}`)

  return result;
}









