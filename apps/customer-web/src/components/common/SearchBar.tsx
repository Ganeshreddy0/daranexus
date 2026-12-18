"use client";

import React, { useMemo, useRef, useState } from "react";
import { ArrowRight, Search, Star, X } from "lucide-react";
import { SERVICES } from "@/data/services";
import { useMarketplace } from "@/context/MarketplaceContext";
import { cn, formatCurrency } from "@/lib/utils";

interface SearchBarProps {
  variant?: "navbar" | "hero";
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  variant = "navbar",
  placeholder = "Search AC service, deep cleaning, facial...",
  className,
}: SearchBarProps) {
  const { searchQuery, setSearchQuery, setSelectedService, setActiveCategoryId, setActivePillar } =
    useMarketplace();
  const [isFocused, setIsFocused] = useState(false);
  const blurTimeoutRef = useRef<number | null>(null);

  const suggestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return SERVICES.slice(0, 4);
    }
    return SERVICES.filter(
      (srv) =>
        srv.title.toLowerCase().includes(q) ||
        srv.categoryName.toLowerCase().includes(q) ||
        srv.description.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [searchQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveCategoryId("all");
    setActivePillar("all");
    setIsFocused(false);
    const target = document.getElementById("popular-services");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className={cn("relative w-full", className)}>
      <form
        onSubmit={handleSubmit}
        className={cn(
          "flex items-center gap-2 border bg-white transition-all",
          variant === "navbar"
            ? "h-11 rounded-full border-slate-200 px-3.5 focus-within:border-teal-500 focus-within:ring-4 focus-within:ring-teal-500/10"
            : "h-14 rounded-2xl border-slate-200/90 pl-4 pr-2 shadow-lg shadow-slate-900/5 focus-within:border-teal-500 focus-within:ring-4 focus-within:ring-teal-500/15"
        )}
      >
        <Search
          className={cn(
            "shrink-0 text-slate-400",
            variant === "navbar" ? "h-4 w-4" : "h-5 w-5 text-teal-700"
          )}
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => {
            if (blurTimeoutRef.current) window.clearTimeout(blurTimeoutRef.current);
            setIsFocused(true);
          }}
          onBlur={() => {
            blurTimeoutRef.current = window.setTimeout(() => setIsFocused(false), 180);
          }}
          placeholder={placeholder}
          aria-label="Search for a service"
          className={cn(
            "w-full min-w-0 bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none",
            variant === "navbar" ? "text-sm" : "text-sm sm:text-base"
          )}
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            aria-label="Clear search"
            className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
        {variant === "hero" && (
          <button
            type="submit"
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-teal-600 px-4 text-sm font-semibold text-white transition hover:bg-teal-700"
          >
            <span className="hidden sm:inline">Explore</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </form>

      {isFocused && (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-40 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
          <div className="border-b border-slate-100 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {searchQuery.trim() ? "Matching Services" : "Trending Near You"}
          </div>
          {suggestions.length > 0 ? (
            <ul className="divide-y divide-slate-100">
              {suggestions.map((srv) => (
                <li key={srv.id}>
                  <button
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      setSelectedService(srv);
                      setIsFocused(false);
                    }}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left transition hover:bg-slate-50"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={srv.image}
                        alt={srv.title}
                        className="h-10 w-10 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900">{srv.title}</p>
                        <p className="flex items-center gap-2 text-xs text-slate-500">
                          <span>{srv.categoryName}</span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-0.5 font-medium text-amber-600">
                            <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                            {srv.rating}
                          </span>
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-sm font-bold text-slate-900">
                      {formatCurrency(srv.price)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-5 text-center text-sm text-slate-500">
              No direct matches for &ldquo;{searchQuery}&rdquo;. Try AC, Sofa, Facial, or Cleaning.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
