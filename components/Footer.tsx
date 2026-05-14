import Link from "next/link";

const cols = [
  {
    title: "ABOUT",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "OFF SHIFT Story", href: "/about#story" },
    ],
  },
  {
    title: "HELP",
    links: [
      { label: "Payments", href: "/checkout/payment" },
      { label: "Shipping", href: "/shipping" },
      { label: "Cancellations & Return", href: "/returns" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "CONSUMER POLICY",
    links: [
      { label: "Cancellation & Return", href: "/returns" },
      { label: "Term of Use", href: "/terms" },
      { label: "Security", href: "/privacy#security" },
      { label: "Privacy", href: "/privacy" },
      { label: "Site map", href: "/" },
    ],
  },
  {
    title: "PAGES",
    links: [
      { label: "Men", href: "/men" },
      { label: "Women", href: "/women" },
    ],
  },
  {
    title: "CATEGORY",
    links: [
      { label: "Daily Wear", href: "/daily-wear" },
      { label: "Street Wear", href: "/street-wear" },
      { label: "Vacation Wear", href: "/vacation-wear" },
      { label: "Casual Wear", href: "/casual-wear" },
    ],
  },
  {
    title: "MAIL US",
    links: [],
  },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white overflow-hidden">

      {/* ── Top: logo + columns ── */}
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-10">
        <div className="flex flex-col md:flex-row gap-8 md:gap-10 lg:gap-16 items-start">

          {/* Logo block */}
          <div className="shrink-0">
            <img src="/logo.png" alt="Off Shift" className="w-[66px] h-[66px] object-contain" />
            <p
              className="mt-2 font-bold text-white leading-none"
              style={{ fontSize: "26px", letterSpacing: "0.01em" }}
            >
              OFF SHIFT
            </p>
          </div>

          {/* Sitemap columns */}
          <div className="grid grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8 flex-1 w-full">
            {cols.map((col) => (
              <div key={col.title}>
                <p
                  className="font-extrabold text-white uppercase mb-3"
                  style={{ fontSize: "12px", letterSpacing: "0.12em" }}
                >
                  {col.title}
                </p>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="block text-white/70 hover:text-white transition-colors"
                        style={{ fontSize: "13px", lineHeight: "1.85", letterSpacing: "0.02em" }}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                {col.title === "MAIL US" && (
                  <div className="mt-8">
                    <p
                      className="font-extrabold text-white uppercase mb-3"
                      style={{ fontSize: "12px", letterSpacing: "0.12em" }}
                    >
                      Social Media
                    </p>
                    {["Instagram", "X (Twitter)", "LinkedIn"].map((s) => (
                      <a
                        key={s}
                        href="#"
                        className="block text-white/70 hover:text-white transition-colors"
                        style={{ fontSize: "13px", lineHeight: "1.85", letterSpacing: "0.02em" }}
                      >
                        {s}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Giant wordmark — shows ~65% from top, letters bleed off sides ── */}
      <div
        className="bg-black overflow-hidden"
        style={{ height: "clamp(50px, calc(18.9vw - 18.3px), 184px)" }}
      >
        <p
          className="select-none whitespace-nowrap leading-none text-center text-white"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(65px, calc(23.94vw - 24.8px), 250px)",
            letterSpacing: "0.06em",
            transform: "scaleX(1.08)",
            transformOrigin: "center top",
          }}
        >
          OFF SHIFT
        </p>
      </div>

      {/* ── Copyright bar ── */}
      <div className="bg-white h-[38px] flex items-center justify-center gap-1">
        <span style={{ fontSize: "12px", fontWeight: 500, color: "#000", letterSpacing: "0.04em" }}>
          © 2025, Off Shift
        </span>
        <span className="text-black/30 mx-2">·</span>
        <span style={{ fontSize: "12px", color: "rgba(0,0,0,0.55)", letterSpacing: "0.04em" }}>
          Powered By Boomhegi Studio
        </span>
      </div>

    </footer>
  );
}
