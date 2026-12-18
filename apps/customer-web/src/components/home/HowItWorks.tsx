import React from "react";
import { CalendarCheck2, MapPinned, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";

const STEPS = [
  {
    stepNumber: "01",
    title: "Select your service & slot",
    description:
      "Browse fixed-price home or wellness packages, inspect what is included, and pick a 25-minute express or scheduled window.",
    icon: CalendarCheck2,
    accent: "bg-teal-50 text-teal-700 border-teal-200",
  },
  {
    stepNumber: "02",
    title: "Track your vetted specialist",
    description:
      "Get instant confirmation with your Academy-certified professional's verified profile, live ETA tracking, and digital arrival code.",
    icon: MapPinned,
    accent: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    stepNumber: "03",
    title: "Relax & pay post-service",
    description:
      "Your pro arrives with sealed kits and protective floor mats. Inspect the finished job first, then pay seamlessly with Dara Care warranty.",
    icon: Sparkles,
    accent: "bg-slate-100 text-slate-900 border-slate-200",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-y border-slate-100 bg-slate-50/60 py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Seamless Booking"
          title="How Dara Nexus works"
          subtitle="From discovery to spotless completion in three transparent steps."
          align="center"
        />

        <div className="relative mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
          {/* Desktop connector line */}
          <div className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden h-0.5 bg-gradient-to-r from-teal-200 via-amber-200 to-slate-200 md:block" />

          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.stepNumber}
                className="relative flex flex-col items-center rounded-3xl border border-slate-200/80 bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border ${item.accent}`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <span className="mt-4 inline-block rounded-full bg-slate-100 px-3 py-0.5 text-[11px] font-extrabold tracking-widest text-slate-600">
                  STEP {item.stepNumber}
                </span>

                <h3 className="mt-3 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
