export type UserRole = "admin" | "vendor" | "customer";
export type SubscriptionPlan = "free" | "basic" | "pro" | "premium";
export type MenuStatus = "pending" | "approved" | "rejected" | "inactive";
export type OrderStatus = "pending" | "accepted" | "rejected" | "preparing" | "delivered" | "cancelled";
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export interface DashboardUser {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role: UserRole;
  subscription?: SubscriptionPlan;
  isBlocked?: boolean;
}

export interface MenuItem {
  _id: string;
  vendorId: string;
  itemName: string;
  image: string;
  category: string;
  price: number;
  description: string;
  area: string;
  city: string;
  status: MenuStatus;
  isActive: boolean;
  createdAt: string;
  vendorEmail?: string;
}

export interface CustomerOrder {
  _id: string;
  customerId: string;
  vendorId: string;
  customerName: string;
  customerEmail: string;
  itemId: string;
  itemName: string;
  itemImage?: string;
  quantity?: number;
  totalAmount?: number;
  deliveryDate: string;
  deliveryAddress: string;
  deliveryType?: string;
  message?: string;
  status: OrderStatus;
  createdAt: string;
  vendorName?: string;
  vendorEmail?: string;
}

export interface Transaction {
  _id: string;
  vendorId: string;
  vendorName?: string;
  vendorEmail?: string;
  plan: string;
  amount: number;
  currency: string;
  stripeSessionId?: string;
  stripeSubscriptionId?: string;
  status: PaymentStatus;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  subscription?: SubscriptionPlan;
  isBlocked: boolean;
}

export interface AdminOverview {
  stats: {
    users: number;
    vendors: number;
    customers: number;
    menuItems: number;
    pendingItems: number;
    transactions: number;
  };
  recentTransactions: Transaction[];
}

export interface ApiError {
  message: string;
  status?: number;
}
