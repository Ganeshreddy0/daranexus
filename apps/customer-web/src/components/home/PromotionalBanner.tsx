"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Copy, Tag } from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";
import { Button } from "@/components/common/Button";

export function PromotionalBanner() {
  const { selectCategoryAndScroll, showToast } = useMarketplace();
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText("DARA25");
      }
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts; still provide UX feedback
    }
    setCopied(true);
    showToast("Promo code DARA25 copied! Apply it in your booking summary.");
    window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#0F172A] via-[#0F4C5C] to-[#0D9488] px-6 py-10 text-white shadow-2xl sm:px-10 lg:px-14 lg:py-12">
          {/* Decorative geometric circles */}
          <div className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-16 left-1/3 h-64 w-64 rounded-full bg-[#E16A3D]/25 blur-3xl" />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-200 backdrop-blur">
                <Tag className="h-3.5 w-3.5" />
                Welcome Offer • First Booking
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
                Enjoy 25% OFF your first home care or spa booking
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-teal-50/90 sm:text-base">
                Save up to ₹350 on deep cleaning, foam-jet AC servicing, or botanical spa rituals.
                Valid across all Dara Nexus service hubs.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full border border-dashed border-white/50 bg-white/10 px-5 text-sm font-bold tracking-wider text-white backdrop-blur transition hover:bg-white/20"
              >
                <span>CODE: DARA25</span>
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-300" />
                ) : (
                  <Copy className="h-4 w-4 text-teal-200" />
                )}
              </button>

              <Button
                variant="accent"
                size="lg"
                onClick={() => selectCategoryAndScroll("all", "all")}
              >
                Claim Offer Now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
