"use client";
import { useState, useMemo } from "react";
import { useProductStore } from "@/lib/store";
import { Product, Gender, Subcategory, Style } from "@/lib/types";
import {
  Search, Plus, Pencil, Trash2, ToggleLeft, ToggleRight,
  Package, CheckCircle, XCircle, RotateCcw, X, Save, ChevronDown,
} from "lucide-react";

const SUBCATEGORIES: Subcategory[] = [
  "t-shirts", "tops", "dress", "rompers", "beach-wear", "joggers", "shorts", "skirts", "pants",
];
const STYLES: Style[] = ["daily", "vacation", "street", "casual"];
const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const ALL_COLORS = [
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

// ── empty form template ───────────────────────────────────────────────────────
const emptyForm = (): Omit<Product, "id"> => ({
  name: "",
  price: 0,
  originalPrice: 0,
  gender: "men",
  subcategory: "t-shirts",
  styles: [],
  sizes: [],
  colors: [],
  image: "",
  images: [],
  description: "",
  inStock: true,
  isNew: false,
  isBestseller: false,
});

// ── small reusable field wrapper ──────────────────────────────────────────────
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{label}</label>
      {children}
    </div>
  );
}

const inputCls =
  "bg-[#1a1a1a] border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-white/40 transition-colors";

