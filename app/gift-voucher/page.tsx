"use client";
import { useState } from "react";
import { Gift, Check } from "lucide-react";

export default function GiftVoucherPage() {
  const [form, setForm] = useState({ recipientName: "", recipientEmail: "", senderName: "", amount: "500", message: "" });
  const [sent, setSent] = useState(false);

  const AMOUNTS = ["250", "500", "1000", "2000", "5000"];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[900px] mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-5">
            <Gift size={28} className="text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-black mb-3" style={{ fontFamily: "Merriweather, serif" }}>
            Gift Vouchers
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Give the gift of style. Off Shift Gift Vouchers can be used on any purchase and never expire.
          </p>
        </div>

        {sent ? (
          <div className="flex flex-col items-center gap-5 py-16">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <Check size={36} className="text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-black">Voucher Sent!</h2>
            <p className="text-gray-400 text-center max-w-xs">
              Your gift voucher of ₹{form.amount} has been sent to {form.recipientEmail}.
            </p>
            <button onClick={() => setSent(false)} className="bg-black text-white px-8 py-3 rounded-sm font-semibold text-sm">
              Send Another
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-12">
            {/* Form */}
            <div className="space-y-5">
              <h2 className="text-lg font-bold text-black">Send a Gift Voucher</h2>

              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1 block">Recipient Name</label>
                <input type="text" placeholder="Friend's name" value={form.recipientName} onChange={(e) => setForm({ ...form, recipientName: e.target.value })} className="w-full border-2 border-[#222222] rounded-sm px-4 py-3 text-sm outline-none focus:border-black transition-colors" />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1 block">Recipient Email</label>
                <input type="email" placeholder="friend@email.com" value={form.recipientEmail} onChange={(e) => setForm({ ...form, recipientEmail: e.target.value })} className="w-full border-2 border-[#222222] rounded-sm px-4 py-3 text-sm outline-none focus:border-black transition-colors" />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1 block">Your Name</label>
                <input type="text" placeholder="Your name" value={form.senderName} onChange={(e) => setForm({ ...form, senderName: e.target.value })} className="w-full border-2 border-[#222222] rounded-sm px-4 py-3 text-sm outline-none focus:border-black transition-colors" />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2 block">Voucher Amount</label>
                <div className="flex flex-wrap gap-2">
                  {AMOUNTS.map((amt) => (
                    <button key={amt} onClick={() => setForm({ ...form, amount: amt })} className={`px-5 py-2.5 border rounded-sm text-sm font-medium transition-colors ${form.amount === amt ? "bg-black text-white border-black" : "border-[#d0d0d0] text-black hover:border-black"}`}>
                      ₹{Number(amt).toLocaleString("en-IN")}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1 block">Personal Message (optional)</label>
                <textarea rows={3} placeholder="Add a personal note…" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full border-2 border-[#222222] rounded-sm px-4 py-3 text-sm outline-none focus:border-black transition-colors resize-none" />
              </div>

              <button onClick={() => setSent(true)} className="w-full bg-black text-white py-4 rounded-sm font-semibold text-sm hover:bg-gray-900 transition-colors">
                Send Gift Voucher — ₹{Number(form.amount).toLocaleString("en-IN")}
              </button>
            </div>

            {/* Preview */}
            <div>
              <h2 className="text-lg font-bold text-black mb-4">Preview</h2>
              <div className="bg-black rounded-[14px] p-8 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
                <div className="relative">
                  <p className="text-white/60 text-xs uppercase tracking-widest mb-4">Off Shift Gift Voucher</p>
                  <p className="text-4xl font-bold mb-2">₹{Number(form.amount).toLocaleString("en-IN")}</p>
                  {form.recipientName && <p className="text-white/80 text-sm mt-3">For: <span className="font-medium text-white">{form.recipientName}</span></p>}
                  {form.senderName && <p className="text-white/80 text-sm">From: <span className="font-medium text-white">{form.senderName}</span></p>}
                  {form.message && <p className="text-white/60 text-xs mt-4 italic">"{form.message}"</p>}
                  <div className="mt-6 border border-white/20 rounded-sm px-4 py-2.5">
                    <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Voucher Code</p>
                    <p className="font-mono font-bold text-white tracking-widest">OFFS-XXXX-XXXX</p>
                  </div>
                  <p className="text-white/40 text-[10px] mt-3">Valid on offshift.in · Never expires</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
