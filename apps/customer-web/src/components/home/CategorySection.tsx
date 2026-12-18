"use client";

import React from "react";
import { CATEGORIES, CATEGORY_PILLARS } from "@/data/categories";
import { useMarketplace } from "@/context/MarketplaceContext";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CategoryCard } from "@/components/common/CategoryCard";
import { cn } from "@/lib/utils";

export function CategorySection() {
  const {
    activePillar,
    setActivePillar,
    activeCategoryId,
    selectCategoryAndScroll,
  } = useMarketplace();

  const visibleCategories =
    activePillar === "all"
      ? CATEGORIES
      : CATEGORIES.filter((cat) => cat.pillar === activePillar);

  return (
    <section id="categories" className="scroll-mt-20 py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Explore Categories"
          title="Everything your home & lifestyle needs"
          subtitle="Select a category to jump straight to fixed-price packages, verified ratings, and live availability."
          action={
            <div className="flex flex-wrap gap-2">
              {CATEGORY_PILLARS.map((pillar) => {
                const isSelected = activePillar === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillar(pillar.id)}
                    className={cn(
                      "cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition",
                      isSelected
                        ? "bg-slate-900 text-white shadow-sm"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                    )}
                  >
                    {pillar.label}
                  </button>
                );
              })}
            </div>
          }
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
          {visibleCategories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              isActive={activeCategoryId === category.id}
              onSelect={(cat) => selectCategoryAndScroll(cat.id, cat.pillar)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
