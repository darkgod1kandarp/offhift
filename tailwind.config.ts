import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      xs: "480px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        brand: {
          black: "#000000",
          "near-black": "#121212",
          white: "#ffffff",
          gray: "#6b6b6b",
          "light-gray": "#f5f5f5",
          border: "#e5e5e5",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Merriweather", "serif"],
        golos: ["Golos Text", "sans-serif"],
        fraunces: ["Fraunces", "serif"],
      },
      borderRadius: {
        pill: "40px",
        "pill-sm": "20px",
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(to bottom, #533960, #d84970)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        marquee: "marquee 18s linear infinite",
        "fade-up": "fadeUp 0.6s ease forwards",
      },
      maxWidth: {
        nav: "1280px",
      },
    },
  },
  plugins: [],
};
export default config;
