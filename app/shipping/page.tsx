import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Shipping & Tracking — Off Shift" };

const shippingFAQ = [
  { q: "How long will it take for my order to be delivered?", a: "Standard delivery takes 5–7 business days. Express delivery (available in select cities) takes 2–3 business days. During sale seasons, delivery may take 1–2 extra days." },
  { q: "What is the estimated delivery time?", a: "After your order is shipped, you'll receive a tracking number. Estimated delivery dates are shown at checkout based on your pin code." },
  { q: "How do I track my order?", a: "You'll receive a tracking link via SMS and email once your order is dispatched. You can also track orders from the 'My Orders' section in your account." },
  { q: "What if my order shows delivered but I haven't received it?", a: "First check with neighbours or building reception. If still not found, contact us within 48 hours of the delivery update with your order ID. We'll investigate and resolve it promptly." },
  { q: "Are there any additional shipping charges?", a: "Orders above ₹999 get free standard delivery. Orders below ₹999 are charged ₹99. Express delivery is charged at ₹149 regardless of order value." },
  { q: "What if my order is undelivered?", a: "If our delivery partner is unable to deliver after 3 attempts, the order is returned to our warehouse. We'll contact you to reschedule delivery or process a full refund." },
  { q: "Do you deliver to all pin codes?", a: "We deliver to 25,000+ pin codes across India. You can verify your pin code's serviceability at checkout before placing the order." },
  { q: "Do you offer international shipping?", a: "Currently, we only ship within India. International shipping is something we're working on — stay tuned!" },
];

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[900px] mx-auto px-6 py-16">
        <h1 className="text-3xl md:text-4xl font-bold text-black mb-3" style={{ fontFamily: "Merriweather, serif" }}>
          Shipping & Tracking
        </h1>
        <p className="text-gray-400 mb-12">Everything you need to know about delivery, tracking, and shipping charges.</p>

        {/* Shipping options */}
        <div className="grid md:grid-cols-3 gap-5 mb-14">
          {[
            { title: "Standard Delivery", time: "5–7 business days", price: "FREE above ₹999 · ₹99 otherwise", desc: "Available across all 25,000+ serviceable pin codes." },
            { title: "Express Delivery", time: "2–3 business days", price: "₹149", desc: "Available in select metropolitan cities." },
            { title: "Same Day Delivery", time: "Within 24 hours", price: "₹249", desc: "Available in Mumbai only for orders placed before 12 PM." },
          ].map((opt) => (
            <div key={opt.title} className="border border-gray-100 rounded-sm p-6">
              <h3 className="font-bold text-black mb-1">{opt.title}</h3>
              <p className="text-sm font-semibold text-gray-700 mb-1">{opt.time}</p>
              <p className="text-xs text-green-700 font-medium mb-3">{opt.price}</p>
              <p className="text-xs text-gray-400 leading-relaxed">{opt.desc}</p>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <h2 className="text-xl font-bold text-black mb-6">Shipping FAQs</h2>
        <div className="space-y-0 divide-y divide-gray-100">
          {shippingFAQ.map((f) => (
            <div key={f.q} className="py-5">
              <h3 className="font-semibold text-sm text-black mb-2">{f.q}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">Need help with your delivery?</p>
          <Link href="/contact" className="text-black underline font-medium text-sm">Contact Support</Link>
        </div>
      </div>
    </div>
  );
}
