"use client";
import { subcategories } from "@/lib/data";
import { useProductStore } from "@/lib/store";
import ProductGrid from "@/components/ProductGrid";

export default function WomenPage() {
  const products = useProductStore((s) => s.products);
  const womenProducts = products.filter((p) => p.gender === "women" || p.gender === "unisex");
  return (
    <ProductGrid
      title="Women"
      allProducts={womenProducts}
      availableSubcategories={subcategories.women}
    />
  );
}
