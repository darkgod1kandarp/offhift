"use client";

import { useState } from "react";

const SLIDES = [
  {
    id: "story",
    heading: "Our Story",
    watermark: "OUR STORY",
    bg: "/images/about.jpg",
    bgPosition: "center 30%",
    body: "OFF SHIFT is more than clothing — it's a feeling of freedom. Founded by Himashi Patel, whose journey began in a village, grew in Ahmedabad, and evolved in Toronto, the brand was shaped by discipline, passion, and a love for fashion from the very start.",
  },
  {
    id: "mission",
    heading: "Mission",
    watermark: "MISSION",
    bg: "/images/about-mission.jpg",
    bgPosition: "65% center",
    body: "At OFF SHIFT, our mission is to empower individuality through premium, responsibly crafted fashion. We create high-quality apparel that blends modern luxury, ethical practices, and meaningful impact — designed to inspire confidence in every moment.",
  },
  {
    id: "about",
    heading: "About Us",
    watermark: "ABOUT US",
    bg: "/images/about-vision.jpg",
    bgPosition: "35% center",
    body: "From a design-led foundation to a refined finish, OFF SHIFT creates collections that feel modern, considered, and easy to wear. We focus on quality, comfort, and versatility so every piece becomes part of a wardrobe with purpose.",
  },
];

export default function AboutPage() {
  const [active, setActive] = useState(0);

  return (
    <div
      className="relative -mt-16 sm:-mt-[112px] overflow-hidden bg-black"
      style={{ height: "100svh", minHeight: 500 }}
    >
      {SLIDES.map((slide, i) => (
        <section
          key={slide.id}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{
            opacity: i === active ? 1 : 0,
            pointerEvents: i === active ? "auto" : "none",
          }}
        >
          {/* Background image — fully inline to guarantee cover+position apply */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url('${slide.bg}')`,
              backgroundSize: "cover",
              backgroundPosition: slide.bgPosition,
              backgroundRepeat: "no-repeat",
            }}
          />

          {/* Mobile overlay */}
          <div
            className="absolute inset-0 md:hidden"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.72) 32%, rgba(0,0,0,0.18) 58%, rgba(0,0,0,0.60) 100%)",
            }}
          />

          {/* Desktop overlay */}
          <div
            className="absolute inset-0 hidden md:block"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.62) 28%, rgba(0,0,0,0.30) 54%, rgba(0,0,0,0.12) 75%, rgba(0,0,0,0.06) 100%), linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.10) 35%, rgba(0,0,0,0.58) 100%)",
            }}
          />

          {/* Text content */}
          <div
            className="absolute inset-0 flex items-start pt-24 sm:pt-28 lg:pt-[200px]"
            style={{
              paddingLeft: "clamp(28px, 7.6vw, 110px)",
              paddingRight: "clamp(56px, 10vw, 140px)",
            }}
          >
            <div className="text-white w-full lg:max-w-[720px]">
              <h1
                className="mb-3 sm:mb-4"
                style={{
                  fontFamily: "Merriweather, serif",
                  fontSize: "clamp(22px, 2.4vw, 36px)",
                  fontWeight: 700,
                  lineHeight: 1.096,
                  letterSpacing: "0.02em",
                }}
              >
                {slide.heading}
              </h1>

              <p
                className="text-white/90"
                style={{
                  fontFamily: "Fraunces, serif",
                  fontSize: "clamp(13px, 1.1vw, 18px)",
                  lineHeight: 1.47,
                  letterSpacing: "0.02em",
                  fontVariationSettings: "'SOFT' 0, 'WONK' 1",
                }}
              >
                {slide.body}
              </p>
            </div>
          </div>

          {/* Watermark */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden">
            <div style={{ transform: "translateY(18%)" }}>
              <svg
                viewBox="0 0 1000 132"
                preserveAspectRatio="none"
                className="block w-full"
                style={{ height: "clamp(80px, 18.3vw, 300px)", overflow: "visible" }}
              >
                <text
                  x="0"
                  y="114"
                  textLength="1000"
                  lengthAdjust="spacingAndGlyphs"
                  fill="white"
                  style={{
                    fontFamily: "Merriweather, serif",
                    fontSize: 128,
                    fontWeight: 400,
                    letterSpacing: "0",
                  }}
                >
                  {slide.watermark}
                </text>
              </svg>
            </div>
          </div>
        </section>
      ))}

      {/* Navigation dots */}
      <div className="absolute right-5 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-[18px] sm:right-[58px]">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            onClick={() => setActive(i)}
            aria-label={`Go to ${slide.heading}`}
            className="rounded-full border border-white/90 transition-colors"
            style={{
              width: 16,
              height: 16,
              backgroundColor: i === active ? "#ffffff" : "transparent",
            }}
          />
        ))}
      </div>
    </div>
  );
}
