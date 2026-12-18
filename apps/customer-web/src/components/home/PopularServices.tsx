"use client";

import React, { useMemo } from "react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { SERVICES } from "@/data/services";
import { useMarketplace } from "@/context/MarketplaceContext";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceCard } from "@/components/common/ServiceCard";
import { Button } from "@/components/common/Button";

export function PopularServices() {
  const {
    searchQuery,
    setSearchQuery,
    activeCategoryId,
    setActiveCategoryId,
    activePillar,
    setActivePillar,
  } = useMarketplace();

  const activeCategory = useMemo(
    () => CATEGORIES.find((c) => c.id === activeCategoryId),
    [activeCategoryId]
  );

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SERVICES.filter((service) => {
      const matchesCategory =
        activeCategoryId === "all" || service.categoryId === activeCategoryId;
      const matchesPillar = activePillar === "all" || service.pillar === activePillar;
      const matchesSearch =
        !query ||
        service.title.toLowerCase().includes(query) ||
        service.categoryName.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query);

      return matchesCategory && matchesPillar && matchesSearch;
    });
  }, [activeCategoryId, activePillar, searchQuery]);

  const isFiltered =
    activeCategoryId !== "all" || activePillar !== "all" || searchQuery.trim().length > 0;

  const resetFilters = () => {
    setActiveCategoryId("all");
    setActivePillar("all");
    setSearchQuery("");
  };

  return (
    <section
      id="popular-services"
      className="scroll-mt-20 border-y border-slate-100 bg-slate-50/70 py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Most Booked"
          title={
            activeCategory
              ? `${activeCategory.shortName} Packages`
              : searchQuery.trim()
                ? `Results for "${searchQuery.trim()}"`
                : "Popular Home & Wellness Services"
          }
          subtitle="Transparent starting prices, verified customer ratings, and instant add-to-bag scheduling."
          action={
            <div className="flex flex-wrap items-center gap-2">
              {isFiltered && (
                <Button variant="outline" size="sm" onClick={resetFilters}>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Filters
                </Button>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600">
                <SlidersHorizontal className="h-3.5 w-3.5 text-teal-700" />
                Showing {filteredServices.length} of {SERVICES.length}
              </span>
            </div>
          }
        />

        {/* Quick Category Chip Bar */}
        <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => {
              setActiveCategoryId("all");
              setActivePillar("all");
            }}
            className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
              activeCategoryId === "all" && activePillar === "all"
                ? "bg-teal-600 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-600 hover:border-teal-300"
            }`}
          >
            All Popular
          </button>
          {CATEGORIES.slice(0, 7).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategoryId(cat.id);
                setActivePillar(cat.pillar);
              }}
              className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
                activeCategoryId === cat.id
                  ? "bg-teal-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-teal-300"
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>

        {filteredServices.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center">
            <h3 className="text-lg font-bold text-slate-900">No matching services found</h3>
            <p className="mt-1.5 text-sm text-slate-500">
              Try clearing your search filter or exploring another Dara Nexus category.
            </p>
            <Button variant="primary" className="mt-5" onClick={resetFilters}>
              Show All Popular Services
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
