"use client";
import Link from "next/link";
import Image from "next/image";

/* ─── Local assets (downloaded from Figma) ───────────────────────────────── */
const POLO_IMG = "/images/polo.jpg";
const OVERSIZED_IMG = "/images/oversized.jpg";
const CARD_SHAPE_A_BG = "/images/card-shape-a-bg.svg";
const CARD_SHAPE_A_FG = "/images/card-shape-a-fg.png";
const CARD_SHAPE_B_BG = "/images/card-shape-b-bg.svg";
const CARD_SHAPE_B_FG = "/images/card-shape-b-fg.png";
const ABOUT_IMG = "/images/about.jpg";
const INSTA_1 = "/images/insta-1.jpg";
const INSTA_2 = "/images/insta-2.jpg";
const INSTA_3 = "/images/insta-3.jpg";
const VIDEO_ICON = "/images/video-icon.svg";

/* ─── Design tokens ──────────────────────────────────────────────────────── */
const serif = { fontFamily: "Merriweather, Georgia, serif" } as const;

/* ─── Carousel card data ─────────────────────────────────────────────────── */
type CardData = {
  href: string;
  gradient: string;
  alt: string;
  isVector?: boolean;
  bgSrc?: string;
  fgSrc?: string;
  src?: string;
  objPos?: string;
};

const CARDS: CardData[] = [
  {
    href: "/men/t-shirts",
    gradient: "#1c1c1c",
    alt: "Off Shift Graphic Tee",
    isVector: true,
    bgSrc: CARD_SHAPE_A_BG,
    fgSrc: CARD_SHAPE_A_FG,
  },
  {
    href: "/men",
    gradient: "linear-gradient(to bottom, #ffffff, #cccccc)",
    alt: "Off Shift Oversized Tee",
    src: OVERSIZED_IMG,
    objPos: "20% top",
  },
  {
    href: "/men/t-shirts",
    gradient: "linear-gradient(to bottom, #533960, #d84970)",
    alt: "Off Shift Polo",
    src: POLO_IMG,
    objPos: "20% top",
  },
  {
    href: "/men",
    gradient: "#1c1c1c",
    alt: "Off Shift Hoodie",
    isVector: true,
    bgSrc: CARD_SHAPE_B_BG,
    fgSrc: CARD_SHAPE_B_FG,
  },
  {
    href: "/men/t-shirts",
    gradient: "linear-gradient(to bottom, #533960, #d84970)",
    alt: "Off Shift Polo — front",
    src: POLO_IMG,
    objPos: "80% top",
  },
  // Loop cloned to guarantee track scrolling on 1080p+ screens
  {
    href: "/men/t-shirts",
    gradient: "#1c1c1c",
    alt: "Off Shift Graphic Tee",
    isVector: true,
    bgSrc: CARD_SHAPE_A_BG,
    fgSrc: CARD_SHAPE_A_FG,
  },
  {
    href: "/men",
    gradient: "linear-gradient(to bottom, #ffffff, #cccccc)",
    alt: "Off Shift Oversized Tee",
    src: OVERSIZED_IMG,
    objPos: "20% top",
  },
  {
    href: "/men/t-shirts",
    gradient: "linear-gradient(to bottom, #533960, #d84970)",
    alt: "Off Shift Polo",
    src: POLO_IMG,
    objPos: "20% top",
  },
  {
    href: "/men",
    gradient: "#1c1c1c",
    alt: "Off Shift Hoodie",
    isVector: true,
    bgSrc: CARD_SHAPE_B_BG,
    fgSrc: CARD_SHAPE_B_FG,
  },
  {
    href: "/men/t-shirts",
    gradient: "linear-gradient(to bottom, #533960, #d84970)",
    alt: "Off Shift Polo — front",
    src: POLO_IMG,
    objPos: "80% top",
  },
];

const GAP = 20; // px gap between cards

