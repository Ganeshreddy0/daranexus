"use client";

import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { FEATURED_SPOTLIGHTS, SERVICES } from "@/data/services";
import { useMarketplace } from "@/context/MarketplaceContext";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/common/Button";
import { cn } from "@/lib/utils";

const themeOverlay: Record<string, string> = {
  emerald: "from-slate-950/90 via-teal-950/65 to-transparent",
  amber: "from-slate-950/85 via-[#4A2515]/60 to-transparent",
  indigo: "from-slate-950/90 via-slate-900/65 to-transparent",
};

export function FeaturedServices() {
  const { setSelectedService, addToCart } = useMarketplace();

  const handleOpenSpotlight = (serviceId: string) => {
    const found = SERVICES.find((s) => s.id === serviceId);
    if (found) {
      setSelectedService(found);
    }
  };

  return (
    <section id="featured-services" className="scroll-mt-20 py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="In The Spotlight"
          title="Featured signature experiences"
          subtitle="High-impact home transformations and curated seasonal wellness packages engineered by Dara Nexus."
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {FEATURED_SPOTLIGHTS.map((spot) => {
            const matchedService = SERVICES.find((s) => s.id === spot.serviceId);
            return (
              <div
                key={spot.id}
                className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-900 shadow-lg"
              >
                <img
                  src={spot.image}
                  alt={spot.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-t",
                    themeOverlay[spot.theme]
                  )}
                />

                <div className="relative z-10 p-6 sm:p-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    <Sparkles className="h-3 w-3 text-teal-300" />
                    {spot.eyebrow}
                  </span>

                  <h3 className="mt-3 text-xl font-extrabold leading-snug text-white sm:text-2xl">
                    {spot.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {spot.subtitle}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <Button
                      variant="primary"
                      size="sm"
                      className="h-10 px-4 text-xs"
                      onClick={() => handleOpenSpotlight(spot.serviceId)}
                    >
                      {spot.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                    {matchedService && (
                      <button
                        type="button"
                        onClick={() => addToCart(matchedService)}
                        className="cursor-pointer rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/20"
                      >
                        + Quick Add
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
