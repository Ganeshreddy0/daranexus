"use client";

import React from "react";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Star, Zap } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { useMarketplace } from "@/context/MarketplaceContext";
import { SearchBar } from "@/components/common/SearchBar";
import { Button } from "@/components/common/Button";
import { Badge } from "@/components/ui/Badge";

const HERO_QUICK_TAGS = [
  { label: "Split AC Service", query: "AC" },
  { label: "Bathroom Deep Clean", query: "Bathroom" },
  { label: "Botanical Facial", query: "Facial" },
  { label: "Sofa Steam Spa", query: "Sofa" },
];

const HERO_PROMISES = [
  "Background-verified & Academy-certified pros",
  "Transparent upfront pricing before work starts",
  "Up to 90-day unconditional Dara Care warranty",
  "Sealed single-use kits & eco-safe supplies",
];

export function HeroSection() {
  const { selectedLocation, setSearchQuery, selectCategoryAndScroll } = useMarketplace();

  const handleQuickTag = (query: string) => {
    setSearchQuery(query);
    const target = document.getElementById("popular-services");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-[#F8FAFC] via-white to-white py-10 sm:py-14 lg:py-16">
      {/* Subtle ambient background accents */}
      <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-16 h-96 w-96 rounded-full bg-[#E16A3D]/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column: Headline, Search, Quick Categories, CTAs */}
        <div className="lg:col-span-6">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-teal-200/80 bg-teal-50/80 px-3.5 py-1.5 text-xs font-semibold text-teal-800">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-teal-600" />
            <span>
              Live in {selectedLocation.city} • Arrival in {selectedLocation.etaMinutes} mins
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:leading-[1.08]">
            Precision home care &amp; wellness,{" "}
            <span className="font-serif font-normal italic text-teal-700">
              crafted for modern living.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Book vetted home specialists, spa therapists, and master technicians on demand.
            Fixed pricing, punctual arrival, and an unconditional service guarantee.
          </p>

          <div className="mt-7 max-w-xl">
            <SearchBar
              variant="hero"
              placeholder="What do you need done today? (e.g. AC service, facial, sofa)"
            />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-400">Popular:</span>
              {HERO_QUICK_TAGS.map((tag) => (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => handleQuickTag(tag.query)}
                  className="cursor-pointer rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-teal-400 hover:bg-teal-50 hover:text-teal-800"
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              size="lg"
              onClick={() => selectCategoryAndScroll("all", "all")}
            >
              Explore All Services
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                const target = document.getElementById("how-it-works");
                if (target) target.scrollIntoView({ behavior: "smooth" });
              }}
            >
              See How It Works
            </Button>
          </div>

          {/* Quick Category Pills Grid */}
          <div className="mt-9 rounded-3xl border border-slate-200/80 bg-white/90 p-4 shadow-sm backdrop-blur">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Quick Launch Categories
              </span>
              <a
                href="#categories"
                className="text-xs font-semibold text-teal-700 hover:underline"
              >
                View all 8 →
              </a>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {CATEGORIES.slice(0, 4).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => selectCategoryAndScroll(cat.id, cat.pillar)}
                  className="group flex cursor-pointer flex-col items-center rounded-2xl border border-slate-100 bg-slate-50/70 p-2.5 text-center transition hover:border-teal-300 hover:bg-teal-50/60"
                >
                  <div className="relative h-12 w-full overflow-hidden rounded-xl bg-white">
                    <img
                      src={cat.image}
                      alt={cat.shortName}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-2 line-clamp-1 text-xs font-bold text-slate-800 group-hover:text-teal-800">
                    {cat.shortName}
                  </span>
                  {cat.etaBadge && (
                    <span className="mt-0.5 text-[10px] font-semibold text-emerald-700">
                      {cat.etaBadge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Hero Visual + Dara Care Promise Card */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/80 bg-slate-100 shadow-2xl shadow-slate-900/10">
              <img
                src="/images/hero/hero-living.jpg"
                alt="Bright immaculate modern home serviced by Dara Nexus"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent" />

              {/* Floating Top-Left Rating Badge */}
              <div className="absolute left-4 top-4 flex items-center gap-2.5 rounded-2xl border border-white/40 bg-white/90 px-3.5 py-2 shadow-lg backdrop-blur-md">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600">
                  <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                </span>
                <div>
                  <p className="text-sm font-extrabold leading-none text-slate-900">4.89 / 5.0</p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                    120,000+ verified homes
                  </p>
                </div>
              </div>

              {/* Floating Top-Right Express Tag */}
              <div className="absolute right-4 top-4 hidden sm:block">
                <Badge variant="emerald" className="px-3 py-1.5 text-xs">
                  <Zap className="h-3.5 w-3.5" />
                  Express {selectedLocation.etaMinutes}m Dispatch
                </Badge>
              </div>

              {/* Bottom Editorial Strip */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/20 bg-slate-900/75 px-4 py-3 text-white backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-5 w-5 text-teal-400" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-teal-300">
                      Dara Signature Standard
                    </p>
                    <p className="text-sm font-semibold text-white">
                      Hospital-grade hygiene &amp; zero-mess execution
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Our Promises Card */}
            <div className="mt-4 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-lg shadow-slate-900/5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    The Dara Nexus Guarantee
                  </h2>
                  <p className="text-xs text-slate-500">
                    Built into every single home visit across India
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {HERO_PROMISES.map((promise) => (
                  <div key={promise} className="flex items-start gap-2 text-xs font-medium text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <span>{promise}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
