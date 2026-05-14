"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ShoppingCart, X, Menu, Palette, Search } from "lucide-react";
import { useCartStore, useAuthStore } from "@/lib/store";

function OffShiftLogo() {
  return (
    <img
      src="/logo.png"
      alt="Off Shift"
      className="w-[40px] h-[40px] sm:w-[52px] sm:h-[52px] object-contain"
    />
  );
}


export default function Navbar() {
  const totalItems = useCartStore((s) => s.totalItems);
  const user = useAuthStore((s) => s.user);
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
const [scrolled, setScrolled] = useState(false);
  const [navHovered, setNavHovered] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      {/* ── DESKTOP NAVBAR ─── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex justify-center px-4 transition-all duration-300 ${
          scrolled ? "py-2" : "py-[18px]"
        }`}
      >
        {/* Pill — white glow on hover + prominent spotlight from top center */}
        <nav
          className="relative w-full max-w-[1280px] bg-black rounded-2xl sm:rounded-[40px] h-12 sm:h-[76px] flex items-center justify-between px-3 sm:px-6"
          style={{
            boxShadow: navHovered
              ? "0 0 0 1.5px rgba(255,255,255,0.5), 0 0 28px rgba(255,255,255,0.35), 0 0 60px rgba(255,255,255,0.18), 0 4px 32px rgba(0,0,0,0.6)"
              : "0 4px 32px rgba(0,0,0,0.5)",
            transition: "box-shadow 0.25s ease",
          }}
          onMouseEnter={() => setNavHovered(true)}
          onMouseLeave={() => setNavHovered(false)}
        >

          {/* Logo — permanent inline SVG, no expiring Figma URL */}
          <Link href="/" className="relative z-10 flex items-center shrink-0">
            <OffShiftLogo />
          </Link>

          {/* Center Nav Links — Figma: plain text, gap-[26px] */}
          <div className="relative z-10 hidden md:flex items-center gap-[26px]">
            {/* Men */}
            <Link
              href="/men"
              className="group relative inline-block text-white font-['Inter'] font-[400] text-[18px] leading-[21.16px]"
            >
              <span className="relative z-10 transition-opacity duration-200 group-hover:opacity-100">Men</span>
              <span
                className={`pointer-events-none absolute z-0 transition-opacity duration-300 left-1/2 -translate-x-1/2 flex justify-center ${
                  mounted && pathname.startsWith("/men") ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
                style={{ top: "-27.5px" }}
              >
                <span
                  className="absolute top-0 w-[40px] h-[4px] bg-white z-10"
                  style={{ borderRadius: "0 0 12px 12px", boxShadow: "0 2px 12px rgba(255,255,255,1)" }}
                />
                <span
                  className="absolute top-[2px] w-[140px] h-[65px]"
                  style={{
                    background: "radial-gradient(50% 100% at 50% 0%, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.2) 50%, transparent 100%)",
                    filter: "blur(6px)"
                  }}
                />
              </span>
            </Link>

            {/* Women */}
            <Link
              href="/women"
              className="group relative inline-block text-white font-['Inter'] font-[400] text-[18px] leading-[21.16px]"
            >
              <span className="relative z-10 transition-opacity duration-200 group-hover:opacity-100">Women</span>
              <span
                className={`pointer-events-none absolute z-0 transition-opacity duration-300 left-1/2 -translate-x-1/2 flex justify-center ${
                  mounted && pathname.startsWith("/women") ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
                style={{ top: "-27.5px" }}
              >
                <span
                  className="absolute top-0 w-[40px] h-[4px] bg-white z-10"
                  style={{ borderRadius: "0 0 12px 12px", boxShadow: "0 2px 12px rgba(255,255,255,1)" }}
                />
                <span
                  className="absolute top-[2px] w-[140px] h-[65px]"
                  style={{
                    background: "radial-gradient(50% 100% at 50% 0%, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.2) 50%, transparent 100%)",
                    filter: "blur(6px)"
                  }}
                />
              </span>
            </Link>

            {/* About Us */}
            <Link
              href="/about"
              className="group relative inline-block text-white font-['Inter'] font-[400] text-[18px] leading-[21.16px]"
            >
              <span className="relative z-10 transition-opacity duration-200 group-hover:opacity-100">About Us</span>
              <span
                className={`pointer-events-none absolute z-0 transition-opacity duration-300 left-1/2 -translate-x-1/2 flex justify-center ${
                  mounted && pathname.startsWith("/about") ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
                style={{ top: "-27.5px" }}
              >
                <span
                  className="absolute top-0 w-[40px] h-[4px] bg-white z-10"
                  style={{ borderRadius: "0 0 12px 12px", boxShadow: "0 2px 12px rgba(255,255,255,1)" }}
                />
                <span
                  className="absolute top-[2px] w-[140px] h-[65px]"
                  style={{
                    background: "radial-gradient(50% 100% at 50% 0%, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.2) 50%, transparent 100%)",
                    filter: "blur(6px)"
                  }}
                />
              </span>
            </Link>
          </div>

          {/* Right Side Actions — Figma exact width & gap specs */}
          <div className="relative z-10 hidden md:flex items-center gap-[15px]">
            {/* Cart — Figma: w-[34px] h-[32px] */}
            <Link
              href="/cart"
              suppressHydrationWarning
              className="relative bg-white rounded-[6px] w-[34px] h-[32px] flex items-center justify-center
                         transition-all duration-200 hover:bg-gray-100 shrink-0
                         hover:shadow-[0_0_12px_rgba(255,255,255,0.4)]"
            >
              <ShoppingCart size={16} className="text-black" />
              {mounted && totalItems() > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[9px] font-bold w-[16px] h-[16px] rounded-full flex items-center justify-center leading-none border border-white/20">
                  {totalItems()}
                </span>
              )}
            </Link>



            {/* Search — Figma: w-[89px] h-[32px] */}
            <button
               onClick={() => setSearchOpen(true)}
              className="bg-white rounded-[6px] w-[89px] h-[32px] flex items-center justify-center gap-[6px]
                         transition-all duration-200 hover:bg-gray-100 shrink-0
                         hover:shadow-[0_0_12px_rgba(255,255,255,0.4)]"
            >
              <Search size={14} className="text-black shrink-0" />
              <span className="text-black font-['Inter'] font-[400] text-[13px] leading-[21.16px]">Search</span>
            </button>

            {/* My Account — Figma: w-[101px] h-[32px] */}
            <Link
              href={mounted && user ? "/account" : "/login"}
              className="bg-white rounded-[6px] w-[101px] h-[32px] flex items-center justify-center
                         transition-all duration-200 hover:bg-gray-100 shrink-0
                         hover:shadow-[0_0_12px_rgba(255,255,255,0.4)]"
            >
              <span className="text-black font-['Inter'] font-[400] text-[14px] leading-[21.16px] whitespace-nowrap">
                {mounted && user ? user.name.split(" ")[0] : "My Account"}
              </span>
            </Link>
          </div>



          {/* Mobile: hamburger + cart */}
          <div className="relative z-10 flex md:hidden items-center gap-4">
            <Link href="/cart" suppressHydrationWarning className="relative text-white p-1">
              <ShoppingCart size={16} />
              {mounted && totalItems() > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-white text-black text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center leading-none">
                  {totalItems()}
                </span>
              )}
            </Link>
            <button onClick={() => setMobileOpen(true)} className="text-white p-1">
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </header>



      {/* ── SEARCH OVERLAY ── */}
      {searchOpen && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex items-start justify-center pt-28 px-4">
          <div className="w-full max-w-2xl">
            <div className="flex items-center gap-4 bg-white rounded-[40px] px-6 py-4">
              <Search size={20} className="text-gray-400 shrink-0" />
              <input
                autoFocus
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && searchVal.trim()) {
                    window.location.href = `/products?search=${encodeURIComponent(searchVal)}`;
                    setSearchOpen(false);
                  }
                }}
                placeholder="Search for products…"
                className="flex-1 text-lg outline-none bg-transparent text-black placeholder-gray-400"
              />
              <button onClick={() => setSearchOpen(false)}>
                <X size={20} className="text-gray-400 hover:text-black" />
              </button>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 justify-center">
              {["T-Shirts", "Joggers", "Dresses", "Street Wear", "Vacation"].map((t) => (
                <Link
                  key={t}
                  href={`/products?search=${t}`}
                  onClick={() => setSearchOpen(false)}
                  className="bg-white/10 text-white text-sm rounded-full px-4 py-2 hover:bg-white/20 transition-colors"
                >
                  {t}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── MOBILE DRAWER ── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col">
          <div className="flex justify-between items-center px-6 py-4 border-b border-white/10">
            <Link href="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2">
              <OffShiftLogo />
            </Link>
            <button onClick={() => setMobileOpen(false)}>
              <X size={24} className="text-white" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-1">
            {[
              { label: "Home", href: "/" },
              { label: "Men", href: "/men" },
              { label: "Women", href: "/women" },
              { label: "About Us", href: "/about" },
              { label: "Contact", href: "/contact" },
              { label: mounted && user ? user.name.split(" ")[0] : "My Account", href: mounted && user ? "/account" : "/login" },
              { label: "My Orders", href: "/orders" },
              { label: "Gift Voucher", href: "/gift-voucher" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-white text-base font-light py-2.5 border-b border-white/10 hover:opacity-70 transition-opacity"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Spacer */}
      <div className="h-16 sm:h-[112px]" />
    </>
  );
}
