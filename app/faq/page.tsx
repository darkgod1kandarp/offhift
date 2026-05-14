"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

const FAQ_SECTIONS = [
  {
    title: "Product Information",
    items: [
      { q: "How do I know which size to pick?", a: "Check our Size Guide on each product page. We recommend measuring your chest, waist, and hips and comparing with the chart. When in doubt, go one size up." },
      { q: "Are your products true to size?", a: "Most of our products are true to size. The product description specifies if a style runs smaller or larger than usual." },
      { q: "What materials are used?", a: "We use a mix of 100% cotton, cotton blends, linen, and sustainable fabrics. The exact material composition is listed in each product's description." },
      { q: "How should I care for my Off Shift clothes?", a: "We recommend machine washing on a gentle cycle with cold water and tumble drying on low. Always check the care label inside the garment." },
    ],
  },
  {
    title: "Orders & Payments",
    items: [
      { q: "What payment methods do you accept?", a: "We accept UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, Net Banking, and Cash on Delivery." },
      { q: "Can I modify or cancel my order?", a: "Orders can be modified or cancelled within 1 hour of placing. Contact our support team immediately via chat or email." },
      { q: "Is my payment information secure?", a: "Yes. We use industry-standard SSL encryption. We never store card information on our servers." },
      { q: "When will I be charged?", a: "You are charged at the time of order placement. For COD orders, you pay upon delivery." },
    ],
  },
  {
    title: "Shipping & Delivery",
    items: [
      { q: "How long does delivery take?", a: "Standard delivery takes 5–7 business days. Express delivery (2–3 days) is available in select cities for an extra charge." },
      { q: "Is there free delivery?", a: "Yes! Orders above ₹999 qualify for free standard delivery." },
      { q: "How do I track my order?", a: "Once your order is shipped, you'll receive a tracking link via email and SMS. You can also track orders from your account dashboard." },
      { q: "Do you deliver to all pin codes?", a: "We deliver to 25,000+ pin codes across India. Enter your pincode at checkout to verify availability." },
    ],
  },
  {
    title: "Returns & Refunds",
    items: [
      { q: "What is the return policy?", a: "We offer a 7-day easy return policy from the date of delivery. Items must be unused, unwashed, and in original packaging with tags attached." },
      { q: "How do I initiate a return?", a: "Go to My Orders → select the item → click 'Return'. Our pick-up partner will collect within 2–3 business days." },
      { q: "When will I get my refund?", a: "Refunds are processed within 5–7 business days after the returned item is received and inspected." },
      { q: "Can I exchange for a different size?", a: "Yes! Exchanges for different sizes are free of charge within 7 days. Simply initiate a return and place a new order." },
    ],
  },
  {
    title: "Account & Security",
    items: [
      { q: "How do I create an account?", a: "Click 'My Account' and enter your name, email, and mobile number. Verify with OTP to complete registration." },
      { q: "I forgot my password — what do I do?", a: "We use OTP-based login, so there's no password to forget. Simply enter your registered mobile number to receive an OTP." },
    ],
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-100">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-5 text-left gap-4">
        <span className={`text-sm font-medium transition-colors ${open ? "text-black" : "text-gray-700"}`}>{q}</span>
        <ChevronDown size={18} className={`shrink-0 text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="text-sm text-gray-500 leading-relaxed pb-5 pr-8">{a}</p>}
    </div>
  );
}

export default function FAQPage() {
  const [activeSection, setActiveSection] = useState(FAQ_SECTIONS[0].title);
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1280px] mx-auto px-6 py-16">
        <h1 className="text-3xl md:text-4xl font-bold text-black mb-3" style={{ fontFamily: "Merriweather, serif" }}>
          Frequently Asked Questions
        </h1>
        <p className="text-gray-400 mb-12">
          Can't find your answer?{" "}
          <Link href="/contact" className="text-black underline font-medium">Contact us</Link>
        </p>

        <div className="grid md:grid-cols-4 gap-10">
          {/* Sidebar nav */}
          <div className="md:col-span-1">
            <nav className="sticky top-28 space-y-1">
              {FAQ_SECTIONS.map((s) => (
                <button
                  key={s.title}
                  onClick={() => setActiveSection(s.title)}
                  className={`w-full text-left px-4 py-3 rounded-sm text-sm font-medium transition-colors ${
                    activeSection === s.title ? "bg-black text-white" : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {s.title}
                </button>
              ))}
            </nav>
          </div>

          {/* FAQ content */}
          <div className="md:col-span-3">
            {FAQ_SECTIONS.filter((s) => s.title === activeSection).map((section) => (
              <div key={section.title}>
                <h2 className="text-xl font-bold text-black mb-6">{section.title}</h2>
                {section.items.map((item) => (
                  <FAQItem key={item.q} q={item.q} a={item.a} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