// ── Product Form Modal ────────────────────────────────────────────────────────
function ProductModal({
  initial,
  onSave,
  onClose,
}: {
  initial: Partial<Product> | null;
  onSave: (data: Omit<Product, "id"> & { id?: string }) => void;
  onClose: () => void;
}) {
  const isEdit = !!initial?.id;
  const [form, setForm] = useState<Omit<Product, "id"> & { id?: string }>({
    ...(initial?.id ? { id: initial.id } : {}),
    ...emptyForm(),
    ...initial,
  });
  const [imagesInput, setImagesInput] = useState((initial?.images ?? []).join("\n"));

  function set<K extends keyof Product>(key: K, val: Product[K]) {
    setForm((f) => ({ ...f, [key]: val }));
  }

  function toggleArr<T>(key: "styles" | "sizes" | "colors", val: T) {
    const arr = form[key] as T[];
    set(key, (arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]) as any);
  }

  function handleSubmit() {
    if (!form.name.trim()) return alert("Product name is required");
    if (form.price <= 0) return alert("Price must be greater than 0");
    const images = imagesInput.split("\n").map((u) => u.trim()).filter(Boolean);
    onSave({ ...form, images, image: images[0] || form.image });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 backdrop-blur-sm overflow-y-auto py-8 px-4">
      <div className="w-full max-w-2xl bg-[#111] border border-white/10 rounded-2xl shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <h2 className="text-lg font-bold text-white">
            {isEdit ? "Edit Product" : "Add New Product"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Name */}
          <div className="sm:col-span-2">
            <Field label="Product Name">
              <input
                className={inputCls}
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                placeholder="e.g. Classic White Crew Neck"
              />
            </Field>
          </div>

          {/* Price / Original Price */}
          <Field label="Selling Price (₹)">
            <input
              type="number"
              className={inputCls}
              value={form.price || ""}
              onChange={(e) => set("price", Number(e.target.value))}
              placeholder="599"
            />
          </Field>
          <Field label="Original Price (₹)">
            <input
              type="number"
              className={inputCls}
              value={form.originalPrice || ""}
              onChange={(e) => set("originalPrice", Number(e.target.value))}
              placeholder="999"
            />
          </Field>

          {/* Gender */}
          <Field label="Gender">
            <select
              className={inputCls}
              value={form.gender}
              onChange={(e) => set("gender", e.target.value as Gender)}
            >
              <option value="men">Men</option>
              <option value="women">Women</option>
              <option value="unisex">Unisex</option>
            </select>
          </Field>

          {/* Subcategory */}
          <Field label="Subcategory">
            <select
              className={inputCls}
              value={form.subcategory}
              onChange={(e) => set("subcategory", e.target.value as Subcategory)}
            >
              {SUBCATEGORIES.map((s) => (
                <option key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1).replace("-", " ")}
                </option>
              ))}
            </select>
          </Field>

          {/* Styles */}
          <div className="sm:col-span-2">
            <Field label="Styles">
              <div className="flex flex-wrap gap-2 mt-1">
                {STYLES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleArr("styles", s)}
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${form.styles.includes(s)
                        ? "bg-white text-black border-white"
                        : "bg-transparent text-gray-400 border-white/20 hover:border-white/50"
                      }`}
                  >
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
            </Field>
          </div>

          {/* Sizes */}
          <div className="sm:col-span-2">
            <Field label="Available Sizes">
              <div className="flex flex-wrap gap-2 mt-1">
                {ALL_SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => toggleArr("sizes", sz)}
                    className={`w-12 py-1 rounded-lg text-xs font-semibold border transition-colors ${form.sizes.includes(sz)
                        ? "bg-white text-black border-white"
                        : "bg-transparent text-gray-400 border-white/20 hover:border-white/50"
                      }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </Field>
          </div>



          {/* Colors */}
          <div className="sm:col-span-2">
            <Field label="Available Colors">
              <div className="flex flex-wrap gap-3 mt-1">
                {ALL_COLORS.map((c) => {
                  const selected = (form.colors ?? []).includes(c.value);
                  return (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => toggleArr("colors", c.value)}
                      title={c.value.charAt(0).toUpperCase() + c.value.slice(1)}
                      className={`w-7 h-7 rounded-full transition-all ${
                        selected ? "ring-2 ring-offset-2 ring-white scale-110" : "hover:scale-105 opacity-60 hover:opacity-100"
                      } ${c.value === "white" ? "border border-white/30" : ""}`}
                      style={{ backgroundColor: c.hex }}
                    />
                  );
                })}
              </div>
              {(form.colors ?? []).length > 0 && (
                <p className="text-xs text-gray-500 mt-2">
                  Selected: {(form.colors ?? []).map((c) => c.charAt(0).toUpperCase() + c.slice(1)).join(", ")}
                </p>
              )}
            </Field>
          </div>

          {/* Description */}
          <div className="sm:col-span-2">
            <Field label="Description">
              <textarea
                className={`${inputCls} resize-none`}
                rows={3}
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
                placeholder="Describe the product..."
              />
            </Field>
          </div>

          {/* Image URLs */}
          <div className="sm:col-span-2">
            <Field label="Image URLs (one per line)">
              <textarea
                className={`${inputCls} resize-none`}
                rows={3}
                value={imagesInput}
                onChange={(e) => setImagesInput(e.target.value)}
                placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
              />
            </Field>
          </div>


          {/* Flags */}
          <div className="sm:col-span-2 flex flex-wrap gap-4">
            {(["inStock", "isNew", "isBestseller"] as const).map((flag) => (
              <label key={flag} className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-white"
                  checked={!!form[flag]}
                  onChange={(e) => set(flag, e.target.checked as any)}
                />
                <span className="text-sm text-gray-300">
                  {flag === "inStock" ? "In Stock" : flag === "isNew" ? "New Arrival" : "Bestseller"}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-white/10">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-white border border-white/10 hover:border-white/30 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold bg-white text-black hover:bg-gray-100 transition-colors"
          >
            <Save size={15} />
            {isEdit ? "Save Changes" : "Add Product"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Delete Confirm ────────────────────────────────────────────────────────────
function DeleteConfirm({ name, onConfirm, onCancel }: { name: string; onConfirm: () => void; onCancel: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
      <div className="bg-[#111] border border-white/10 rounded-2xl p-6 w-full max-w-sm text-center shadow-2xl">
        <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mx-auto mb-4">
          <Trash2 size={20} className="text-red-400" />
        </div>
        <h3 className="text-white font-bold text-lg mb-1">Delete Product?</h3>
        <p className="text-gray-400 text-sm mb-6">
          <span className="text-white">"{name}"</span> will be permanently removed from inventory.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2 rounded-lg border border-white/10 text-sm text-gray-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm font-semibold transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Admin Page ───────────────────────────────────────────────────────────
export default function AdminPage() {
  const { products, addProduct, updateProduct, deleteProduct, toggleStock, resetToDefault } =
    useProductStore();

  const [search, setSearch] = useState("");
  const [filterGender, setFilterGender] = useState<"all" | Gender>("all");
  const [filterStock, setFilterStock] = useState<"all" | "in" | "out">("all");
  const [filterSub, setFilterSub] = useState<"all" | Subcategory>("all");

  const [modal, setModal] = useState<"add" | "edit" | null>(null);
  const [editTarget, setEditTarget] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

  // Stats
  const totalProducts = products.length;
  const inStock = products.filter((p) => p.inStock).length;
  const outOfStock = products.filter((p) => !p.inStock).length;
  const newArrivals = products.filter((p) => p.isNew).length;

  // Filtered list
  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()) &&
        !p.subcategory.toLowerCase().includes(search.toLowerCase())) return false;
      if (filterGender !== "all" && p.gender !== filterGender) return false;
      if (filterStock === "in" && !p.inStock) return false;
      if (filterStock === "out" && p.inStock) return false;
      if (filterSub !== "all" && p.subcategory !== filterSub) return false;
      return true;
    });
  }, [products, search, filterGender, filterStock, filterSub]);

  function handleSave(data: Omit<Product, "id"> & { id?: string }) {
    if (data.id) {
      updateProduct(data.id, data);
    } else {
      const id = `prod-${Date.now()}`;
      addProduct({ ...data, id } as Product);
    }
    setModal(null);
    setEditTarget(null);
  }

  const statCards = [
    { label: "Total Products", value: totalProducts, icon: Package, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
    { label: "In Stock", value: inStock, icon: CheckCircle, color: "text-green-400", bg: "bg-green-500/10 border-green-500/20" },
    { label: "Out of Stock", value: outOfStock, icon: XCircle, color: "text-red-400", bg: "bg-red-500/10 border-red-500/20" },
    { label: "New Arrivals", value: newArrivals, icon: Package, color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-[#0a0a0a]/90 backdrop-blur border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <Package size={16} className="text-black" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none">Admin Panel</h1>
            <p className="text-xs text-gray-500 mt-0.5">Inventory Management</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => { if (confirm("Reset all products to default?")) resetToDefault(); }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-gray-400 border border-white/10 hover:border-white/30 hover:text-white transition-colors"
          >
            <RotateCcw size={12} /> Reset
          </button>
          <button
            onClick={() => { setEditTarget(null); setModal("add"); }}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-semibold bg-white text-black hover:bg-gray-100 transition-colors"
          >
            <Plus size={15} /> Add Product
          </button>
        </div>
      </header>

      <div className="px-6 py-6 max-w-[1400px] mx-auto space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((s) => (
            <div key={s.label} className={`rounded-xl border p-4 ${s.bg}`}>
              <div className="flex items-center justify-between mb-2">
                <s.icon size={18} className={s.color} />
                <span className={`text-2xl font-bold ${s.color}`}>{s.value}</span>
              </div>
              <p className="text-xs text-gray-400">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 items-center">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-white/30"
              placeholder="Search by name or category…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Gender filter */}
          <select
            className="bg-[#1a1a1a] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-white/30"
            value={filterGender}
            onChange={(e) => setFilterGender(e.target.value as any)}
          >
            <option value="all">All Genders</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="unisex">Unisex</option>
          </select>

          {/* Subcategory filter */}
          <select
            className="bg-[#1a1a1a] border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-white/30"
            value={filterSub}
            onChange={(e) => setFilterSub(e.target.value as any)}
          >
            <option value="all">All Categories</option>
            {SUBCATEGORIES.map((s) => (
              <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1).replace("-", " ")}</option>
            ))}
          </select>

          {/* Stock filter */}
          <div className="flex rounded-lg border border-white/10 overflow-hidden text-sm">
            {(["all", "in", "out"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setFilterStock(v)}
                className={`px-3 py-2 transition-colors ${filterStock === v ? "bg-white text-black font-semibold" : "text-gray-400 hover:text-white"
                  }`}
              >
                {v === "all" ? "All" : v === "in" ? "In Stock" : "Out of Stock"}
              </button>
            ))}
          </div>

          <span className="text-xs text-gray-500 ml-auto">{filtered.length} products</span>
        </div>

        {/* Table */}
        <div className="rounded-2xl border border-white/10 overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-[60px_1fr_120px_120px_100px_140px_130px] bg-[#111] px-4 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider border-b border-white/10">
            <span>Image</span>
            <span>Product</span>
            <span>Category</span>
            <span>Price</span>
            <span>Stock</span>
            <span>Sizes</span>
            <span className="text-right">Actions</span>
          </div>

          {/* Rows */}
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-gray-600">
              <Package size={40} className="mb-3 opacity-30" />
              <p className="text-sm">No products found</p>
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              {filtered.map((product) => (
                <div
                  key={product.id}
                  className="grid grid-cols-[60px_1fr_120px_120px_100px_140px_130px] items-center px-4 py-3 hover:bg-white/[0.02] transition-colors"
                >
                  {/* Image */}
                  <div className="w-10 h-12 rounded-lg overflow-hidden bg-[#222] shrink-0">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-600">
                        <Package size={16} />
                      </div>
                    )}
                  </div>

                  {/* Name + badges */}
                  <div className="min-w-0 pr-4">
                    <p className="text-sm font-medium text-white truncate">{product.name}</p>
                    <div className="flex gap-1 mt-1 flex-wrap">
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-gray-400 capitalize">{product.gender}</span>
                      {product.isNew && <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400">New</span>}
                      {product.isBestseller && <span className="text-[10px] px-1.5 py-0.5 rounded bg-yellow-500/20 text-yellow-400">Bestseller</span>}
                    </div>
                  </div>

                  {/* Category */}
                  <span className="text-xs text-gray-400 capitalize">{product.subcategory.replace("-", " ")}</span>

                  {/* Price */}
                  <div>
                    <p className="text-sm font-semibold text-white">₹{product.price.toLocaleString()}</p>
                    {product.originalPrice > product.price && (
                      <p className="text-xs text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</p>
                    )}
                  </div>

                  {/* Stock toggle */}
                  <button
                    onClick={() => toggleStock(product.id)}
                    className="flex items-center gap-1.5 group"
                    title="Click to toggle stock"
                  >
                    {product.inStock ? (
                      <>
                        <ToggleRight size={20} className="text-green-400" />
                        <span className="text-xs text-green-400">In Stock</span>
                      </>
                    ) : (
                      <>
                        <ToggleLeft size={20} className="text-red-400" />
                        <span className="text-xs text-red-400">Out</span>
                      </>
                    )}
                  </button>

                  {/* Sizes */}
                  <div className="flex flex-wrap gap-1">
                    {product.sizes.slice(0, 4).map((sz) => (
                      <span key={sz} className="text-[10px] px-1.5 py-0.5 bg-white/5 border border-white/10 rounded text-gray-400">
                        {sz}
                      </span>
                    ))}
                    {product.sizes.length > 4 && (
                      <span className="text-[10px] text-gray-500">+{product.sizes.length - 4}</span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 justify-end">
                    <button
                      onClick={() => { setEditTarget(product); setModal("edit"); }}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                      title="Edit"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(product)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {(modal === "add" || modal === "edit") && (
        <ProductModal
          initial={modal === "edit" ? editTarget : null}
          onSave={handleSave}
          onClose={() => { setModal(null); setEditTarget(null); }}
        />
      )}
      {deleteTarget && (
        <DeleteConfirm
          name={deleteTarget.name}
          onConfirm={() => { deleteProduct(deleteTarget.id); setDeleteTarget(null); }}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
