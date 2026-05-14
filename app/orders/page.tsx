"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Package } from "lucide-react";
import { useOrderStore } from "@/lib/store";

const STATUS_OPTIONS = ["On the way", "Delivered", "Cancelled", "Returned"] as const;
const TIME_OPTIONS   = ["Last 30 Days", "2024", "2023", "Older"] as const;

export default function OrdersPage() {
  const { orders } = useOrderStore();
  const [search,       setSearch]       = useState("");
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [timeFilter,   setTimeFilter]   = useState<string[]>([]);

  const toggleFilter = (arr: string[], val: string, setter: (v: string[]) => void) => {
    setter(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
  };

  /* Flatten orders → individual item rows, then filter by search */
  const rows = orders.flatMap((order) =>
    order.items.map((item) => ({ order, item }))
  ).filter(({ item }) => {
    if (!search) return true;
    return item.product.name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row">

        {/* ── Left filter sidebar ── */}
        <aside className="w-full lg:w-52 shrink-0 border-b lg:border-b-0 lg:border-r border-gray-100 py-4 lg:py-8 px-4 lg:px-5 lg:min-h-screen">
          <h2 className="font-bold text-black text-base mb-5">Filters</h2>

          <div className="mb-5">
            <h3 className="font-semibold text-black text-sm mb-3">Order Status</h3>
            {STATUS_OPTIONS.map((opt) => (
              <label key={opt} className="flex items-center gap-2 text-sm text-gray-700 mb-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={statusFilter.includes(opt)}
                  onChange={() => toggleFilter(statusFilter, opt, setStatusFilter)}
                  className="w-4 h-4 rounded border-gray-300 accent-black"
                />
                {opt}
              </label>
            ))}
          </div>

          <div className="border-t border-gray-100 pt-4">
            <h3 className="font-semibold text-black text-sm mb-3">Order Time</h3>
            {TIME_OPTIONS.map((opt) => (
              <label key={opt} className="flex items-center gap-2 text-sm text-gray-700 mb-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={timeFilter.includes(opt)}
                  onChange={() => toggleFilter(timeFilter, opt, setTimeFilter)}
                  className="w-4 h-4 rounded border-gray-300 accent-black"
                />
                {opt}
              </label>
            ))}
          </div>
        </aside>

        {/* ── Main content ── */}
        <div className="flex-1 py-4 sm:py-6 px-4 sm:px-6">

          {/* Search bar */}
          <div className="border-2 border-[#222222] rounded-lg bg-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] mb-4 sm:mb-5">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your orders here"
              className="w-full px-4 py-3 text-sm outline-none bg-transparent text-gray-600 placeholder-gray-400"
            />
          </div>

          {/* Empty state */}
          {orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-32 gap-4 text-center">
              <Package size={64} className="text-gray-200" />
              <p className="text-xl font-medium text-black">No orders yet</p>
              <p className="text-gray-400 text-sm">Once you place an order, it will show up here.</p>
              <Link
                href="/products"
                className="bg-black text-white px-8 py-3 rounded-sm font-medium text-sm hover:bg-gray-900 transition-colors"
              >
                Start Shopping
              </Link>
            </div>
          ) : rows.length === 0 ? (
            <p className="text-center text-gray-400 py-20">No matching orders found.</p>
          ) : (
            <>
              <div className="space-y-2">
                {rows.map(({ order, item }) => (
                  <div
                    key={`${order.id}-${item.product.id}-${item.size}`}
                    className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 border border-gray-100 rounded-sm px-4 py-3 hover:bg-gray-50 transition-colors"
                  >
                    {/* Product thumbnail */}
                    <div className="relative w-14 sm:w-16 h-18 sm:h-20 bg-gray-100 rounded-sm overflow-hidden shrink-0">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>

                    {/* Name + variant */}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-black leading-snug">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Size: {item.size}
                      </p>
                    </div>

                    {/* Price */}
                    <div className="text-sm font-semibold text-black shrink-0">
                      ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                    </div>

                    {/* Delivery + status */}
                    <div className="text-left sm:text-right shrink-0 mt-1 sm:mt-0">
                      <div className="flex items-start gap-2 justify-end">
                        <div className="w-3 h-3 border-2 border-gray-400 rounded-full mt-0.5 shrink-0" />
                        <div>
                          <p className="text-xs text-gray-600 font-medium">
                            Delivery expected by {order.deliveryDate}
                          </p>
                          <p className="text-xs text-gray-400">Your Order has been placed.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center mt-8">
                <button className="bg-black text-white px-12 py-3 rounded-sm text-sm font-medium">
                  No More Results To Display
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
