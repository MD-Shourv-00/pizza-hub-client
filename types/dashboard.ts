export type UserRole = "admin" | "vendor" | "customer";
export type SubscriptionPlan = "free" | "basic" | "pro" | "premium";
export type MenuStatus = "pending" | "approved" | "rejected" | "inactive";
export type OrderStatus = "pending" | "accepted" | "rejected" | "delivered" | "cancelled";
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";
export type SubscriptionTier = 'free' | 'pro' | 'enterprise';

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
  active: boolean;
  createdAt: string;
  vendorEmail?: string;
}

export interface CustomerOrder {
  _id: string;
  deliveryCharge: number;
  customerId: string | undefined;
  vendorId: string;
  productId: string;
  createdAt: Date;
  deliveryDate: Date;
  status: OrderStatus;
  name: string;
  mobile: string;
  address: string;
  message: string;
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
  _id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  createdAt: Date | string;
  updatedAt: Date | string;
  role: UserRole;
  subscription: SubscriptionTier;
  isBlocked: boolean;
  expireDate: Date | string | null;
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
