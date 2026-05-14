"use client";
import { useParams } from "next/navigation";
import { subcategories } from "@/lib/data";
import { useProductStore } from "@/lib/store";
import ProductGrid from "@/components/ProductGrid";
import { notFound } from "next/navigation";

const LABEL_MAP: Record<string, string> = {
  "t-shirts": "Men's T-Shirts",
  "joggers": "Men's Joggers",
  "pants": "Men's Pants",
  "shorts": "Men's Shorts",
};

export default function MenCategoryPage() {
  const params = useParams<{ category: string }>();
  const products = useProductStore((s) => s.products);

  if (!subcategories.men.includes(params.category as any)) return notFound();

  const filtered = products.filter(
    (p) => (p.gender === "men" || p.gender === "unisex") && p.subcategory === params.category
  );
  const label = LABEL_MAP[params.category] || `Men's ${params.category}`;

  return (
    <ProductGrid
      title={label}
      allProducts={filtered}
      availableSubcategories={subcategories.men}
      defaultSubcategory={params.category}
    />
  );
}
