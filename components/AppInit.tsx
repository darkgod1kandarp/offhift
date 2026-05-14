"use client";
import { useEffect } from "react";
import { useProductStore } from "@/lib/store";

export default function AppInit() {
  const fetchProducts = useProductStore((s) => s.fetchProducts);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return null;
}
