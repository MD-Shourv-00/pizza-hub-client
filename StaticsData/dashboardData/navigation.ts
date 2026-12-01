import type { UserRole } from "@/types/dashboard"
export const dashboardNavigation: Record<
  UserRole,
  { label: string; href: string; icon: string }[]
> = {
  vendor: [
    { label: "Overview", href: "/dashboard/vendor", icon: "LayoutDashboard" },
    {
      label: "My Menu Items",
      href: "/dashboard/vendor/menu-items",
      icon: "Pizza",
    },
    {
      label: "Add Menu Item",
      href: "/dashboard/vendor/add-menu-item",
      icon: "PlusCircle",
    },
    {
      label: "Customer Orders",
      href: "/dashboard/vendor/orders",
      icon: "ClipboardList",
    },
    {
      label: "Subscription",
      href: "/dashboard/vendor/subscription",
      icon: "Crown",
    },
    {
      label: "Profile Settings",
      href: "/dashboard/vendor/profile",
      icon: "Settings",
    },
  ],

  customer: [
    {
      label: "Overview",
      href: "/dashboard/customer",
      icon: "LayoutDashboard",
    },
    {
      label: "My Orders",
      href: "/dashboard/customer/orders",
      icon: "ShoppingBag",
    },
    {
      label: "Profile Settings",
      href: "/dashboard/customer/profile",
      icon: "Settings",
    },
  ],

  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: "LayoutDashboard" },
    { label: "Manage Users", href: "/dashboard/admin/users", icon: "Users" },
    {
      label: "Manage Menu Items",
      href: "/dashboard/admin/menu-items",
      icon: "Pizza",
    },
    {
      label: "Transactions",
      href: "/dashboard/admin/transactions",
      icon: "Receipt",
    },
    {
      label: "Profile Settings",
      href: "/dashboard/admin/profile",
      icon: "Settings",
    },
  ],
}
