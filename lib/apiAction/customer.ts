import { CustomerOrder } from "@/types/dashboard"
import { apiRequest } from "./fetchHelper"

// created order info 
export const createOrder = async (orderData: CustomerOrder) => {
    const result = await apiRequest("/orderItems", { method: "POST", body: orderData })
    return result;
}

//see order info
export const getCustomerOrders = async (status: string, customerId: string | undefined) => {
    const result = await apiRequest<CustomerOrder[]>(`/orderItems?id=${customerId}&status=${status}`,)
    return result;
}