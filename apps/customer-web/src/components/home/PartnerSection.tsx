"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, TrendingUp, Users, Wallet } from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";
import { Button } from "@/components/common/Button";
import { Modal } from "@/components/ui/Modal";

const PARTNER_PERKS = [
  {
    icon: Wallet,
    title: "Weekly Instant Payouts",
    description: "Keep up to 85% of every job with transparent earnings and zero hidden deductions.",
  },
  {
    icon: TrendingUp,
    title: "Steady High-Intent Demand",
    description: "Smart neighborhood routing fills your calendar near home with minimal travel time.",
  },
  {
    icon: Users,
    title: "Free Dara Academy Upskilling",
    description: "Receive branded toolkits, certification upgrades, and health & accident coverage.",
  },
];

export function PartnerSection() {
  const { isPartnerModalOpen, setIsPartnerModalOpen, showToast } = useMarketplace();
  const [proName, setProName] = useState("");
  const [proSkill, setProSkill] = useState("AC & Appliance Technician");
  const [proPhone, setProPhone] = useState("");

  return (
    <section id="partner-with-us" className="scroll-mt-20 py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2.25rem] border border-slate-200 bg-gradient-to-br from-[#F8FAFC] via-white to-teal-50/40 shadow-sm">
          <div className="grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
                Dara Partner Network
              </span>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Are you a skilled technician, stylist, or home care specialist?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Join 8,500+ independent professionals growing their monthly income with flexible
                shifts, steady customer bookings, and full equipment backing on Dara Nexus.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-3">
                {PARTNER_PERKS.map((perk) => {
                  const Icon = perk.icon;
                  return (
                    <div
                      key={perk.title}
                      className="rounded-2xl border border-slate-200/80 bg-white p-4"
                    >
                      <Icon className="h-5 w-5 text-teal-700" />
                      <h3 className="mt-2.5 text-sm font-bold text-slate-900">{perk.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">
                        {perk.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => setIsPartnerModalOpen(true)}
                >
                  Join as a Dara Pro
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                  <CheckCircle2 className="h-4 w-4 text-teal-600" />
                  Zero onboarding fee • Get verified in 48 hrs
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
                <img
                  src="/images/professionals/partner-pro.svg"
                  alt="Dara Nexus certified service partner"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex items-center justify-between border-t border-slate-100 bg-white px-5 py-3.5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                      Average Partner Earnings
                    </p>
                    <p className="text-lg font-extrabold text-slate-900">₹48,000 – ₹85,000 / mo</p>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                    Hiring Now
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isPartnerModalOpen}
        onClose={() => setIsPartnerModalOpen(false)}
        title="Register as a Dara Nexus Pro"
        subtitle="Share your details for a quick onboarding preview (local demo form)."
        maxWidthClassName="max-w-md"
      >
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setIsPartnerModalOpen(false);
            showToast(
              `Partner preview application submitted for ${proName || "Applicant"} (${proSkill})!`
            );
            setProName("");
            setProPhone("");
          }}
        >
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Full Name
            </label>
            <input
              type="text"
              required
              value={proName}
              onChange={(e) => setProName(e.target.value)}
              placeholder="e.g. Vikram Rathore"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-4 focus:ring-teal-500/10"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Primary Specialization
            </label>
            <select
              value={proSkill}
              onChange={(e) => setProSkill(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-4 focus:ring-teal-500/10"
            >
              <option>AC &amp; Appliance Technician</option>
              <option>Deep Cleaning Specialist</option>
              <option>Beauty &amp; Spa Therapist</option>
              <option>Licensed Electrician / Plumber</option>
              <option>Painting &amp; Wall Panel Craftsman</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Mobile Number
            </label>
            <input
              type="tel"
              required
              value={proPhone}
              onChange={(e) => setProPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-4 focus:ring-teal-500/10"
            />
          </div>

          <Button type="submit" variant="primary" fullWidth size="lg">
            Submit Partner Interest
          </Button>
        </form>
      </Modal>
    </section>
  );
}
