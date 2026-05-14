"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

const SECTIONS = [
  {
    id: "gift-card",
    label: "Gift Card FAQ",
    items: [
      { q: "What denominations are gift cards available in?", a: "Off Shift gift cards are available in denominations of ₹500, ₹1000, ₹2000, and ₹5000." },
      { q: "How do I use my gift card balance?", a: "Enter your gift card code at checkout in the 'Have a Gift Card?' field. The balance will be applied automatically." },
      { q: "How are returns processed against gift card purchases?", a: "If you return an item purchased with a gift card, the refund is credited back to your gift card balance." },
      { q: "How long are my gift cards valid for?", a: "Off Shift gift cards are valid for 12 months from the date of purchase." },
      { q: "Can I use multiple gift cards in one order?", a: "Currently, only one gift card can be applied per order. You can use the remaining balance in future orders." },
    ],
  },
  {
    id: "sale-terms",
    label: "Sale Terms & Conditions",
    items: [
      { q: "What are the sale terms?", a: "Sale prices apply only during the designated sale period. Discounts cannot be combined with other offers unless explicitly stated." },
      { q: "Can I return sale items?", a: "Items marked 'Final Sale' cannot be returned or exchanged. Regular sale items follow our standard 7-day return policy." },
      { q: "Are all products discounted during a sale?", a: "No. Only products listed under the sale section are discounted. The sale banner will clearly mention which categories or products are included." },
      { q: "Can I cancel a sale order?", a: "Sale orders can be cancelled within 1 hour of placement. Once processed, cancellation is not possible." },
    ],
  },
  {
    id: "returns",
    label: "Returns, Exchange & Refund",
    items: [
      { q: "What are the terms of the Exchange Policy?", a: "Items must be unused, unwashed, and in original packaging with all tags. Exchanges are free within 7 days of delivery." },
      { q: "What are the terms of the Return Policy?", a: "Same as exchange — unused, unwashed, with tags. Certain categories (innerwear, accessories) are non-returnable." },
      { q: "How do I create an exchange request?", a: "Go to My Orders → Select Product → Click 'Exchange' → Choose size/reason → Confirm. Our team handles the rest." },
      { q: "How do I create a return request?", a: "Go to My Orders → Select Product → Click 'Return' → Select reason → Submit request." },
      { q: "When will my returned product be picked up?", a: "Within 2–4 business days after the request is approved." },
      { q: "When will I get my exchanged product delivered?", a: "5–7 business days after pickup is completed and quality check is done." },
      { q: "My product was picked up but I haven't received my refund.", a: "Refunds take 5–7 business days after inspection. Contact us if it's been over 10 days." },
      { q: "I bought at a discount — will I get a full refund?", a: "Refunds are for the amount actually paid, not the original price." },
      { q: "Will COD/Shipping/Gifting charges be refunded?", a: "No. Shipping, COD, and gifting charges are non-refundable unless the product is defective or incorrect." },
    ],
  },
  {
    id: "shipping",
    label: "Shipping & Tracking",
    items: [
      { q: "How long will it take for my order to be delivered?", a: "Orders are usually delivered within 4–7 business days depending on your location." },
      { q: "What is the estimated delivery time?", a: "Metro cities: 3–5 business days. Other locations: 5–7 business days. The exact estimate is shown at checkout." },
      { q: "How do I track my order?", a: "Once shipped, you'll receive a tracking link via SMS/Email. You can also track from My Orders → Track Order." },
      { q: "What if my order shows delivered but I haven't received it?", a: "Please wait 24 hours as deliveries are sometimes marked early. If still not received, contact our support team immediately." },
      { q: "What if my order is undelivered?", a: "If delivery fails, our courier will re-attempt 1–2 times. If still unsuccessful, the order is returned and refunded." },
      { q: "Are there any additional shipping charges?", a: "Shipping is free on prepaid orders above ₹999. A small fee may apply for low-value or COD orders." },
      { q: "Are there any cancellation charges?", a: "No. Cancellations are free if done before shipping. Once shipped, cancellation is not possible, but you can request a return." },
      { q: "How can I track my return status?", a: "Go to My Orders → Returns → Track Status to see real-time updates on your return and refund." },
      { q: "When will my pre-ordered products be shipped?", a: "Pre-ordered items are shipped within 7–14 business days. Exact timelines are mentioned on the product page." },
    ],
  },
  {
    id: "order-payment",
    label: "Order & Payment",
    items: [
      { q: "How long will it take for my order to be delivered?", a: "Standard delivery: 4–7 business days. Express: 2–3 business days in select cities." },
      { q: "Can I place an order on Cash On Delivery (COD)?", a: "Yes! COD is available for orders up to ₹5000. A nominal handling fee of ₹9 applies for COD orders." },
      { q: "Do I need an account to place an order?", a: "Yes, a basic account is required to track orders and manage returns. Registration takes under a minute." },
      { q: "Can I ship to a different address than my billing address?", a: "Yes. You can enter a separate shipping address at checkout." },
      { q: "Can I buy multiple products in one order?", a: "Yes. Add as many items as you like to the cart and checkout together." },
      { q: "How do I know if my order was placed successfully?", a: "You will receive a confirmation email and SMS with your order ID within a few minutes of placing the order." },
      { q: "Why is my order not showing?", a: "Sometimes it takes a few minutes to reflect. If it's been over 30 minutes, contact our support team." },
      { q: "How do I check the status of my order?", a: "Go to My Account → My Orders to see real-time status of all your orders." },
      { q: "Is there any additional charge for COD orders?", a: "Yes, a nominal ₹9 handling fee applies for COD orders to cover logistics costs." },
      { q: "Why can't I see the COD option?", a: "COD may not be available for certain pin codes or high-value orders above ₹5000." },
    ],
  },
];

