"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const sections = [
  {
    title: "Product Information?",
    content:
      "All product descriptions, images, and prices are subject to change. We make every effort to display colours accurately but cannot guarantee your device's display will be accurate. Sizes may vary slightly.",
  },
  {
    title: "Orders & Payments?",
    content:
      "By placing an order, you agree to pay the listed price plus applicable taxes and delivery charges. We reserve the right to cancel orders for any reason, including pricing errors. You will be notified and fully refunded if an order is cancelled.",
  },
  {
    title: "Shipping & Delivery?",
    content:
      "Delivery times are estimates and may vary due to courier delays, weather, or other factors outside our control. Off Shift is not liable for delays caused by third-party logistics partners.",
  },
  {
    title: "Cancellation Policy?",
    content:
      "Orders can be cancelled within 1 hour of placement. After this window, cancellation may not be possible as the order enters processing. Contact support immediately for urgent cancellations.",
  },
  {
    title: "Returns & Refunds?",
    content:
      "We offer a 7-day return window from the date of delivery. Products must be unused, unwashed, and in original packaging with tags attached. Refunds are processed within 5–7 business days after inspection.",
  },
  {
    title: "Account & Security?",
    content:
      "You are responsible for maintaining the confidentiality of your account. Off Shift is not liable for any loss or damage arising from unauthorized use of your account.",
  },
  {
    title: "Intellectual Property?",
    content:
      "All content on the Off Shift website, including logos, designs, images, and text, is the exclusive intellectual property of Off Shift and may not be used without prior written consent.",
  },
  {
    title: "Limitation of Liability?",
    content:
      "To the maximum extent permitted by law, Off Shift's total liability shall not exceed the amount paid for the relevant product. We are not liable for indirect, incidental, or consequential damages.",
  },
  {
    title: "Changes to Terms?",
    content:
      "Off Shift reserves the right to update these Terms at any time. Continued use of the site after changes constitutes acceptance of the new Terms. We will notify registered users of material changes.",
  },
];

export default function TermsPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1a1a1a" }}>
      <div className="max-w-[680px] mx-auto px-4 pt-28 pb-20">
        <h1
          className="mb-6"
          style={{ fontSize: "22px", fontWeight: 400, letterSpacing: "0.01em", color: "#ffffff" }}
        >
          Term and condition
        </h1>

        <div className="flex flex-col" style={{ gap: "6px" }}>
          {sections.map((s, i) => (
            <div
              key={s.title}
              className="rounded-md overflow-hidden"
              style={{ backgroundColor: "#3a3a3a" }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-4 py-3.5 text-left"
              >
                <span style={{ fontSize: "14px", fontWeight: 400, color: "#ffffff" }}>
                  {s.title}
                </span>
                <ChevronDown
                  size={18}
                  className="shrink-0 transition-transform duration-200"
                  style={{
                    color: "#ffffff",
                    transform: open === i ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                />
              </button>

              {open === i && (
                <div className="px-4 pb-4">
                  <p
                    className="leading-relaxed"
                    style={{ fontSize: "13px", color: "rgba(255,255,255,0.65)" }}
                  >
                    {s.content}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
