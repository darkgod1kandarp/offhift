"use client";
import { useProductStore } from "@/lib/store";
import ProductGrid from "@/components/ProductGrid";

export default function TopProductsPage() {
  const products = useProductStore((s) => s.products);
  // Top products = bestsellers + highest rated
  const topProducts = [...products]
    .sort((a, b) => {
      const aScore = (a.isBestseller ? 2 : 0) + (a.isNew ? 1 : 0);
      const bScore = (b.isBestseller ? 2 : 0) + (b.isNew ? 1 : 0);
      return bScore - aScore;
    });
  const allSubs = Array.from(new Set(topProducts.map((p) => p.subcategory)));
  return <ProductGrid title="Top Products" allProducts={topProducts} availableSubcategories={allSubs} />;
}
