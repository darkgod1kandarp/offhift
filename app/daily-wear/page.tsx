"use client";
import { useProductStore } from "@/lib/store";
import ProductGrid from "@/components/ProductGrid";
import { subcategories } from "@/lib/data";

export default function DailyWearPage() {
  const products = useProductStore((s) => s.products);
  const filtered = products.filter((p) => p.styles.includes("daily"));
  const allSubs = Array.from(new Set(filtered.map((p) => p.subcategory)));
  return <ProductGrid title="Daily Wear" allProducts={filtered} availableSubcategories={allSubs} />;
}
