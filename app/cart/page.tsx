"use client";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, ArrowRight, Info } from "lucide-react";
import { useCartStore } from "@/lib/store";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice } = useCartStore();
  const subtotal = totalPrice();
  const delivery = subtotal >= 999 ? 0 : 99;
  const discount = items.reduce(
    (acc, i) => acc + (i.product.originalPrice - i.product.price) * i.quantity,
    0
  );
  const total = subtotal + delivery;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-6 px-4">
        <ShoppingBag size={64} className="text-gray-200" />
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-black mb-2">Your cart is empty</h1>
          <p className="text-gray-400">Looks like you haven't added anything yet.</p>
        </div>
        <Link
          href="/products"
          className="bg-black text-white px-8 py-3.5 text-sm font-semibold rounded-sm hover:bg-gray-900 transition-colors flex items-center gap-2"
        >
          Start Shopping <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-4 sm:py-6">

        {/* ── From Saved Addresses bar ── */}
        <div className="flex items-center justify-between border-2 border-[#222222] rounded-lg bg-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] px-3 sm:px-5 py-2 sm:py-3 mb-4 sm:mb-6">
          <span className="font-medium text-black" style={{ fontFamily: "Georgia, serif" }}>
            From Saved Addresses
          </span>
          <button className="bg-black text-white text-sm px-4 py-2 rounded-sm font-medium hover:bg-gray-900 transition-colors">
            Enter Delivery Pincode
          </button>
        </div>

        {/* ── Main grid: items + sidebar ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-8">

          {/* ── Left: cart items ── */}
          <div className="lg:col-span-2 space-y-0">
            {items.map((item) => (
              <div key={`${item.product.id}-${item.size}`} className="mb-4">

                {/* Product card — own bordered container */}
                <div className="border-2 border-[#222222] rounded-lg bg-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] p-4">
                  <div className="flex gap-4">
                    {/* Image */}
                    <Link href={`/products/${item.product.id}`} className="shrink-0">
                      <div className="relative w-24 sm:w-32 h-32 sm:h-40 bg-gray-100 rounded-xl overflow-hidden">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                    </Link>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/products/${item.product.id}`}
                        className="font-semibold text-black hover:underline text-base block"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-sm text-gray-500 mt-1">{item.product.subcategory}</p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Size: {item.size}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Delivery in 5–7 working days
                      </p>
                      <p className="font-bold text-black mt-2 text-base">
                        ₹{item.product.price.toLocaleString("en-IN")}
                      </p>

                      {/* Buy Now + Save For Later */}
                      <div className="flex gap-3 mt-4">
                        <Link
                          href="/checkout"
                          className="bg-black text-white text-xs sm:text-sm px-3 sm:px-6 py-1.5 sm:py-2 rounded-sm font-medium hover:bg-gray-900 transition-colors"
                        >
                          Buy Now
                        </Link>
                        <button
                          onClick={() => removeItem(item.product.id, item.size)}
                          className="border border-black text-black text-xs sm:text-sm px-3 sm:px-6 py-1.5 sm:py-2 rounded-sm font-medium hover:bg-gray-50 transition-colors"
                        >
                          Save For Later
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Qty + Place Order — separate bordered container below */}
                <div className="flex items-center justify-between border-2 border-[#222222] rounded-lg bg-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] px-4 py-3 mt-2">
                  {/* Quantity controls */}
                  <div className="flex items-center">
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.size, item.quantity - 1)
                      }
                      className="w-9 h-9 border border-gray-300 rounded-sm flex items-center justify-center hover:bg-gray-50 text-black transition-colors text-lg font-light"
                    >
                      −
                    </button>
                    <span className="w-10 h-9 border-t border-b border-gray-300 flex items-center justify-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.size, item.quantity + 1)
                      }
                      className="w-9 h-9 border border-gray-300 rounded-sm flex items-center justify-center hover:bg-gray-50 text-black transition-colors text-lg font-light"
                    >
                      +
                    </button>
                  </div>

                  {/* Place Order */}
                  <Link
                    href="/checkout"
                    className="bg-black text-white text-xs sm:text-sm px-4 sm:px-10 py-2 sm:py-2.5 rounded-sm font-medium hover:bg-gray-900 transition-colors"
                  >
                    Place Order
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* ── Price Details Sidebar ── */}
          <div className="lg:col-span-1">
            <div className="border-2 border-[#222222] rounded-lg bg-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] p-4 sm:p-5 lg:sticky lg:top-28">
              <h2 className="font-medium text-gray-500 text-sm mb-5 uppercase tracking-wider">
                Price Details
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-1.5 text-black font-medium">
                    Price ({items.reduce((a, i) => a + i.quantity, 0)} Item
                    {items.length !== 1 ? "s" : ""})
                    <Info size={14} className="text-gray-400" />
                  </span>
                  <span className="text-black">₹{(subtotal + discount).toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-black">Discount</span>
                  <span className={discount > 0 ? "text-green-600 font-medium" : "text-black"}>
                    {discount > 0 ? `−₹${discount.toLocaleString("en-IN")}` : "—"}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-1.5 text-black">
                    Protect Promise Fees
                    <Info size={14} className="text-gray-400" />
                  </span>
                  <span className="text-black">₹0</span>
                </div>
              </div>

              <div className="border-t border-[#e0e0e0] mt-5 pt-4 flex justify-between font-bold text-black">
                <span>Total Amount</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>

              <Link
                href="/checkout"
                className="block w-full bg-black text-white text-center font-semibold py-3 sm:py-3.5 rounded-sm mt-4 sm:mt-5 hover:bg-gray-900 transition-colors text-xs sm:text-sm"
              >
                Place Order
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
