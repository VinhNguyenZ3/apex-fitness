"use client";

import { useState } from "react";

const FEATURES = [
  "Unlimited access to all elite workout programs",
  "Advanced performance analytics & insights",
  "HD video guidance for every exercise",
  "Priority access to new programs",
  "Custom training plan generation",
  "Direct coach messaging",
];

export default function PremiumClient() {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/stripe/checkout", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      alert("Payment service temporarily unavailable. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="pt-24 pb-16">
      {/* Hero */}
      <section className="relative max-w-7xl mx-auto px-6 py-16 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-[#00ff87]/5 to-transparent" />
          <div className="absolute bottom-0 left-0 w-72 h-72 border border-[#00ff87]/10 rotate-45 -translate-x-1/3" />
        </div>

        <div className="relative text-center max-w-3xl mx-auto fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#00ff87]/30 mb-8">
            <div className="w-2 h-2 bg-[#00ff87] rotate-45" />
            <span className="text-xs tracking-[0.3em] uppercase text-[#00ff87]">Premium</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            UNLOCK YOUR<br />
            <span className="gradient-text">FULL POTENTIAL</span>
          </h1>
          <p className="text-lg text-[#a0a0a0] max-w-lg mx-auto leading-relaxed">
            Go beyond limits with premium workouts, advanced analytics, and personalized programs.
          </p>
        </div>
      </section>

      {/* Pricing Card */}
      <section className="max-w-md mx-auto px-6 mb-24">
        <div className="relative glass-card p-8 glow-accent">
          <div className="absolute top-0 right-0 w-20 h-20 border border-[#00ff87]/10 rotate-45 translate-x-1/2 -translate-y-1/2" />

          <p className="text-xs tracking-[0.3em] uppercase text-[#00ff87] mb-4">Monthly Plan</p>
          <div className="flex items-end gap-1 mb-6">
            <span className="text-6xl font-black">$14</span>
            <span className="text-2xl font-bold text-[#666] mb-2">.99</span>
            <span className="text-sm text-[#666] mb-2">/mo</span>
          </div>

          <div className="space-y-4 mb-8">
            {FEATURES.map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-5 h-5 border border-[#00ff87]/30 flex items-center justify-center flex-shrink-0">
                  <div className="w-1.5 h-1.5 bg-[#00ff87] rotate-45" />
                </div>
                <span className="text-sm text-[#a0a0a0]">{feature}</span>
              </div>
            ))}
          </div>

          <button
            onClick={handleCheckout}
            disabled={loading}
            className="w-full py-4 bg-[#00ff87] text-black font-bold tracking-wide uppercase hover:bg-[#00cc6a] transition-colors disabled:opacity-50"
          >
            {loading ? "Processing..." : "Start Premium"}
          </button>

          <p className="text-xs text-[#444] text-center mt-4">
            Cancel anytime. No commitment.
          </p>
        </div>
      </section>

      {/* Comparison */}
      <section className="max-w-4xl mx-auto px-6 mb-24">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-8 bg-[#111] border border-[#1a1a1a]">
            <p className="text-xs tracking-[0.3em] uppercase text-[#666] mb-4">Free</p>
            <ul className="space-y-3 text-sm text-[#666]">
              <li className="flex items-center gap-2">
                <span className="text-[#333]">◇</span> Basic workout library
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#333]">◇</span> Activity logging
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#333]">◇</span> Weekly summary stats
              </li>
            </ul>
          </div>
          <div className="p-8 bg-[#111] border border-[#00ff87]/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 px-3 py-1 bg-[#00ff87] text-black text-[10px] font-bold tracking-wider uppercase">
              Recommended
            </div>
            <p className="text-xs tracking-[0.3em] uppercase text-[#00ff87] mb-4">Premium</p>
            <ul className="space-y-3 text-sm text-[#a0a0a0]">
              <li className="flex items-center gap-2">
                <span className="text-[#00ff87]">◆</span> Everything in Free
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#00ff87]">◆</span> All elite programs
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#00ff87]">◆</span> HD video guides
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#00ff87]">◆</span> Advanced analytics
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#00ff87]">◆</span> Custom programs
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
