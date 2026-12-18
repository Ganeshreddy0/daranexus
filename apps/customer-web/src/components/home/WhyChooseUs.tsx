import React from "react";
import { Award, BadgeCheck, Leaf, ReceiptText, Shield } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

const BENEFITS = [
  {
    title: "4-Stage Background Vetting",
    description:
      "Every technician and therapist passes identity checks, police clearance, and hands-on Dara Academy skill evaluations.",
    icon: BadgeCheck,
  },
  {
    title: "Upfront Fixed Rate Cards",
    description:
      "Zero guesswork or last-minute surprises. View itemized service rates and spare-part pricing before work begins.",
    icon: ReceiptText,
  },
  {
    title: "Up to 90-Day Dara Care Warranty",
    description:
      "If any repair falters or a clean misses a spot, a senior specialist revisits and resolves it at zero additional cost.",
    icon: Shield,
  },
  {
    title: "Eco-Safe & Sealed Kits",
    description:
      "Hospital-grade non-toxic surface agents, HEPA extraction machines, and single-use sealed beauty pouches opened in front of you.",
    icon: Leaf,
  },
];

const STATS = [
  { value: "4.89 ★", label: "Average customer rating" },
  { value: "120K+", label: "Homes served across 6 hubs" },
  { value: "25 mins", label: "Average express arrival" },
  { value: "100%", label: "Insured & warranted visits" },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="scroll-mt-20 py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="The Dara Difference"
              title="Built on clinical hygiene & measurable trust"
              subtitle="We re-engineered home services from the ground up so you never have to chase unverified contractors or negotiate rates at your door."
            />

            <div className="mt-7 rounded-3xl border border-teal-200/80 bg-gradient-to-br from-slate-900 to-teal-950 p-6 text-white shadow-xl">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold">Dara Nexus Protection Plan</p>
                  <p className="text-xs text-slate-300">
                    ₹25,000 home &amp; appliance cover included on every booking
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5">
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-extrabold tracking-tight text-teal-300">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-300">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-slate-900">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
