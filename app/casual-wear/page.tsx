"use client";
import { useProductStore } from "@/lib/store";
import ProductGrid from "@/components/ProductGrid";

export default function CasualWearPage() {
  const products = useProductStore((s) => s.products);
  const filtered = products.filter((p) => p.styles.includes("casual"));
  const allSubs = Array.from(new Set(filtered.map((p) => p.subcategory)));
  return <ProductGrid title="Casual Wear" allProducts={filtered} availableSubcategories={allSubs} />;
}
