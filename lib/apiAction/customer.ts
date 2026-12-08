import { CustomerOrder } from "@/types/dashboard"
import { apiRequest } from "./fetchHelper"

// created order info 
export const createOrder = async (orderData: CustomerOrder) => {
    const result = await apiRequest("/orderItems", { method: "POST", body: orderData })
    return result;
}

//see order info
export const getCustomerOrders = async (status: string, customerId?: string | undefined, vendorId?: string | undefined) => {
    const result = await apiRequest<CustomerOrder[]>(`/orderItems?id=${customerId}&status=${status}`,)
    return result;
}

//updateOrderStatus order (for customer and vendor)
export const updateOrderStatus = async (updatedOrder: {newStatus: string}, orderId: string | undefined) => {
    const result = await apiRequest<{ modifiedCount : number }>(`/orderItemsNewStatus?orderId=${orderId}`, {method: "PATCH", body: updatedOrder})
    return result;
}

