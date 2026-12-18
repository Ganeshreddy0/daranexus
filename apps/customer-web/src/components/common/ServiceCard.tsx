"use client";

import React from "react";
import { Clock, Minus, Plus, ShieldCheck, Star } from "lucide-react";
import { ServiceItem } from "@/types";
import { useMarketplace } from "@/context/MarketplaceContext";
import { calculateDiscountPercent, formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const { addToCart, decrementFromCart, getServiceQuantity, setSelectedService } =
    useMarketplace();

  const quantity = getServiceQuantity(service.id);
  const discount = calculateDiscountPercent(service.price, service.originalPrice);

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-slate-900/5">
      <div
        role="button"
        tabIndex={0}
        onClick={() => setSelectedService(service)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setSelectedService(service);
          }
        }}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-slate-100"
      >
        <img
          src={service.image}
          alt={service.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />

        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          {service.badge && (
            <Badge
              variant={
                service.badge === "Value Pack"
                  ? "emerald"
                  : service.badge === "Express 30m"
                    ? "teal"
                    : "amber"
              }
            >
              {service.badge}
            </Badge>
          )}
          {discount && (
            <Badge variant="default" className="bg-slate-900/85 backdrop-blur">
              {discount}% OFF
            </Badge>
          )}
        </div>

        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-slate-900 shadow-sm backdrop-blur">
          <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
          <span>{service.rating.toFixed(2)}</span>
          <span className="text-slate-400">({service.reviewCount})</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider text-teal-700">
            <span className="truncate">{service.categoryName}</span>
            <span className="inline-flex shrink-0 items-center gap-1 text-slate-500 normal-case">
              <Clock className="h-3 w-3" />
              {service.duration}
            </span>
          </div>

          <h3
            onClick={() => setSelectedService(service)}
            className="mt-1.5 cursor-pointer text-base font-bold leading-snug text-slate-900 transition group-hover:text-teal-800"
          >
            {service.title}
          </h3>

          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
            {service.description}
          </p>
        </div>

        <div className="mt-4 border-t border-slate-100 pt-3.5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="block text-[11px] font-medium text-slate-400">Starts at</span>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-extrabold text-slate-900">
                  {formatCurrency(service.price)}
                </span>
                {service.originalPrice && (
                  <span className="text-xs font-medium text-slate-400 line-through">
                    {formatCurrency(service.originalPrice)}
                  </span>
                )}
              </div>
            </div>

            {quantity === 0 ? (
              <div className="flex flex-col items-end">
                <button
                  type="button"
                  onClick={() => addToCart(service)}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-teal-600/30 bg-teal-50 px-4 text-xs font-bold text-teal-800 transition hover:border-teal-600 hover:bg-teal-600 hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add
                </button>
                {service.optionsCount && (
                  <span className="mt-1 text-[10px] font-medium text-slate-400">
                    {service.optionsCount} options
                  </span>
                )}
              </div>
            ) : (
              <div className="inline-flex h-9 items-center overflow-hidden rounded-xl border border-teal-600 bg-teal-600 text-white shadow-sm">
                <button
                  type="button"
                  onClick={() => decrementFromCart(service.id)}
                  aria-label="Decrease quantity"
                  className="flex h-full w-8 cursor-pointer items-center justify-center transition hover:bg-teal-700"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="px-2.5 text-xs font-bold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => addToCart(service)}
                  aria-label="Increase quantity"
                  className="flex h-full w-8 cursor-pointer items-center justify-center transition hover:bg-teal-700"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>

          <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1 truncate">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-teal-600" />
              {service.warranty}
            </span>
            <button
              type="button"
              onClick={() => setSelectedService(service)}
              className="shrink-0 cursor-pointer font-semibold text-teal-700 hover:underline"
            >
              View details
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
