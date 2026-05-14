"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Product, Order, Address } from "./types";
import { authApi, saveToken, clearToken, productApi, ApiProduct } from "./api";

interface CartStore {
  items: CartItem[];
  addItem: (product: Product, size: string, quantity?: number) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, qty: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, size, quantity = 1) => {
        const existing = get().items.find(
          (i) => i.product.id === product.id && i.size === size
        );
        if (existing) {
          set((state) => ({
            items: state.items.map((i) =>
              i.product.id === product.id && i.size === size
                ? { ...i, quantity: i.quantity + quantity }
                : i
            ),
          }));
        } else {
          set((state) => ({ items: [...state.items, { product, size, quantity }] }));
        }
      },
      removeItem: (productId, size) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.product.id === productId && i.size === size)
          ),
        }));
      },
      updateQuantity: (productId, size, qty) => {
        if (qty <= 0) {
          get().removeItem(productId, size);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId && i.size === size
              ? { ...i, quantity: qty }
              : i
          ),
        }));
      },
      clearCart: () => set({ items: [] }),
      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      totalPrice: () => get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    }),
    { name: "ofshift-cart" }
  )
);

interface WishlistStore {
  ids: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) =>
        set((state) => ({
          ids: state.ids.includes(id) ? state.ids.filter((x) => x !== id) : [...state.ids, id],
        })),
      has: (id) => get().ids.includes(id),
    }),
    { name: "ofshift-wishlist" }
  )
);

interface OrderStore {
  orders: Order[];
  addOrder: (order: Order) => void;
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
    }),
    { name: "ofshift-orders" }
  )
);

interface AuthStore {
  user: { name: string; email: string; phone: string } | null;
  login: (name: string, email: string, phone: string) => void;
  logout: () => void;
  apiLogin: (email: string, password: string) => Promise<void>;
  apiRegister: (name: string, email: string, phone: string, password?: string) => Promise<void>;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      login: (name, email, phone) => set({ user: { name, email, phone } }),
      logout: () => {
        clearToken();
        set({ user: null });
      },
      apiLogin: async (email, password) => {
        const res = await authApi.login({ email, password });
        saveToken(res.access);
        set({ user: { name: res.user.name, email: res.user.email, phone: res.user.phone } });
      },
      apiRegister: async (name, email, phone, password) => {
        const res = await authApi.register({ name, email, phone, password });
        saveToken(res.access);
        set({ user: { name: res.user.name, email: res.user.email, phone: res.user.phone } });
      },
    }),
    { name: "ofshift-auth" }
  )
);

// ── Admin Product Store ───────────────────────────────────────────────────────
import { products as defaultProducts } from "./data";

// Map API product shape → frontend Product shape
function mapApiProduct(p: ApiProduct): Product {
  return {
    id: p.slug || String(p.id),
    name: p.name,
    description: p.description || "",
    price: Number(p.price),
    originalPrice: Number(p.original_price),
    gender: p.gender as "men" | "women" | "unisex",
    subcategory: p.category_name || "",
    styles: p.styles || [],
    sizes: p.sizes || [],
    colors: p.colors || [],
    image: p.image_url || "",
    inStock: p.in_stock,
    isNew: p.is_new,
    isBestseller: p.is_bestseller,
    images: p.images ? p.images.sort((a, b) => a.order - b.order).map((img) => img.image_url) : [],
  };
}

interface ProductStore {
  products: Product[];
  loading: boolean;
  fetchProducts: () => Promise<void>;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  toggleStock: (id: string) => void;
  resetToDefault: () => void;
}

export const useProductStore = create<ProductStore>()(
  persist(
    (set) => ({
      products: defaultProducts,
      loading: false,
      fetchProducts: async () => {
        set({ loading: true });
        try {
          const apiProducts = await productApi.list();
          set({ products: apiProducts.map(mapApiProduct), loading: false });
        } catch {
          // Fall back to local data if API unavailable
          set({ loading: false });
        }
      },
      addProduct: (product) =>
        set((state) => ({ products: [product, ...state.products] })),
      updateProduct: (id, updates) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...updates } : p
          ),
        })),
      deleteProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),
      toggleStock: (id) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, inStock: !p.inStock } : p
          ),
        })),
      resetToDefault: () => set({ products: defaultProducts }),
    }),
    { name: "ofshift-products" }
  )
);
