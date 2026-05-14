"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { User, Package, Heart, LogOut, Edit2, ChevronRight } from "lucide-react";
import { useAuthStore, useOrderStore, useWishlistStore, useProductStore } from "@/lib/store";

export default function AccountPage() {
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const { orders } = useOrderStore();
  const { ids: wishedIds } = useWishlistStore();
  const allProducts = useProductStore((s) => s.products);
  const wishedProducts = allProducts.filter((p) => wishedIds.includes(p.id));

  const [tab, setTab] = useState<"profile" | "orders" | "wishlist">("profile");
  const [editMode, setEditMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;
  if (!user) {
    router.replace("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1280px] mx-auto px-6 py-10">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">{user.name[0]?.toUpperCase()}</span>
              </div>
              <div>
                <p className="font-bold text-black">{user.name}</p>
                <p className="text-xs text-gray-400">{user.email}</p>
              </div>
            </div>
            <nav className="space-y-1">
              {[
                { id: "profile" as const, label: "My Profile", icon: <User size={16} /> },
                { id: "orders" as const, label: "My Orders", icon: <Package size={16} /> },
                { id: "wishlist" as const, label: "Wishlist", icon: <Heart size={16} /> },
              ].map((item) => (
                <button key={item.id} onClick={() => setTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm text-sm font-medium transition-colors ${tab === item.id ? "bg-black text-white" : "text-gray-600 hover:bg-gray-50"}`}>
                  {item.icon}{item.label}<ChevronRight size={14} className="ml-auto" />
                </button>
              ))}
              <button onClick={() => { logout(); router.push("/login"); }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-sm text-sm font-medium text-red-500 hover:bg-red-50 transition-colors mt-4">
                <LogOut size={16} />Logout
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="md:col-span-3">
            {tab === "profile" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-black">My Profile</h2>
                  <button onClick={() => setEditMode(!editMode)} className="flex items-center gap-1.5 text-sm text-black underline">
                    <Edit2 size={14} />{editMode ? "Cancel" : "Edit"}
                  </button>
                </div>
                <div className="grid gap-4">
                  {[{ label: "Full Name", value: user.name }, { label: "Email", value: user.email }, { label: "Phone", value: user.phone }].map((f) => (
                    <div key={f.label} className="border border-gray-100 rounded-sm px-5 py-4">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">{f.label}</p>
                      {editMode
                        ? <input defaultValue={f.value} className="w-full text-sm text-black outline-none border-b border-gray-300 pb-1" />
                        : <p className="text-sm font-medium text-black">{f.value}</p>}
                    </div>
                  ))}
                </div>
                {editMode && <button className="mt-4 bg-black text-white px-6 py-3 text-sm font-semibold rounded-sm">Save Changes</button>}
              </div>
            )}

            {tab === "orders" && (
              <div>
                <h2 className="text-xl font-bold text-black mb-6">My Orders</h2>
                {orders.length === 0 ? (
                  <div className="text-center py-16 text-gray-400">
                    <Package size={40} className="mx-auto mb-3 text-gray-200" />
                    <p>No orders yet.</p>
                    <Link href="/products" className="text-black underline text-sm mt-2 inline-block">Start Shopping</Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="border border-gray-100 rounded-sm p-5">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <p className="font-bold text-sm font-mono">{order.id}</p>
                            <p className="text-xs text-gray-400">{new Date(order.placedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
                          </div>
                          <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${
                            order.status === "delivered" ? "bg-green-100 text-green-700"
                            : order.status === "shipped" ? "bg-blue-100 text-blue-700"
                            : order.status === "cancelled" ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                          }`}>{order.status}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">{order.items.length} item{order.items.length !== 1 ? "s" : ""}</span>
                          <span className="font-bold text-black">₹{order.total.toLocaleString("en-IN")}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === "wishlist" && (
              <div>
                <h2 className="text-xl font-bold text-black mb-6">Wishlist ({wishedProducts.length})</h2>
                {wishedProducts.length === 0 ? (
                  <div className="text-center py-16 text-gray-400">
                    <Heart size={40} className="mx-auto mb-3 text-gray-200" />
                    <p>Your wishlist is empty.</p>
                    <Link href="/products" className="text-black underline text-sm mt-2 inline-block">Browse Products</Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {wishedProducts.map((p) => (
                      <Link key={p.id} href={`/products/${p.id}`} className="group block">
                        <div className="relative aspect-[3/4] bg-gray-100 rounded-sm overflow-hidden mb-2">
                          <Image src={p.image} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" unoptimized />
                        </div>
                        <p className="text-sm font-medium line-clamp-1">{p.name}</p>
                        <p className="text-sm text-gray-600">₹{p.price.toLocaleString("en-IN")}</p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
