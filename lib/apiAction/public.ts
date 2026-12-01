import type { MenuItem } from "@/types/dashboard";
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getPublicMenuItems(category?: string) {
  if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured.");
  }

  const query = category
    ? `?category=${encodeURIComponent(category)}`
    : "";
  const response = await fetch(`${API_URL}/api/public/menu${query}`, {
    next: { revalidate: 60 },
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.message || "Unable to load menu items.");
  }

  return (payload as { items: MenuItem[] }).items;
}
