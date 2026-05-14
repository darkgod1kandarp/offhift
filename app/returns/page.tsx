import type { Metadata } from "next";
import Link from "next/link";
import { RefreshCw, Package, CreditCard, Clock } from "lucide-react";

export const metadata: Metadata = { title: "Returns, Exchange & Refund — Off Shift" };

const steps = [
  { step: "1", title: "Initiate Request", desc: "Go to My Orders, select the item, and click 'Return' or 'Exchange' within 7 days of delivery." },
  { step: "2", title: "Schedule Pick-up", desc: "Our logistics partner will contact you to schedule a convenient pick-up time within 2–3 business days." },
  { step: "3", title: "Item Inspection", desc: "Once received, our quality team inspects the item. This takes 1–2 business days." },
  { step: "4", title: "Refund / Exchange", desc: "Refund is processed to your original payment method within 5–7 business days, or exchange is dispatched." },
];

const faqs = [
  { q: "What are the terms of the Exchange Policy?", a: "Items must be unused, unwashed, and in original packaging with all tags. Exchanges are free within 7 days of delivery." },
  { q: "What are the terms of the Return Policy?", a: "Same as exchange — unused, unwashed, with tags. Certain product categories (innerwear, accessories) are non-returnable." },
  { q: "How do I create an exchange request?", a: "Visit My Orders, select the product, and choose 'Exchange'. Select the desired size/colour and confirm." },
  { q: "When will my returned product be picked up?", a: "Within 2–3 business days after your return request is confirmed." },
  { q: "When will I get my exchanged product?", a: "5–7 business days from when we receive your returned item." },
  { q: "My product was picked up but I haven't received my refund.", a: "Refunds take 5–7 business days after inspection. Check with your bank if it hasn't arrived within this window. Contact us if it's been over 10 days." },
  { q: "I bought at a discount — will I get a full refund?", a: "Refunds are issued for the amount actually paid at the time of purchase, not the original price." },
];

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1280px] mx-auto px-6 py-16">
        <h1 className="text-3xl md:text-4xl font-bold text-black mb-3" style={{ fontFamily: "Merriweather, serif" }}>
          Returns, Exchange & Refund
        </h1>
        <p className="text-gray-400 mb-12 max-w-xl">
          We want you to love your Off Shift purchase. If something isn't right, we make it easy to return or exchange.
        </p>

        {/* Policy highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { icon: <RefreshCw size={24} />, title: "7-Day Returns", desc: "Easy returns within 7 days" },
            { icon: <Package size={24} />, title: "Free Pick-up", desc: "We pick up from your door" },
            { icon: <CreditCard size={24} />, title: "Full Refund", desc: "100% money back guarantee" },
            { icon: <Clock size={24} />, title: "Quick Processing", desc: "Refunds in 5–7 business days" },
          ].map((item) => (
            <div key={item.title} className="border border-gray-100 rounded-sm p-5 text-center">
              <div className="text-black mb-3 flex justify-center">{item.icon}</div>
              <p className="font-bold text-sm text-black mb-1">{item.title}</p>
              <p className="text-xs text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Process steps */}
        <h2 className="text-xl font-bold text-black mb-8">How to Return / Exchange</h2>
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {steps.map((s) => (
            <div key={s.step} className="relative">
              <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-bold mb-4 text-sm">
                {s.step}
              </div>
              <h3 className="font-bold text-sm text-black mb-2">{s.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Non-returnable items */}
        <div className="bg-[#f9f9f9] rounded-sm p-6 mb-16">
          <h3 className="font-bold text-black mb-3">Non-Returnable Items</h3>
          <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
            <li>Innerwear and swimwear</li>
            <li>Accessories and jewellery</li>
            <li>Items that are washed, worn, or have tags removed</li>
            <li>Sale items marked as "Final Sale"</li>
          </ul>
        </div>

        {/* FAQ */}
        <h2 className="text-xl font-bold text-black mb-6">Common Questions</h2>
        <div className="space-y-0 divide-y divide-gray-100">
          {faqs.map((f) => (
            <div key={f.q} className="py-5">
              <h3 className="font-semibold text-sm text-black mb-2">{f.q}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-black text-white rounded-sm p-8 text-center">
          <p className="font-semibold text-lg mb-2">Still have questions?</p>
          <p className="text-white/70 text-sm mb-5">Our support team is happy to help with any return or exchange queries.</p>
          <Link href="/contact" className="inline-block bg-white text-black px-8 py-3 rounded-sm font-semibold text-sm hover:bg-gray-100 transition-colors">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