function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[#d0d0d0] last:border-0">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-4 text-left gap-4 hover:bg-gray-50 px-4 transition-colors">
        <span className="text-sm font-medium text-gray-800">{q}</span>
        <ChevronDown size={16} className={`shrink-0 text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="text-sm text-gray-500 leading-relaxed pb-4 px-4">{a}</p>}
    </div>
  );
}

export default function HelpPage() {
  const [active, setActive] = useState("gift-card");
  const section = SECTIONS.find(s => s.id === active)!;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1280px] mx-auto px-6 py-12">
        {/* Header */}
        <h1 className="text-3xl md:text-4xl font-bold text-black mb-4">
          Help Center | 24×7 Customer Care Support
        </h1>
        <p className="text-gray-500 text-sm leading-relaxed mb-10 max-w-4xl">
          The Off Shift Help Centre lists out various types of issues that you may have encountered so that there can be quick resolution and you can go back to shopping online. You can get more information regarding order tracking, delivery date changes, help with returns and refunds, and much more.
        </p>

        <div className="grid md:grid-cols-[280px_1fr] gap-8">
          {/* Sidebar */}
          <div className="border-2 border-[#222222] rounded-lg bg-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] overflow-hidden self-start sticky top-28">
            <div className="bg-gray-50 px-4 py-3 border-b border-[#d0d0d0]">
              <p className="text-sm font-bold text-black">Type of Issue</p>
            </div>
            <nav>
              {SECTIONS.map(s => (
                <button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  className={`w-full text-left px-4 py-3 text-sm border-b border-gray-100 last:border-0 transition-colors ${
                    active === s.id ? "bg-black text-white font-medium" : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Accordion content */}
          <div>
            <h2 className="text-xl font-bold text-black mb-4">{section.label}</h2>
            <div className="border-2 border-[#222222] rounded-lg bg-white shadow-[0_4px_16px_rgba(0,0,0,0.25)] overflow-hidden">
              {section.items.map(item => (
                <AccordionItem key={item.q} q={item.q} a={item.a} />
              ))}
            </div>
            <div className="mt-8 text-sm text-gray-500">
              Still need help?{" "}
              <Link href="/contact" className="text-black underline font-medium">Contact our support team</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
