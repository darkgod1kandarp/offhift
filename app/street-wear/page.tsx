"use client";
import { useProductStore } from "@/lib/store";
import ProductGrid from "@/components/ProductGrid";

export default function StreetWearPage() {
  const products = useProductStore((s) => s.products);
  const filtered = products.filter((p) => p.styles.includes("street"));
  const allSubs = Array.from(new Set(filtered.map((p) => p.subcategory)));
  return <ProductGrid title="Street Wear" allProducts={filtered} availableSubcategories={allSubs} />;
}
