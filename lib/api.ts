import { Style } from "util";
import { Subcategory } from "./types";

const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// ── Token helpers ─────────────────────────────────────────────────────────────
function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("ofshift-token");
}

export function saveToken(token: string) {
  localStorage.setItem("ofshift-token", token);
}

export function clearToken() {
  localStorage.removeItem("ofshift-token");
}

// ── Base fetch ────────────────────────────────────────────────────────────────
async function req<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(`${BASE}/api${path}`, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.detail || err?.message || `API error ${res.status}`);
  }
  return res.json();
}

// ── Auth ──────────────────────────────────────────────────────────────────────
export const authApi = {
  register: (data: { name: string; email: string; phone: string; password?: string }) =>
    req<{ user: ApiUser; access: string; refresh: string }>("/auth/register/", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  login: (data: { email: string; password: string }) =>
    req<{ access: string; refresh: string; user: ApiUser }>("/auth/login/", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  profile: () => req<ApiUser>("/auth/profile/"),

  updateProfile: (data: Partial<ApiUser>) =>
    req<ApiUser>("/auth/profile/", { method: "PATCH", body: JSON.stringify(data) }),
};

// ── Products ──────────────────────────────────────────────────────────────────
export const productApi = {
  list: (params?: Record<string, string>) => {
    const qs = params ? "?" + new URLSearchParams(params).toString() : "";
    return req<ApiProduct[]>(`/products/${qs}`);
  },

  detail: (slug: string) => req<ApiProduct>(`/products/${slug}/`),

  categories: () => req<ApiCategory[]>("/categories/"),
};

// ── Addresses ─────────────────────────────────────────────────────────────────
export const addressApi = {
  list: () => req<ApiAddress[]>("/addresses/"),
  create: (data: Omit<ApiAddress, "id">) =>
    req<ApiAddress>("/addresses/", { method: "POST", body: JSON.stringify(data) }),
  update: (id: number, data: Partial<ApiAddress>) =>
    req<ApiAddress>(`/addresses/${id}/`, { method: "PATCH", body: JSON.stringify(data) }),
  delete: (id: number) => req<void>(`/addresses/${id}/`, { method: "DELETE" }),
};

// ── Orders ────────────────────────────────────────────────────────────────────
export const orderApi = {
  list: () => req<ApiOrder[]>("/orders/"),
  detail: (orderId: string) => req<ApiOrder>(`/orders/${orderId}/`),
  create: (data: {
    address_id?: number;
    address?: Record<string, string>;
    payment_method: string;
    items: { product_id: number; quantity: number; size: string; name?: string; image?: string; price?: number }[];
  }) => req<ApiOrder & { razorpay_order_id?: string; razorpay_key_id?: string }>("/orders/create/", { method: "POST", body: JSON.stringify(data) }),
  verifyPayment: (data: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string; internal_order_id: string }) =>
    req<{ status: string; order: ApiOrder }>("/orders/verify-payment/", { method: "POST", body: JSON.stringify(data) }),
};

// ── Wishlist ──────────────────────────────────────────────────────────────────
export const wishlistApi = {
  list: () => req<{ id: number; product: ApiProduct; added_at: string }[]>("/wishlist/"),
  toggle: (productId: number) =>
    req<{ added: boolean }>("/wishlist/", { method: "POST", body: JSON.stringify({ product_id: productId }) }),
};

// ── Contact & Newsletter ──────────────────────────────────────────────────────
export const contactApi = {
  send: (data: { name: string; email: string; subject?: string; message: string }) =>
    req<{ id: number }>("/contact/", { method: "POST", body: JSON.stringify(data) }),
};

export const newsletterApi = {
  subscribe: (email: string) =>
    req<{ email: string }>("/newsletter/", { method: "POST", body: JSON.stringify({ email }) }),
};

// ── API Types ─────────────────────────────────────────────────────────────────
export interface ApiUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  date_joined?: string;
}

export interface ApiCategory {
  id: number;
  name: string;
  slug: string;
  gender: string;
}

export interface ApiProduct {
  id: number;
  name: string;
  slug: string;
  description?: string;
  price: number;
  original_price: number;
  discount_percent: number;
  gender: string;
  category_name?: Subcategory;
  category?: ApiCategory;
  styles: Style[];
  sizes: string[];

  image_url: string;
  images?: { id: number; image_url: string; order: number }[];
  in_stock: boolean;
  is_new: boolean;
  is_bestseller: boolean;
}

export interface ApiAddress {
  id?: number;
  name: string;
  phone: string;
  address_line: string;
  city: string;
  state: string;
  pincode: string;
  address_type: "home" | "work" | "other";
  is_default?: boolean;
}

export interface ApiOrderItem {
  id: number;
  product: number;
  product_name: string;
  product_image_url: string;
  price: number;
  quantity: number;
  size: string;
  item_total: number;
}

export interface ApiOrder {
  id: number;
  order_id: string;
  address_snapshot: Record<string, string>;
  subtotal: number;
  delivery_charge: number;
  total: number;
  payment_method: string;
  status: string;
  placed_at: string;
  expected_delivery?: string;
  items: ApiOrderItem[];
}
