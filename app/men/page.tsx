"use client";
import { subcategories } from "@/lib/data";
import { useProductStore } from "@/lib/store";
import ProductGrid from "@/components/ProductGrid";

export default function MenPage() {
  const products = useProductStore((s) => s.products);
  const menProducts = products.filter((p) => p.gender === "men" || p.gender === "unisex");
  return (
    <ProductGrid
      title="Men"
      allProducts={menProducts}
      availableSubcategories={subcategories.men}
    />
  );
}
