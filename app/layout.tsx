import type { Metadata, Viewport } from "next";
import "./globals.css";
import ConditionalNavbar from "@/components/ConditionalNavbar";
import ConditionalFooter from "@/components/ConditionalFooter";
import AppInit from "@/components/AppInit";

export const metadata: Metadata = {
  title: {
    default: "Off Shift — Fashion for Every Mood",
    template: "%s | Off Shift",
  },
  description:
    "Shop the latest in men's and women's fashion — casual, street wear, vacation, and daily wear. Off Shift brings trend-forward styles at honest prices.",
  keywords: ["fashion", "clothing", "men", "women", "streetwear", "casual wear", "vacation wear", "India"],
  authors: [{ name: "Off Shift" }],
  openGraph: {
    title: "Off Shift — Fashion for Every Mood",
    description: "Premium responsibly crafted fashion. Off Shift. Always On.",
    type: "website",
    locale: "en_IN",
  },
  themeColor: "#000000",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased">
        <AppInit />
        <ConditionalNavbar />
        <main className="flex-1">{children}</main>
        <ConditionalFooter />
      </body>
    </html>
  );
}