/* ══════════════════════════════════════════════════════════════════════════ */
/*  Static peek carousel — all 5 cards visible, outer two bleed off edges    */
/* ══════════════════════════════════════════════════════════════════════════ */
function ProductCarousel() {
  return (
    <div className="w-full overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4">
      <div
        className="flex w-max gap-5 px-4 sm:px-6"
      >
        {CARDS.map((card, i) => (
          <Link
            key={i}
            href={card.href}
            className="group relative flex-shrink-0 rounded-[22px] overflow-hidden snap-center"
            style={{
              width: "clamp(240px, 38vw, 300px)",
              aspectRatio: "3/4",
              background: card.gradient,
            }}
          >
            {card.isVector ? (
              <>
                <img src={card.bgSrc} alt="" className="absolute inset-0 w-full h-full object-cover" />
                <img src={card.fgSrc} alt="" className="absolute inset-0 w-full h-full object-cover" />
              </>
            ) : (
              <Image
                src={card.src!}
                alt={card.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                style={{ objectPosition: card.objPos ?? "center top" }}
                unoptimized
              />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ─── Style filters ──────────────────────────────────────────────────────── */
const styleFilters = [
  { label: "Best Selling", href: "/products?filter=bestseller" },
  { label: "Top Product", href: "/products?filter=top" },
  { label: "Almost Sold Out", href: "/products?filter=soldout" },
  { label: "Daily Wear", href: "/products?style=daily" },
  { label: "Street Wear", href: "/products?style=street" },
  { label: "Vacation Wear", href: "/products?style=vacation" },
  { label: "Casual Wear", href: "/products?style=casual" },
];

/* ══════════════════════════════════════════════════════════════════════════ */
/*  Page                                                                      */
/* ══════════════════════════════════════════════════════════════════════════ */
export default function HomePage() {
  return (
    <div>

      {/* ── HERO — white, full-height, centered video play icon ── */}
      <section
        className="bg-white flex items-center justify-center"
        style={{ height: "clamp(240px, 60vh, calc(100vh - 112px))" }}
      >
        <button
          className="opacity-25 hover:opacity-60 transition-opacity duration-300"
          aria-label="Watch lookbook"
        >
          <Image
            src={VIDEO_ICON}
            alt="Play lookbook video"
            width={69}
            height={69}
            unoptimized
          />
        </button>
      </section>

      {/* ── TOP PRODUCTS — auto-rotating peek carousel ── */}
      <section className="bg-black pt-8 sm:pt-20 pb-6 sm:pb-10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 mb-6 sm:mb-12">
          <h2
            className="text-white text-center"
            style={{ ...serif, fontSize: "clamp(22px, 5vw, 57px)", fontWeight: 400 }}
          >
            Top Products
          </h2>
        </div>

        <ProductCarousel />
      </section>

      {/* ── Explore Collection button ── */}
      <section className="bg-black pt-4 sm:pt-6 pb-10 sm:pb-20 flex justify-center px-6">
        <Link
          href="/products"
          className="bg-white text-black rounded-[9px] sm:rounded-[12px] inline-flex w-fit max-w-full items-center justify-center
                     gap-1.5 px-4 sm:px-8 h-10 sm:h-[60px] text-[13px] sm:text-[20px] leading-none whitespace-nowrap
                     hover:bg-gray-100 active:scale-[0.98] transition-all"
          style={serif}
        >
          Explore Collection
          <span className="text-[12px] sm:text-[16px]">↗</span>
        </Link>
      </section>

      {/* ── EXPLORE BY CATEGORY ── */}
      <section className="bg-white py-8 sm:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-10">
          {/* Desktop: title left + 3+4 pill rows */}
          <div className="hidden lg:grid lg:items-center gap-10 lg:grid-cols-[auto_1fr]">
            <h2
              className="text-[#121212] whitespace-nowrap"
              style={{
                fontFamily: "'Georgia', 'Playfair Display', serif",
                fontSize: "clamp(22px, 4vw, 60px)",
                fontWeight: 400,
                lineHeight: 1.12,
                letterSpacing: "-0.01em",
              }}
            >
              Explore by Category
            </h2>
            <div className="flex flex-col gap-3 w-full">
              {[styleFilters.slice(0, 3), styleFilters.slice(3)].map((row, i) => (
                <div key={i} className="flex gap-3 justify-center">
                  {row.map((f) => (
                    <Link
                      key={f.label} href={f.href}
                      className="flex min-h-[46px] items-center justify-center border border-black
                                 text-black rounded-full px-6 py-3
                                 text-[18px] text-center hover:bg-black hover:text-white
                                 transition-colors whitespace-nowrap"
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {f.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile/Tablet: title centered top + auto-fit grid */}
          <div className="flex lg:hidden flex-col items-center gap-5">
            <h2
              className="text-[#121212] text-center"
              style={{
                fontFamily: "'Georgia', 'Playfair Display', serif",
                fontSize: "clamp(22px, 6vw, 36px)",
                fontWeight: 400,
                lineHeight: 1.12,
                letterSpacing: "-0.01em",
              }}
            >
              Explore by Category
            </h2>
            <div className="grid gap-2.5 w-full" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))" }}>
              {styleFilters.map((f) => (
                <Link
                  key={f.label} href={f.href}
                  className="flex min-h-[44px] items-center justify-center border border-black
                             text-black rounded-full px-3 py-2
                             text-[13px] text-center hover:bg-black hover:text-white
                             transition-colors"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  {f.label}
                </Link>
              ))}
            </div>
          </div>


        </div>
      </section>

      {/* ── MARQUEE ── */}
      <section className="bg-white border-y border-gray-100 overflow-hidden py-3 sm:py-6">
        <div className="marquee-track select-none">
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className="text-[#121212] whitespace-nowrap px-4 sm:px-8"
              style={{ ...serif, fontSize: "clamp(18px, 4vw, 44px)", fontWeight: 400 }}
            >
              Off Shift. Always On.
            </span>
          ))}
        </div>
      </section>

      {/* ── ABOUT US ── */}
      <section className="bg-black py-10 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-6 sm:gap-12 items-center">

          <div className="relative rounded-[20px] overflow-hidden shadow-2xl bg-white/5" style={{ height: "clamp(200px, 50vw, 335px)" }}>
            <Image src={ABOUT_IMG} alt="About Off Shift" fill className="object-cover" unoptimized />
          </div>

          <div>
            <h2
              className="text-white mb-6"
              style={{ ...serif, fontSize: "clamp(28px, 4vw, 55px)", fontWeight: 400 }}
            >
              About Us
            </h2>
            <p
              className="text-white/80 mb-6 sm:mb-8"
              style={{ fontFamily: "Fraunces, Georgia, serif", fontSize: "clamp(13px, 3.5vw, 18px)", lineHeight: 1.79, letterSpacing: "0.4px" }}
            >
              At OFF SHIFT, our mission is to empower individuality through
              premium, responsibly crafted fashion.{" "}
              We create high-quality apparel that blends modern luxury, ethical
              practices, and meaningful impact — designed to inspire confidence
              in every moment.
            </p>
            <Link
              href="/about"
              className="inline-flex w-fit max-w-full items-center justify-center bg-white text-[#121212]
                         rounded-[10px] sm:rounded-[13px] px-4 sm:px-8 h-10 sm:h-[56px]
                         text-[13px] sm:text-[23px] leading-none whitespace-nowrap
                         hover:bg-gray-100 active:scale-[0.98] transition-all"
              style={serif}
            >
              View About Us
            </Link>
          </div>

        </div>
      </section>

      {/* ── INSTAGRAM ── */}
      <section className="bg-black pt-6 sm:pt-8 pb-4 sm:pb-6">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <h2
            className="text-white text-center mb-4 sm:mb-8"
            style={{ ...serif, fontSize: "clamp(20px, 5vw, 48px)", fontWeight: 400 }}
          >
            Instagram
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
            {[INSTA_1, INSTA_2, INSTA_3].map((src, i) => (
              <a
                key={i}
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="group relative aspect-square rounded-[5px] overflow-hidden bg-white/10"
              >
                <Image
                  src={src}
                  alt={`Instagram post ${i + 1}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  unoptimized
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium tracking-wide">
                    @offshift
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
