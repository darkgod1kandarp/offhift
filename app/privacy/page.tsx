import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy Policy — Off Shift" };

const sections = [
  { title: "Introduction", content: "Off Shift ('we', 'us', or 'our') is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you visit offshift.in." },
  { title: "Information We Collect", content: "We collect personal details you provide (name, email, phone, address), order information, payment data (processed securely — we never store card numbers), browsing and device data, and cookies and analytics information." },
  { title: "How We Use Your Information", content: "We use your information to process and fulfil orders, send order confirmations and updates, improve our website and products, send promotional communications (with consent), prevent fraud and ensure security, and comply with legal obligations." },
  { title: "Cookies & Tracking", content: "We use essential cookies for site functionality, analytics cookies to understand usage patterns, and marketing cookies for targeted advertising. You can manage cookies through your browser settings." },
  { title: "Sharing of Information", content: "We share your data with delivery partners to fulfil orders, payment gateways for transaction processing, marketing and analytics platforms (with your consent), and legal authorities when required by law." },
  { title: "Data Security", content: "We use SSL/TLS encryption, secure payment processing via PCI-DSS-compliant partners, regular security audits, and restricted access controls to protect your data." },
  { title: "Your Rights", content: "You have the right to access your personal data, request correction or deletion, opt out of marketing communications, and withdraw consent at any time. Contact us at privacy@offshift.in." },
  { title: "Data Retention", content: "We retain your personal data for as long as necessary to provide services and comply with legal obligations. Order data is typically retained for 7 years for tax and legal purposes." },
  { title: "Third-Party Links", content: "Our site may contain links to third-party websites. We are not responsible for the privacy practices of those sites. Please review their privacy policies independently." },
  { title: "Changes to This Policy", content: "We may update this Privacy Policy periodically. We will notify you of significant changes via email or a prominent notice on our site. Your continued use constitutes acceptance." },
  { title: "Contact Us", content: "For privacy-related queries, contact our Data Protection Officer at privacy@offshift.in or write to us at Off Shift HQ, Mumbai, Maharashtra 400001." },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[900px] mx-auto px-6 py-16">
        <h1 className="text-3xl md:text-4xl font-bold text-black mb-2" style={{ fontFamily: "Merriweather, serif" }}>Privacy Policy</h1>
        <p className="text-gray-400 text-sm mb-10">Last updated: April 2025</p>

        <div className="grid md:grid-cols-4 gap-10">
          <nav className="md:col-span-1 hidden md:block">
            <div className="sticky top-28 space-y-1">
              {sections.map((s) => (
                <a key={s.title} href={`#${s.title.replace(/[\s&]/g, "-").toLowerCase()}`} className="block text-xs text-gray-500 hover:text-black py-1.5 transition-colors">
                  {s.title}
                </a>
              ))}
            </div>
          </nav>
          <div className="md:col-span-3 space-y-10">
            {sections.map((s) => (
              <section key={s.title} id={s.title.replace(/[\s&]/g, "-").toLowerCase()}>
                <h2 className="text-base font-bold text-black mb-3 border-b border-gray-100 pb-2">{s.title}</h2>
                <p className="text-sm text-gray-600 leading-relaxed">{s.content}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
