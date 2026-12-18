"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, MapPin, ShieldCheck, Smartphone, Star } from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";
import { Button } from "@/components/common/Button";

export function AppDownloadSection() {
  const { showToast } = useMarketplace();
  const [phoneInput, setPhoneInput] = useState("");

  const handleSendLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneInput.trim()) return;
    showToast(`App download SMS link preview sent to ${phoneInput}`);
    setPhoneInput("");
  };

  return (
    <section id="app-download" className="scroll-mt-20 py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2.25rem] border border-slate-200 bg-slate-900 text-white shadow-2xl">
          <div className="grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
            {/* Left Copy & App Store CTAs */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-500/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-300">
                <Smartphone className="h-3.5 w-3.5" />
                Dara Nexus Mobile App
              </span>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-4xl">
                Book, track &amp; manage every visit in seconds
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Unlock live technician GPS tracking, one-tap rescheduling, digital warranty
                certificates, and app-exclusive express arrival slots on iOS and Android.
              </p>

              {/* SMS App Link Form */}
              <form
                onSubmit={handleSendLink}
                className="mt-7 flex max-w-md flex-col gap-2.5 sm:flex-row"
              >
                <input
                  type="tel"
                  required
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="Enter mobile number for app link"
                  className="h-12 flex-1 rounded-full border border-white/20 bg-white/10 px-5 text-sm text-white placeholder:text-slate-400 focus:border-teal-400 focus:bg-white/15 focus:outline-none"
                />
                <Button type="submit" variant="primary" size="lg" className="shrink-0">
                  Send App Link
                </Button>
              </form>

              {/* Store Badges */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => showToast("Opening Dara Nexus on Apple App Store (demo)")}
                  className="inline-flex cursor-pointer items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 text-left transition hover:bg-white/20"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-900 font-black text-sm">
                    
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-300">
                      Download on the
                    </span>
                    <span className="block text-sm font-bold text-white">App Store</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => showToast("Opening Dara Nexus on Google Play (demo)")}
                  className="inline-flex cursor-pointer items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 text-left transition hover:bg-white/20"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-500 text-white font-black text-sm">
                    ▶
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-300">
                      Get it on
                    </span>
                    <span className="block text-sm font-bold text-white">Google Play</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Right Interactive App Preview Mockup */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-xs rounded-[2.5rem] border-[6px] border-slate-700 bg-white p-4 text-slate-900 shadow-2xl">
                <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-slate-200" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src="/icons/dara-nexus-mark.svg"
                      alt="Dara Nexus"
                      className="h-7 w-7"
                    />
                    <span className="text-sm font-extrabold text-slate-900">Dara Nexus</span>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
                    LIVE
                  </span>
                </div>

                <div className="mt-4 rounded-2xl bg-gradient-to-br from-teal-700 to-slate-900 p-4 text-white">
                  <div className="flex items-center justify-between text-[11px] text-teal-200">
                    <span>Active Booking</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" /> 18 mins away
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold">Foam-Jet Split AC Service</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-300">
                    <MapPin className="h-3 w-3 text-teal-300" />
                    Pro Arjun Verma • 4.94 ★
                  </p>
                </div>

                <div className="mt-3 space-y-2.5">
                  <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-teal-600" />
                      <span className="text-xs font-semibold text-slate-800">
                        Digital Arrival PIN
                      </span>
                    </div>
                    <span className="rounded-md bg-white px-2 py-0.5 font-mono text-xs font-bold text-slate-900 shadow-xs">
                      4829
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-teal-600" />
                      <span className="text-xs font-semibold text-slate-800">
                        30-Day Dara Warranty
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-700">Active</span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                      <span className="text-xs font-semibold text-slate-800">
                        App Exclusive Credit
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-teal-700">₹250</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
