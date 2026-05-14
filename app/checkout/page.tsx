"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Info, Share2, ChevronRight } from "lucide-react";
import { useCartStore, useOrderStore, useAuthStore, useProductStore } from "@/lib/store";
import { indianStates } from "@/lib/data";
import { Order } from "@/lib/types";
import { orderApi } from "@/lib/api";
import Script from "next/script";

type ActiveStep = 1 | 2 | 3 | 4;

/* ── Shared Price Details sidebar ─────────────────────────────────────────── */
function PriceDetailsSidebar({
  subtotal,
  discount,
  itemCount,
  showPromo = false,
}: {
  subtotal: number;
  discount: number;
  itemCount: number;
  showPromo?: boolean;
}) {
  const total = subtotal;
  return (
    <div className="border-2 border-[#222222] rounded-lg bg-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] p-5 sticky top-28">
      <h2 className="font-medium text-gray-500 text-sm mb-4 uppercase tracking-wider">
        Price Details
      </h2>
      <div className="space-y-3 text-sm">
        <div className="flex justify-between items-center text-black">
          <span className="flex items-center gap-1">
            Price ({itemCount} Item{itemCount !== 1 ? "s" : ""})
            <Info size={13} className="text-gray-400" />
          </span>
          <span>₹{(subtotal + discount).toLocaleString("en-IN")}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-black">
            <span>Discount</span>
            <span className="text-green-600">−₹{discount.toLocaleString("en-IN")}</span>
          </div>
        )}
        <div className="flex justify-between items-center text-black">
          <span className="flex items-center gap-1">
            Protect Promise Fee
            <Info size={13} className="text-gray-400" />
          </span>
          <span>₹0</span>
        </div>
        <div className="flex justify-between text-black">
          <span>Tax</span>
          <span>₹0</span>
        </div>
      </div>
      <div className="border-t border-[#d0d0d0] mt-4 pt-4 flex justify-between font-bold text-black text-sm">
        <span>Total Amount</span>
        <span>₹{total.toLocaleString("en-IN")}</span>
      </div>
      {showPromo && (
        <div className="mt-4 flex gap-2">
          <input
            type="text"
            placeholder="Promo Code"
            className="flex-1 border border-gray-300 rounded-sm px-3 py-2 text-sm outline-none focus:border-black transition-colors"
          />
          <button className="bg-black text-white text-xs px-3 py-2 rounded-sm font-medium hover:bg-gray-900 transition-colors">
            Apply
          </button>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════ */

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCartStore();
  const { addOrder } = useOrderStore();
  const { user, login } = useAuthStore();
  const products = useProductStore((s) => s.products);

  /* ── step state ── */
  const [activeStep, setActiveStep] = useState<ActiveStep>(user ? 2 : 1);

  /* ── login form ── */
  const [loginEmail, setLoginEmail] = useState(user?.email || "");
  const [loginName] = useState(user?.name || "");
  const [loginPhone] = useState(user?.phone || "");

  /* ── address form ── */
  const [addr, setAddr] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    pincode: "",
    locality: "",
    addressLine: "",
    city: "",
    state: "",
    landmark: "",
    altPhone: "",
    type: "home" as "home" | "work" | "other",
  });

  /* ── order summary ── */
  const [deliveryOpt, setDeliveryOpt] = useState<Record<string, number>>({});
  const [orderEmail, setOrderEmail] = useState(user?.email || "");

  /* ── payment ── */
  const [payMethod, setPayMethod] = useState<"upi" | "card" | "cod" | "voucher">("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [voucher, setVoucher] = useState("");

  /* ── confirmation ── */
  const [orderId, setOrderId] = useState("");
  const [loading, setLoading] = useState(false);

  const subtotal = totalPrice();
  const delivery = subtotal >= 999 ? 0 : 99;
  const discount = items.reduce(
    (acc, i) => acc + (i.product.originalPrice - i.product.price) * i.quantity,
    0
  );
  const total = subtotal + delivery;
  const itemCount = items.reduce((a, i) => a + i.quantity, 0);
  const isRazorpayMethod = payMethod === "upi" || payMethod === "card";

  /* ── empty cart guard ── */
  if (items.length === 0 && !orderId) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center flex-col gap-4">
        <p className="text-xl font-medium">Your cart is empty</p>
        <Link href="/products" className="bg-black text-white px-6 py-3 rounded-sm">
          Shop Now
        </Link>
      </div>
    );
  }

  /* ══════════════════════════════════════════════════════════════════════════
     CONFIRMATION SCREEN
  ══════════════════════════════════════════════════════════════════════════ */
  if (orderId) {
    const related = products.slice(0, 4);
    const deliveryDate = new Date(Date.now() + 7 * 86400000).toLocaleDateString("en-IN", {
      weekday: "short", day: "numeric", month: "long", year: "2-digit",
    });
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-8">

            {/* Main */}
            <div className="lg:col-span-2">
              <div className="border-2 border-[#222222] rounded-lg bg-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] p-6">
                <h1 className="text-xl font-bold text-black mb-4">
                  Thanks for shopping with us!
                </h1>
                <p className="text-sm text-gray-600 mb-1">Delivery by {deliveryDate}</p>
                <Link href="/orders" className="font-bold text-black text-sm underline block mb-5">
                  Track &amp; manage order
                </Link>
                <div className="border border-gray-100 rounded-sm px-4 py-3 text-sm text-gray-600 mb-5">
                  Delivery by {deliveryDate}
                </div>
                <button
                  onClick={() => router.push("/products")}
                  className="w-full bg-black text-white py-3.5 rounded-sm font-semibold text-sm hover:bg-gray-900 transition-colors mb-3"
                >
                  Continue Shopping
                </button>
                <button className="w-full flex items-center justify-center gap-2 border-2 border-[#222222] py-3.5 rounded-sm text-sm font-medium text-black hover:bg-gray-50 transition-colors mb-6">
                  <Share2 size={16} /> Send Order Details
                </button>

                {related.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-black mb-4">
                      You might be also interested in
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                      {related.map((p) => (
                        <Link key={p.id} href={`/products/${p.id}`} className="group block">
                          <div className="relative aspect-[3/4] bg-gray-100 rounded-sm overflow-hidden mb-1">
                            <Image
                              src={p.image}
                              alt={p.name}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                              unoptimized
                            />
                          </div>
                          <p className="text-xs font-medium text-black truncate">{p.name}</p>
                          <p className="text-xs text-gray-500">₹{p.price.toLocaleString("en-IN")}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right sidebar */}
            <div>
              <div className="border-2 border-[#222222] rounded-lg bg-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-black rounded-sm flex items-center justify-center shrink-0">
                    <ChevronRight size={20} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500">Why call? Just click!</p>
                  </div>
                  <Link
                    href="/orders"
                    className="shrink-0 bg-black text-white text-xs px-3 py-2 rounded-sm hover:bg-gray-900 transition-colors"
                  >
                    Go to My Orders
                  </Link>
                </div>
                <div className="border-t border-gray-100 pt-3">
                  <p className="font-semibold text-sm text-black">{user?.name || "Customer"}</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {addr.addressLine}
                    {addr.city ? `, ${addr.city}` : ""}
                    {addr.state ? `, ${addr.state}` : ""}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── payment handler ── */
  const handlePay = async () => {
    setLoading(true);
    try {
      const orderPayload = {
        address: {
          name: addr.name,
          phone: addr.phone,
          pincode: addr.pincode,
          addressLine: addr.addressLine,
          city: addr.city,
          state: addr.state,
          type: addr.type,
        },
        payment_method: payMethod,
        items: items.map((i) => ({
          product_id: Number(i.product.id),
          name: i.product.name,
          image: i.product.image,
          price: i.product.price,
          quantity: i.quantity,
          size: i.size,
        })),
      };

      const res = await orderApi.create(orderPayload);
      const internalOrderId = res.order_id;

      const finalizeLocal = () => {
        addOrder({
          id: internalOrderId,
          items,
          address: orderPayload.address,
          paymentMethod: payMethod,
          total,
          status: "processing",
          placedAt: new Date().toISOString(),
          deliveryDate: new Date(Date.now() + 7 * 86400000).toLocaleDateString("en-IN", {
            day: "numeric", month: "long", year: "numeric",
          }),
        });
        setOrderId(internalOrderId);
        clearCart();
        setLoading(false);
      };

      if (isRazorpayMethod) {
        if (!(window as any).Razorpay) {
          throw new Error("Razorpay Checkout failed to load. Please refresh and try again.");
        }
        if (!res.razorpay_order_id || !res.razorpay_key_id) {
          throw new Error("Razorpay is not configured correctly on the server.");
        }

        const options = {
          key: res.razorpay_key_id,
          amount: Math.round(total * 100).toString(),
          currency: "INR",
          name: "OFShift",
          description: "Order Payment",
          order_id: res.razorpay_order_id,
          handler: async function (response: any) {
            try {
              await orderApi.verifyPayment({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                internal_order_id: internalOrderId,
              });
              finalizeLocal();
            } catch (err) {
              alert("Payment verification failed. Please contact support.");
              setLoading(false);
            }
          },
          prefill: {
            name: addr.name,
            email: user?.email || "",
            contact: addr.phone,
          },
          notes: {
            internal_order_id: internalOrderId,
          },
          theme: {
            color: "#000000",
          },
          modal: {
            ondismiss: function () {
              setLoading(false);
            },
          },
        };
        const rzp = new (window as any).Razorpay(options);
        rzp.on("payment.failed", function (response: any) {
          alert("Payment failed: " + response.error.description);
          setLoading(false);
        });
        rzp.open();
      } else {
        // COD or Voucher
        finalizeLocal();
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to place order.";
      alert(message);
      setLoading(false);
    }
  };

  /* ══════════════════════════════════════════════════════════════════════════
     MAIN CHECKOUT ACCORDION
  ══════════════════════════════════════════════════════════════════════════ */
  const stepBox = "border-2 border-[#222222] rounded-lg bg-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] overflow-hidden";
  const stepHeader = "w-full flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-3 sm:py-4 text-left text-sm sm:text-base";
  const stepNum = (n: number, active: boolean) =>
    `w-7 h-7 rounded-sm flex items-center justify-center text-sm font-bold shrink-0 ${active ? "bg-black text-white" : "border-2 border-gray-300 text-gray-400"}`;
  const inp =
    "border border-gray-300 rounded-sm px-3 py-2 sm:py-2.5 text-xs sm:text-sm outline-none focus:border-black transition-colors";

  return (
    <div className="min-h-screen bg-white">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <div className="max-w-[1280px] mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">

          {/* ── Steps column ── */}
          <div className="lg:col-span-2 space-y-3">

            {/* ─── STEP 1: Login or Sign up ─── */}
            <div className={stepBox}>
              <div className={stepHeader}>
                <span className={stepNum(1, true)}>1</span>
                <span className="font-semibold text-black">Login or Sign up</span>
                {user && activeStep !== 1 && (
                  <>
                    <span className="text-xs text-gray-500 ml-2">
                      {user.name} : {user.phone}
                    </span>
                    <button
                      onClick={() => setActiveStep(1)}
                      className="ml-auto bg-black text-white text-xs px-4 py-1.5 rounded-sm"
                    >
                      Change
                    </button>
                  </>
                )}
              </div>

              {activeStep === 1 && (
                <div className="px-3 sm:px-5 pb-4 sm:pb-6 border-t border-gray-100">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mt-4 sm:mt-5">
                    <div>
                      <label className="text-xs text-gray-500 mb-1.5 block">
                        Enter Email/Mobile Number
                      </label>
                      <input
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="Email or mobile number"
                        className={`w-full ${inp} mb-3`}
                      />
                      <p className="text-xs text-gray-400 mb-4">
                        By continuing, you agree to Off Shift{" "}
                        <Link href="/terms" className="underline text-black">
                          Terms of Use
                        </Link>{" "}
                        and{" "}
                        <Link href="/privacy" className="underline text-black">
                          Privacy Policy
                        </Link>
                        .
                      </p>
                      <button
                        onClick={() => {
                          if (loginEmail.trim()) {
                            if (!user) login("Guest", loginEmail, loginEmail);
                            setActiveStep(2);
                          }
                        }}
                        className="bg-black text-white px-6 sm:px-8 py-2 sm:py-2.5 rounded-sm text-xs sm:text-sm font-medium w-full sm:w-auto hover:bg-gray-900 transition-colors"
                      >
                        Continue
                      </button>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-500 mb-3">
                        Advantages of our secure login
                      </p>
                      <div className="space-y-2.5">
                        {[
                          "Easily Track Orders, Hassle free Returns",
                          "Get Relevant Alerts and Recommendation",
                          "Wishlist and more.",
                        ].map((adv) => (
                          <div key={adv} className="flex items-start gap-2 text-xs text-gray-600">
                            <span className="text-black mt-0.5 shrink-0">★</span>
                            <span>{adv}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* ─── STEP 2: Delivery Address ─── */}
            <div className={stepBox}>
              <button
                className={stepHeader}
                onClick={() => activeStep > 2 && setActiveStep(2)}
              >
                <span className={stepNum(2, activeStep >= 2)}>2</span>
                <span className={`font-semibold ${activeStep >= 2 ? "text-black" : "text-gray-400"}`}>
                  Delivery Address
                </span>
                {activeStep > 2 && (
                  <>
                    <span className="text-xs text-gray-500 ml-2">
                      {addr.name} : {addr.phone}
                    </span>
                    <button
                      onClick={(e) => { e.stopPropagation(); setActiveStep(2); }}
                      className="ml-auto bg-black text-white text-xs px-4 py-1.5 rounded-sm"
                    >
                      Change
                    </button>
                  </>
                )}
              </button>

              {activeStep === 2 && (
                <div className="px-3 sm:px-5 pb-4 sm:pb-6 border-t border-gray-100">
                  <div className="mt-4 space-y-3">
                    {/* Use current location */}
                    <button
                      onClick={() => {
                        if (!navigator.geolocation) return alert("Geolocation not supported");
                        navigator.geolocation.getCurrentPosition(
                          async (pos) => {
                            const { latitude, longitude } = pos.coords;
                            try {
                              const res = await fetch(
                                `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
                              );
                              const data = await res.json();
                              const a = data.address || {};
                              setAddr((prev) => ({
                                ...prev,
                                pincode: a.postcode || prev.pincode,
                                city: a.city || a.town || a.village || a.county || prev.city,
                                state: a.state || prev.state,
                                locality: a.suburb || a.neighbourhood || a.road || prev.locality,
                                addressLine: [a.road, a.suburb, a.neighbourhood].filter(Boolean).join(", ") || prev.addressLine,
                              }));
                            } catch {
                              alert("Could not fetch address. Please fill manually.");
                            }
                          },
                          () => alert("Location access denied. Please enable location permissions.")
                        );
                      }}
                      className="flex items-center gap-2 bg-black text-white text-sm px-4 py-2.5 rounded-sm hover:bg-gray-900 transition-colors"
                    >
                      <MapPin size={14} /> Use my current Location
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      <input
                        value={addr.name}
                        onChange={(e) => setAddr({ ...addr, name: e.target.value })}
                        placeholder="Name"
                        className={inp}
                      />
                      <input
                        value={addr.phone}
                        onChange={(e) => setAddr({ ...addr, phone: e.target.value })}
                        placeholder="10-digit mobile number"
                        className={inp}
                      />
                      <input
                        value={addr.pincode}
                        onChange={(e) => setAddr({ ...addr, pincode: e.target.value })}
                        placeholder="Pin code"
                        className={inp}
                      />
                      <input
                        value={addr.locality}
                        onChange={(e) => setAddr({ ...addr, locality: e.target.value })}
                        placeholder="Locality"
                        className={inp}
                      />
                    </div>

                    <textarea
                      value={addr.addressLine}
                      onChange={(e) => setAddr({ ...addr, addressLine: e.target.value })}
                      placeholder="Address (Area and Street)"
                      rows={2}
                      className={`w-full ${inp} resize-none`}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                      <input
                        value={addr.city}
                        onChange={(e) => setAddr({ ...addr, city: e.target.value })}
                        placeholder="City/District/Town"
                        className={inp}
                      />
                      <select
                        value={addr.state}
                        onChange={(e) => setAddr({ ...addr, state: e.target.value })}
                        className={`${inp} bg-white`}
                      >
                        <option value="">State</option>
                        {indianStates.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      <input
                        value={addr.landmark}
                        onChange={(e) => setAddr({ ...addr, landmark: e.target.value })}
                        placeholder="Landmark (Optional)"
                        className={inp}
                      />
                      <input
                        value={addr.altPhone}
                        onChange={(e) => setAddr({ ...addr, altPhone: e.target.value })}
                        placeholder="Alternate Phone (Optional)"
                        className={inp}
                      />
                    </div>

                    {/* Address Types */}
                    <div>
                      <p className="text-sm font-medium text-black mb-2">Address Types</p>
                      <div className="flex flex-wrap gap-6">
                        <label className="flex items-center gap-2 text-sm cursor-pointer">
                          <input
                            type="radio"
                            name="addrType"
                            checked={addr.type === "home"}
                            onChange={() => setAddr({ ...addr, type: "home" })}
                            className="w-4 h-4"
                          />
                          Home (All day delivery)
                        </label>
                        <label className="flex items-center gap-2 text-sm cursor-pointer">
                          <input
                            type="radio"
                            name="addrType"
                            checked={addr.type === "work"}
                            onChange={() => setAddr({ ...addr, type: "work" })}
                            className="w-4 h-4"
                          />
                          Work (Delivery Between 10 am – 5pm)
                        </label>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-1">
                      <button
                        onClick={() => {
                          if (addr.name && addr.phone && addr.pincode) setActiveStep(3);
                        }}
                        className="bg-black text-white px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-gray-900 transition-colors"
                      >
                        Save and Deliver Here
                      </button>
                      <button
                        onClick={() => setActiveStep(1)}
                        className="border border-gray-300 text-black px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Add a new address (visible when step 2 active) */}
            {activeStep === 2 && (
              <div className={stepBox}>
                <button className={stepHeader}>
                  <span className="w-7 h-7 border-2 border-gray-300 rounded-sm flex items-center justify-center text-sm font-bold shrink-0">
                    +
                  </span>
                  <span className="font-semibold text-black">Add a new address</span>
                </button>
              </div>
            )}

            {/* ─── STEP 3: Order Summary ─── */}
            <div className={stepBox}>
              <button
                className={stepHeader}
                onClick={() => activeStep > 3 && setActiveStep(3)}
              >
                <span className={stepNum(3, activeStep >= 3)}>3</span>
                <span className={`font-semibold ${activeStep >= 3 ? "text-black" : "text-gray-400"}`}>
                  Order Summary
                </span>
              </button>

              {activeStep === 3 && (
                <div className="px-5 pb-5 border-t border-gray-100">
                  <div className="space-y-5 mt-4">
                    {items.map((item) => (
                      <div key={`${item.product.id}-${item.size}`} className="flex gap-4">
                        <div className="relative w-24 h-28 bg-gray-100 rounded-sm overflow-hidden shrink-0">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm text-black">{item.product.name}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{item.product.name}</p>
                          <p className="text-xs text-gray-400">{item.product.subcategory}</p>
                          <p className="font-bold text-black mt-1">₹{item.product.price}</p>

                          <div className="mt-2 space-y-1.5">
                            {[
                              "Delivery by 11 PM, Tomorrow",
                              "Delivery by Tomorrow, Mon",
                            ].map((opt, idx) => (
                              <label key={opt} className="flex items-center gap-2 text-xs cursor-pointer">
                                <input
                                  type="radio"
                                  name={`delivery-${item.product.id}`}
                                  checked={(deliveryOpt[item.product.id] ?? 0) === idx}
                                  onChange={() =>
                                    setDeliveryOpt((prev) => ({
                                      ...prev,
                                      [item.product.id]: idx,
                                    }))
                                  }
                                  className="w-3 h-3"
                                />
                                {opt}
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Email + Continue */}
                    <div className="flex items-center justify-between border-2 border-[#222222] rounded-lg bg-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] px-4 py-3">
                      <input
                        value={orderEmail}
                        onChange={(e) => setOrderEmail(e.target.value)}
                        placeholder="Enter your email ID"
                        className="flex-1 text-sm outline-none bg-transparent text-gray-500"
                      />
                      <button
                        onClick={() => setActiveStep(4)}
                        className="bg-black text-white px-5 py-2 rounded-sm text-sm font-medium ml-3 shrink-0 hover:bg-gray-900 transition-colors"
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* ─── STEP 4: Payment Options ─── */}
            <div className={stepBox}>
              <button className={stepHeader}>
                <span className={stepNum(4, activeStep >= 4)}>4</span>
                <span className={`font-semibold ${activeStep >= 4 ? "text-black" : "text-gray-400"}`}>
                  Payment Options
                </span>
              </button>

              {activeStep === 4 && (
                <div className="px-5 pb-5 border-t border-gray-100">
                  <div className="mt-4">
                    <button
                      onClick={() => setActiveStep(3)}
                      className="text-sm text-black hover:underline flex items-center gap-1 mb-4"
                    >
                      ← Complete Payment
                    </button>

                    <div className="grid md:grid-cols-2 gap-4">
                      {/* Payment method list */}
                      <div className="border-2 border-[#222222] rounded-lg bg-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] overflow-hidden divide-y divide-gray-100">
                        {([
                          { id: "upi", label: "UPI via Razorpay", desc: "Pay in Razorpay using any supported UPI app", badge: "UPI" },
                          { id: "card", label: "Cards via Razorpay", desc: "Secure hosted card checkout by Razorpay" },
                          { id: "cod", label: "Cash on Delivery", desc: "" },
                          { id: "voucher", label: "Have a Off Shift Gift Card?", desc: "" },
                        ] as { id: "upi" | "card" | "cod" | "voucher"; label: string; desc: string; badge?: string }[]).map((opt) => (
                          <button
                            key={opt.id}
                            onClick={() => setPayMethod(opt.id)}
                            className={`w-full flex items-start gap-3 p-3.5 text-left transition-colors ${payMethod === opt.id ? "bg-gray-50" : "hover:bg-gray-50"}`}
                          >
                            {opt.badge && (
                              <span className="text-[10px] border border-gray-400 px-1 py-0.5 font-bold shrink-0 mt-0.5 rounded-sm">
                                {opt.badge}
                              </span>
                            )}
                            <div>
                              <p className="text-sm font-medium text-black">{opt.label}</p>
                              {opt.desc && <p className="text-xs text-gray-400">{opt.desc}</p>}
                            </div>
                          </button>
                        ))}
                      </div>

                      {/* Payment form */}
                      <div className="border-2 border-[#222222] rounded-lg bg-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] p-4">
                        {payMethod === "upi" && (
                          <div className="space-y-4">
                            <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                              <p className="text-sm font-medium text-black">Razorpay UPI Checkout</p>
                              <p className="mt-1 text-xs text-gray-500">
                                Continue to Razorpay to pay with GPay, PhonePe, Paytm or any supported UPI app.
                              </p>
                            </div>
                            <button
                              onClick={handlePay}
                              disabled={loading}
                              className="w-full bg-black text-white py-2.5 rounded-sm text-sm font-semibold hover:bg-gray-900 transition-colors disabled:opacity-60"
                            >
                              {loading ? "Processing..." : `Continue to Razorpay - INR ${total.toLocaleString("en-IN")}`}
                            </button>
                          </div>
                        )}
                        {payMethod === "card" && (
                          <div className="space-y-4">
                            <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                              <p className="text-sm font-medium text-black">Razorpay Card Checkout</p>
                              <p className="mt-1 text-xs text-gray-500">
                                Continue to Razorpay to pay with debit cards, credit cards and other supported methods.
                              </p>
                            </div>
                            <button
                              onClick={handlePay}
                              disabled={loading}
                              className="w-full bg-black text-white py-2.5 rounded-sm text-sm font-semibold hover:bg-gray-900 disabled:opacity-60"
                            >
                              {loading ? "Processing..." : `Continue to Razorpay - INR ${total.toLocaleString("en-IN")}`}
                            </button>
                          </div>
                        )}
                        {false && payMethod === "upi" && (
                          <div>
                            <div className="flex justify-between items-center mb-3">
                              <p className="text-sm font-medium text-black">Add new UPI ID</p>
                              <button className="text-xs text-blue-600 hover:underline">How to find?</button>
                            </div>
                            <p className="text-xs text-gray-500 mb-1.5">UPI ID</p>
                            <div className="flex gap-2 mb-4">
                              <input
                                value={upiId}
                                onChange={(e) => setUpiId(e.target.value)}
                                className="flex-1 border border-gray-300 rounded-sm px-3 py-2 text-sm outline-none focus:border-black"
                              />
                              <button className="bg-gray-100 text-black text-sm px-3 py-2 rounded-sm font-medium hover:bg-gray-200 transition-colors">
                                Verify
                              </button>
                            </div>
                            <button
                              onClick={handlePay}
                              disabled={loading}
                              className="w-full bg-black text-white py-2.5 rounded-sm text-sm font-semibold hover:bg-gray-900 transition-colors disabled:opacity-60"
                            >
                              {loading ? "Processing…" : `₹${total.toLocaleString("en-IN")}`}
                            </button>
                          </div>
                        )}
                        {false && payMethod === "card" && (
                          <div className="space-y-2">
                            <input type="text" placeholder="Card Number" maxLength={19} value={cardNum} onChange={(e) => setCardNum(e.target.value)} className="w-full border border-gray-300 rounded-sm px-3 py-2 text-sm outline-none focus:border-black" />
                            <input type="text" placeholder="Name on Card" value={cardName} onChange={(e) => setCardName(e.target.value)} className="w-full border border-gray-300 rounded-sm px-3 py-2 text-sm outline-none focus:border-black" />
                            <div className="grid grid-cols-2 gap-2">
                              <input type="text" placeholder="MM/YY" maxLength={5} value={cardExp} onChange={(e) => setCardExp(e.target.value)} className="border border-gray-300 rounded-sm px-3 py-2 text-sm outline-none focus:border-black" />
                              <input type="text" placeholder="CVV" maxLength={4} value={cardCvv} onChange={(e) => setCardCvv(e.target.value)} className="border border-gray-300 rounded-sm px-3 py-2 text-sm outline-none focus:border-black" />
                            </div>
                            <button onClick={handlePay} disabled={loading} className="w-full bg-black text-white py-2.5 rounded-sm text-sm font-semibold hover:bg-gray-900 disabled:opacity-60">
                              {loading ? "Processing…" : `Pay ₹${total.toLocaleString("en-IN")}`}
                            </button>
                          </div>
                        )}
                        {payMethod === "cod" && (
                          <div className="flex flex-col items-center text-center py-4">
                            <p className="text-sm text-gray-600 mb-4">
                              Pay ₹{total.toLocaleString("en-IN")} when your order arrives
                            </p>
                            <button onClick={handlePay} disabled={loading} className="w-full bg-black text-white py-2.5 rounded-sm text-sm font-semibold hover:bg-gray-900 disabled:opacity-60">
                              {loading ? "Processing…" : "Confirm Order"}
                            </button>
                          </div>
                        )}
                        {payMethod === "voucher" && (
                          <div>
                            <p className="text-sm font-medium text-black mb-3">Gift Voucher</p>
                            <input value={voucher} onChange={(e) => setVoucher(e.target.value)} placeholder="Enter voucher code" className="w-full border border-gray-300 rounded-sm px-3 py-2 text-sm outline-none focus:border-black mb-2" />
                            <button className="w-full bg-black text-white py-2.5 rounded-sm text-sm font-semibold hover:bg-gray-900">
                              Apply
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* MRP summary inside payment */}
                    <div className="mt-4 border-2 border-[#222222] rounded-lg bg-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] p-4 space-y-2 text-sm">
                      <div className="flex justify-between text-black">
                        <span>MRP (incl. of all taxes)</span>
                        <span>₹{(subtotal + discount).toLocaleString("en-IN")}</span>
                      </div>
                      <div className="flex justify-between items-center text-black">
                        <span className="flex items-center gap-1">
                          Fees <span className="text-gray-400 text-xs">^</span>
                        </span>
                        <span>₹0</span>
                      </div>
                      <div className="flex justify-between text-black">
                        <span>Discount <span className="text-gray-400 text-xs">^</span></span>
                        <span className={discount > 0 ? "text-green-600" : ""}>
                          {discount > 0 ? `−₹${discount.toLocaleString("en-IN")}` : "₹0"}
                        </span>
                      </div>
                      <div className="border-t border-gray-100 pt-2 flex justify-between font-bold text-black">
                        <span>Total Amount</span>
                        <span>₹{total.toLocaleString("en-IN")}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── Price Details column ── */}
          <div>
            <PriceDetailsSidebar
              subtotal={total}
              discount={discount}
              itemCount={itemCount}
              showPromo={activeStep === 3}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
