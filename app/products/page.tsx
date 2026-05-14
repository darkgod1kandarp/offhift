"use client";
import { useProductStore } from "@/lib/store";
import ProductGrid from "@/components/ProductGrid";

export default function ProductsPage() {
  const products = useProductStore((s) => s.products);
  const allSubs = Array.from(new Set(products.map((p) => p.subcategory)));
  return (
    <ProductGrid
      title="All Products"
      allProducts={products}
      availableSubcategories={allSubs}
    />
  );
}
