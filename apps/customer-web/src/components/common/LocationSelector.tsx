"use client";

import React, { useMemo, useState } from "react";
import { Check, Clock, ChevronDown, MapPin, Navigation, Search } from "lucide-react";
import { SERVICE_LOCATIONS } from "@/data/navigation";
import { useMarketplace } from "@/context/MarketplaceContext";
import { Modal } from "@/components/ui/Modal";
import { cn } from "@/lib/utils";

interface LocationSelectorProps {
  compact?: boolean;
  className?: string;
}

export function LocationSelector({ compact = false, className }: LocationSelectorProps) {
  const {
    selectedLocation,
    setSelectedLocation,
    isLocationModalOpen,
    setIsLocationModalOpen,
    showToast,
  } = useMarketplace();
  const [cityFilter, setCityFilter] = useState("");

  const filteredLocations = useMemo(() => {
    const query = cityFilter.trim().toLowerCase();
    if (!query) return SERVICE_LOCATIONS;
    return SERVICE_LOCATIONS.filter(
      (loc) =>
        loc.city.toLowerCase().includes(query) ||
        loc.area.toLowerCase().includes(query) ||
        loc.fullAddress.toLowerCase().includes(query)
    );
  }, [cityFilter]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsLocationModalOpen(true)}
        className={cn(
          "group inline-flex cursor-pointer items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-slate-50/80 px-3 py-1.5 text-left transition hover:border-teal-300 hover:bg-teal-50/40",
          compact && "w-full justify-between px-3.5 py-2.5",
          className
        )}
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-teal-600/10 text-teal-700">
          <MapPin className="h-4 w-4" />
        </span>
        <span className="min-w-0">
          <span className="flex items-center gap-1.5 text-xs font-bold text-teal-700">
            <Clock className="h-3 w-3" />
            Arrive in {selectedLocation.etaMinutes} mins
          </span>
          <span className="block max-w-[190px] truncate text-xs font-medium text-slate-600 group-hover:text-slate-900">
            {selectedLocation.area}, {selectedLocation.city}
          </span>
        </span>
        <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-teal-700" />
      </button>

      <Modal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        title="Select your service location"
        subtitle="Real-time professional availability and arrival ETAs adjust to your neighborhood."
        maxWidthClassName="max-w-xl"
      >
        <div className="space-y-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              placeholder="Search city, neighborhood, or pin code..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-teal-500/10"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedLocation(SERVICE_LOCATIONS[0]);
              setIsLocationModalOpen(false);
              showToast(`Location updated to ${SERVICE_LOCATIONS[0].area}`);
            }}
            className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-teal-200 bg-teal-50/70 px-4 py-3 text-left transition hover:bg-teal-50"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 text-white">
                <Navigation className="h-4 w-4" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-teal-950">
                  Use Current Precision Area
                </span>
                <span className="block text-xs text-teal-700">
                  Detected: Indiranagar, Bengaluru • ~25 mins ETA
                </span>
              </span>
            </span>
            <span className="text-xs font-bold text-teal-700">Detect</span>
          </button>

          <div>
            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-400">
              Active Service Hubs
            </p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {filteredLocations.map((location) => {
                const isSelected = location.id === selectedLocation.id;
                return (
                  <button
                    key={location.id}
                    type="button"
                    onClick={() => {
                      setSelectedLocation(location);
                      setIsLocationModalOpen(false);
                      showToast(`Service area set to ${location.city} (${location.area})`);
                    }}
                    className={cn(
                      "flex cursor-pointer items-start justify-between gap-2 rounded-2xl border p-3.5 text-left transition",
                      isSelected
                        ? "border-teal-600 bg-teal-50/50 ring-2 ring-teal-500/15"
                        : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                    )}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900">{location.city}</span>
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                          {location.etaMinutes}m
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs font-medium text-slate-600">
                        {location.area}
                      </p>
                    </div>
                    {isSelected && (
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-600 text-white">
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </button>
                );
              })}
              {filteredLocations.length === 0 && (
                <p className="col-span-2 py-6 text-center text-sm text-slate-500">
                  No matching hubs found. Try Bengaluru, New Delhi, Mumbai, or Hyderabad.
                </p>
              )}
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
