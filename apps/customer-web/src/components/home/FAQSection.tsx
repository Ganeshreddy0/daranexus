"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQS } from "@/data/testimonials";
import { SectionHeading } from "@/components/common/SectionHeading";
import { cn } from "@/lib/utils";

export function FAQSection() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? "" : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-slate-100 bg-slate-50/60 py-14 sm:py-18"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Help & Clarity"
          title="Frequently asked questions"
          subtitle="Everything you need to know about vetting, fixed pricing, supplies, and our Dara Care warranty."
          align="center"
        />

        <div className="mt-9 space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={cn(
                  "overflow-hidden rounded-2xl border bg-white transition-all",
                  isOpen
                    ? "border-teal-300 shadow-md shadow-teal-900/5"
                    : "border-slate-200/80 hover:border-slate-300"
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(faq.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 sm:inline-flex">
                      <HelpCircle className="h-4 w-4" />
                    </span>
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-teal-700">
                        {faq.category}
                      </span>
                      <span className="mt-0.5 block text-sm font-bold text-slate-900 sm:text-base">
                        {faq.question}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200",
                      isOpen && "rotate-180 text-teal-700"
                    )}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-600 sm:px-6 sm:pl-[4.25rem]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
