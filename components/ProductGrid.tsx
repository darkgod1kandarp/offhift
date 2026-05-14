"use client";
import { useState } from "react";
import { SlidersHorizontal, Grid2X2, LayoutList } from "lucide-react";
import ProductCard from "./ProductCard";
import FilterSidebar from "./FilterSidebar";
import { Product } from "@/lib/types";

interface Props {
  title: string;
  allProducts: Product[];
  availableSubcategories: string[];
  defaultSubcategory?: string;
}

interface Filters {
  subcategories: string[];
  styles: string[];
  colors: string[];
  priceMin: number;
  priceMax: number;
}

const SORT_OPTIONS = [
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest First" },
  { value: "popularity", label: "Popularity" },
];

export default function ProductGrid({
  title,
  allProducts,
  availableSubcategories,
  defaultSubcategory,
}: Props) {
  const [filterOpen, setFilterOpen] = useState(false);
  const [sort, setSort] = useState("");
  const [cols, setCols] = useState<2 | 3>(3);
  const [filters, setFilters] = useState<Filters>({
    subcategories: defaultSubcategory ? [defaultSubcategory] : [],
    styles: [],
    colors: [],
    priceMin: 0,
    priceMax: 6000,
  });

  // Apply filters
  let filtered = allProducts.filter((p) => {
    if (filters.subcategories.length > 0 && !filters.subcategories.includes(p.subcategory))
      return false;
    if (filters.styles.length > 0 && !p.styles.some((s) => filters.styles.includes(s)))
      return false;
    if (filters.colors.length > 0 && (!p.colors || !p.colors.some((c) => filters.colors.includes(c))))
      return false;
    if (p.price < filters.priceMin || p.price > filters.priceMax) return false;
    return true;
  });

  // Sort
  if (sort === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sort === "newest") filtered = [...filtered].filter((p) => p.isNew).concat(filtered.filter((p) => !p.isNew));
  else if (sort === "popularity") filtered = [...filtered].sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));

  return (
    <div className="bg-white min-h-screen">

      {/* ── SUBCATEGORY TAB STRIP ── Figma: horizontal scrollable black bar with category tabs */}
      {availableSubcategories.length > 1 && (
        <div className="bg-black border-b border-white/10">
          <div className="max-w-[1440px] mx-auto">
            <div className="flex items-center gap-0 overflow-x-auto scrollbar-hide px-6 md:px-10 lg:px-[80px]">
              {/* "All" tab */}
              <button
                onClick={() => setFilters({ ...filters, subcategories: [] })}
                className="group relative shrink-0 px-5 py-4 text-[14px] font-medium whitespace-nowrap"
              >
                <span className={`relative z-10 transition-colors ${filters.subcategories.length === 0 ? "text-white" : "text-white/50 group-hover:text-white/80"}`}>
                  All
                </span>
                <span
                  className={`pointer-events-none absolute z-0 transition-opacity duration-300 left-1/2 -translate-x-1/2 flex justify-center ${
                    filters.subcategories.length === 0 ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                  style={{ top: "0" }}
                >
                  <span
                    className="absolute top-0 w-[40px] h-[4px] bg-white z-10"
                    style={{ borderRadius: "0 0 12px 12px", boxShadow: "0 2px 12px rgba(255,255,255,1)" }}
                  />
                  <span
                    className="absolute top-[2px] w-[140px] h-[65px]"
                    style={{
                      background: "radial-gradient(50% 100% at 50% 0%, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.2) 50%, transparent 100%)",
                      filter: "blur(6px)"
                    }}
                  />
                </span>
              </button>
              {availableSubcategories.map((sub) => {
                const isActive = filters.subcategories.includes(sub);
                return (
                  <button
                    key={sub}
                    onClick={() =>
                      setFilters({
                        ...filters,
                        subcategories: isActive ? [] : [sub],
                      })
                    }
                    className="group relative shrink-0 px-5 py-4 text-[14px] font-medium whitespace-nowrap capitalize"
                  >
                    <span className={`relative z-10 transition-colors ${isActive ? "text-white" : "text-white/50 group-hover:text-white/80"}`}>
                      {sub.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                    </span>
                    <span
                      className={`pointer-events-none absolute z-0 transition-opacity duration-300 left-1/2 -translate-x-1/2 flex justify-center ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      }`}
                      style={{ top: "0" }}
                    >
                      <span
                        className="absolute top-0 w-[40px] h-[4px] bg-white z-10"
                        style={{ borderRadius: "0 0 12px 12px", boxShadow: "0 2px 12px rgba(255,255,255,1)" }}
                      />
                      <span
                        className="absolute top-[2px] w-[140px] h-[65px]"
                        style={{
                          background: "radial-gradient(50% 100% at 50% 0%, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.2) 50%, transparent 100%)",
                          filter: "blur(6px)"
                        }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-[80px] pb-20">
        {/* Header */}
        <div className="flex items-center justify-between pt-6 pb-6">
          <h1
            className="text-black"
            style={{
              fontFamily: "Javanese Text, serif",
              fontSize: "clamp(28px, 4vw, 43px)",
              fontWeight: 400,
            }}
          >
            {title}
          </h1>

          <div className="flex items-center gap-3">
            {/* Grid toggle */}
            <div className="hidden md:flex items-center gap-1 border-2 border-[#222222] rounded-sm p-1">
              <button
                onClick={() => setCols(2)}
                className={`p-1.5 rounded-sm transition-colors ${cols === 2 ? "bg-black text-white" : "text-gray-400 hover:text-black"}`}
              >
                <Grid2X2 size={16} />
              </button>
              <button
                onClick={() => setCols(3)}
                className={`p-1.5 rounded-sm transition-colors ${cols === 3 ? "bg-black text-white" : "text-gray-400 hover:text-black"}`}
              >
                <LayoutList size={16} />
              </button>
            </div>

            {/* Sort */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border-2 border-[#222222] rounded-sm text-sm text-black px-3 py-2 outline-none cursor-pointer bg-white hidden md:block"
            >
              <option value="">Sort</option>
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>

            {/* Filter button — matches Figma: black rounded-[5px] with filter icon */}
            <button
              onClick={() => setFilterOpen(true)}
              className="flex items-center gap-2 bg-black text-white text-[15px] px-4 py-2.5 rounded-[5px] hover:bg-gray-900 transition-colors"
            >
              <SlidersHorizontal size={16} />
              Filter
            </button>
          </div>
        </div>

        {/* Active filters chips */}
        {(filters.subcategories.length > 0 || filters.styles.length > 0) && (
          <div className="flex flex-wrap gap-2 mb-6">
            {filters.subcategories.map((s) => (
              <span
                key={s}
                className="flex items-center gap-1.5 bg-black text-white text-xs rounded-full px-3 py-1"
              >
                {s.replace("-", " ")}
                <button
                  onClick={() =>
                    setFilters({
                      ...filters,
                      subcategories: filters.subcategories.filter((x) => x !== s),
                    })
                  }
                  className="hover:opacity-70"
                >
                  ×
                </button>
              </span>
            ))}
            {filters.styles.map((s) => (
              <span
                key={s}
                className="flex items-center gap-1.5 bg-black text-white text-xs rounded-full px-3 py-1"
              >
                {s} wear
                <button
                  onClick={() =>
                    setFilters({
                      ...filters,
                      styles: filters.styles.filter((x) => x !== s),
                    })
                  }
                  className="hover:opacity-70"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Product count */}
        <p className="text-gray-400 text-sm mb-6">
          {filtered.length} product{filtered.length !== 1 ? "s" : ""}
        </p>

        {/* Grid — matches Figma 2-column layout */}
        {filtered.length > 0 ? (
          <div
            className={`grid gap-x-3 sm:gap-x-4 gap-y-6 sm:gap-y-10 ${
              cols === 2
                ? "grid-cols-1 xs:grid-cols-2 sm:grid-cols-2"
                : "grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3"
            }`}
          >
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} variant="light" />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-gray-400">
            <p className="text-lg">No products found</p>
            <p className="text-sm mt-2">Try adjusting or clearing your filters</p>
            <button
              onClick={() =>
                setFilters({ subcategories: [], styles: [], colors: [], priceMin: 0, priceMax: 6000 })
              }
              className="mt-6 bg-black text-white px-6 py-2.5 rounded-sm text-sm"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Filter Sidebar */}
      <FilterSidebar
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        onChange={setFilters}
        availableSubcategories={availableSubcategories}
      />
    </div>
  );
}
