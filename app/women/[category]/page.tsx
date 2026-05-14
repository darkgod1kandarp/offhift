"use client";
import { useParams } from "next/navigation";
import { subcategories } from "@/lib/data";
import { useProductStore } from "@/lib/store";
import ProductGrid from "@/components/ProductGrid";
import { notFound } from "next/navigation";

const LABEL_MAP: Record<string, string> = {
  "t-shirts": "Women's T-Shirts",
  "tops": "Women's Tops",
  "dress": "Women's Dresses",
  "rompers": "Women's Rompers",
  "beach-wear": "Women's Beach Wear",
  "joggers": "Women's Joggers",
  "shorts": "Women's Shorts",
  "skirts": "Women's Skirts",
};

export default function WomenCategoryPage() {
  const params = useParams<{ category: string }>();
  const products = useProductStore((s) => s.products);

  if (!subcategories.women.includes(params.category as any)) return notFound();

  const filtered = products.filter(
    (p) => (p.gender === "women" || p.gender === "unisex") && p.subcategory === params.category
  );
  const label = LABEL_MAP[params.category] || `Women's ${params.category}`;

  return (
    <ProductGrid
      title={label}
      allProducts={filtered}
      availableSubcategories={subcategories.women}
      defaultSubcategory={params.category}
    />
  );
}
