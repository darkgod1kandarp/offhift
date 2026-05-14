export type Gender = "men" | "women" | "unisex";
export type Style = "daily" | "vacation" | "street" | "casual";
export type Subcategory =
  | "t-shirts"
  | "tops"
  | "dress"
  | "rompers"
  | "beach-wear"
  | "joggers"
  | "shorts"
  | "skirts"
  | "pants";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  gender: Gender;
  subcategory: Subcategory | string;
  styles: Style[] | string[]; // API returns string[], but we want to type it as Style[]
  sizes: string[];
  colors?: string[];
  image: string;
  images: string[];
  description: string;
  inStock: boolean;
  isNew?: boolean;
  isBestseller?: boolean;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface Address {
  name: string;
  phone: string;
  pincode: string;
  addressLine: string;
  city: string;
  state: string;
  type: "home" | "work" | "other";
}

export interface Order {
  id: string;
  items: CartItem[];
  address: Address;
  paymentMethod: string;
  total: number;
  status: "processing" | "shipped" | "delivered" | "cancelled";
  placedAt: string;
  deliveryDate: string;
}
