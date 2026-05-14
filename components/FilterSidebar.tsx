"use client";
import { useState } from "react";
import { X } from "lucide-react";

interface Filters {
  subcategories: string[];
  styles: string[];
  colors: string[];
  priceMin: number;
  priceMax: number;
}

interface Props {
  open: boolean;
  onClose: () => void;
  filters: Filters;
  onChange: (f: Filters) => void;
  availableSubcategories: string[];
}

const COLORS = [
  { value: "black", hex: "#000000" },
  { value: "white", hex: "#FFFFFF" },
  { value: "navy", hex: "#1B2A4A" },
  { value: "grey", hex: "#9E9E9E" },
  { value: "red", hex: "#E53935" },
  { value: "blue", hex: "#1E88E5" },
  { value: "green", hex: "#43A047" },
  { value: "beige", hex: "#D4C5A9" },
  { value: "brown", hex: "#6D4C41" },
  { value: "pink", hex: "#E91E8C" },
];

const STYLES = ["daily", "vacation", "street", "casual"];
const STYLE_LABELS: Record<string, string> = {
  daily: "Daily Wear",
  vacation: "Vacation Wear",
  street: "Street Wear",
  casual: "Casual Wear",
};

export default function FilterSidebar({
  open,
  onClose,
  filters,
  onChange,
  availableSubcategories,
}: Props) {
  const [localFilters, setLocalFilters] = useState<Filters>(filters);

  const toggleSub = (sub: string) => {
    const next = localFilters.subcategories.includes(sub)
      ? localFilters.subcategories.filter((s) => s !== sub)
      : [...localFilters.subcategories, sub];
    setLocalFilters({ ...localFilters, subcategories: next });
  };

  const toggleColor = (color: string) => {
    const next = localFilters.colors.includes(color)
      ? localFilters.colors.filter((c) => c !== color)
      : [...localFilters.colors, color];
    setLocalFilters({ ...localFilters, colors: next });
  };

  const toggleStyle = (style: string) => {
    const next = localFilters.styles.includes(style)
      ? localFilters.styles.filter((s) => s !== style)
      : [...localFilters.styles, style];
    setLocalFilters({ ...localFilters, styles: next });
  };

  const apply = () => {
    onChange(localFilters);
    onClose();
  };

  const reset = () => {
    const cleared = { subcategories: [], styles: [], colors: [], priceMin: 0, priceMax: 6000 };
    setLocalFilters(cleared);
    onChange(cleared);
    onClose();
  };

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 bottom-0 z-50 w-[320px] bg-white flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-[17px] text-black">Filters</h2>
          <button onClick={onClose}>
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          {/* Category */}
          <div>
            <h3 className="font-semibold text-sm text-black mb-3 uppercase tracking-widest">
              Category
            </h3>
            <div className="space-y-2">
              {availableSubcategories.map((sub) => (
                <label key={sub} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={localFilters.subcategories.includes(sub)}
                    onChange={() => toggleSub(sub)}
                    className="w-4 h-4 rounded border-gray-300 accent-black"
                  />
                  <span className="text-sm text-gray-700 capitalize">
                    {sub.replace("-", " ")}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Style */}
          <div>
            <h3 className="font-semibold text-sm text-black mb-3 uppercase tracking-widest">
              Style
            </h3>
            <div className="space-y-2">
              {STYLES.map((style) => (
                <label key={style} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={localFilters.styles.includes(style)}
                    onChange={() => toggleStyle(style)}
                    className="w-4 h-4 rounded border-gray-300 accent-black"
                  />
                  <span className="text-sm text-gray-700">{STYLE_LABELS[style]}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Color */}
          <div>
            <h3 className="font-semibold text-sm text-black mb-3 uppercase tracking-widest">
              Color
            </h3>
            <div className="flex flex-wrap gap-3">
              {COLORS.map((c) => {
                const selected = localFilters.colors.includes(c.value);
                return (
                  <button
                    key={c.value}
                    onClick={() => toggleColor(c.value)}
                    title={c.value.charAt(0).toUpperCase() + c.value.slice(1)}
                    className={`w-7 h-7 rounded-full transition-all ${
                      selected ? "ring-2 ring-offset-2 ring-black scale-110" : "hover:scale-105"
                    } ${c.value === "white" ? "border border-gray-300" : ""}`}
                    style={{ backgroundColor: c.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="font-semibold text-sm text-black mb-3 uppercase tracking-widest">
              Price Range
            </h3>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-sm text-gray-600">
                ₹{localFilters.priceMin.toLocaleString("en-IN")}
              </span>
              <span className="text-gray-400">–</span>
              <span className="text-sm text-gray-600">
                ₹{localFilters.priceMax.toLocaleString("en-IN")}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={6000}
              step={100}
              value={localFilters.priceMax}
              onChange={(e) =>
                setLocalFilters({ ...localFilters, priceMax: Number(e.target.value) })
              }
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>₹0</span>
              <span>₹6,000+</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="px-6 py-4 border-t border-gray-100 flex gap-3">
          <button
            onClick={reset}
            className="flex-1 border border-black text-black text-sm font-semibold py-3 rounded-sm hover:bg-gray-50 transition-colors"
          >
            Clear All
          </button>
          <button
            onClick={apply}
            className="flex-1 bg-black text-white text-sm font-semibold py-3 rounded-sm hover:bg-gray-900 transition-colors"
          >
            Apply
          </button>
        </div>
      </div>
    </>
  );
}
