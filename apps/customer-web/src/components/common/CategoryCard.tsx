"use client";

import React from "react";
import {
  ArrowUpRight,
  Home,
  Paintbrush,
  Scissors,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wind,
  Wrench,
} from "lucide-react";
import { ServiceCategory } from "@/types";
import { cn } from "@/lib/utils";

const ICONS: Record<ServiceCategory["iconName"], React.ComponentType<{ className?: string }>> = {
  sparkles: Sparkles,
  scissors: Scissors,
  userCheck: UserCheck,
  wind: Wind,
  wrench: Wrench,
  paintbrush: Paintbrush,
  shieldCheck: ShieldCheck,
  home: Home,
};

interface CategoryCardProps {
  category: ServiceCategory;
  isActive?: boolean;
  onSelect: (category: ServiceCategory) => void;
}

export function CategoryCard({ category, isActive = false, onSelect }: CategoryCardProps) {
  const Icon = ICONS[category.iconName];

  return (
    <button
      type="button"
      onClick={() => onSelect(category)}
      className={cn(
        "group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border p-5 text-left transition-all duration-300",
        isActive
          ? "border-teal-600 bg-teal-50/50 shadow-md shadow-teal-900/5 ring-2 ring-teal-500/20"
          : "border-slate-200/80 bg-white hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl hover:shadow-slate-900/5"
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 shadow-sm">
            <img
              src={category.image}
              alt={category.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          <div className="flex flex-col items-end gap-1.5">
            {category.etaBadge && (
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                {category.etaBadge}
              </span>
            )}
            {category.tag && !category.etaBadge && (
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                {category.tag}
              </span>
            )}
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition group-hover:bg-teal-600 group-hover:text-white">
              <Icon className="h-4 w-4" />
            </span>
          </div>
        </div>

        <h3 className="mt-4 text-base font-bold tracking-tight text-slate-900 group-hover:text-teal-800">
          {category.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
          {category.description}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
        <span className="text-xs font-semibold text-slate-500">
          {category.serviceCount} curated services
        </span>
        <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 transition group-hover:translate-x-0.5">
          Explore
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </button>
  );
}
