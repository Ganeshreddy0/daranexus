"use client";

import React, { useEffect } from "react";
import { ShoppingBag, X } from "lucide-react";
import { NAV_LINKS } from "@/data/navigation";
import { useMarketplace } from "@/context/MarketplaceContext";
import { LocationSelector } from "@/components/common/LocationSelector";
import { SearchBar } from "@/components/common/SearchBar";
import { Button } from "@/components/common/Button";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { setAuthModalMode, setIsCartOpen, totalItems } = useMarketplace();

  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
      <div
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <img
              src="/icons/dara-nexus-mark.svg"
              alt="Dara Nexus"
              className="h-8 w-8"
            />
            <span className="text-base font-extrabold tracking-tight text-slate-900">
              Dara <span className="text-teal-700">Nexus</span>
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Service Location
            </p>
            <LocationSelector compact />
          </div>

          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Find a Service
            </p>
            <SearchBar variant="navbar" placeholder="Search services..." />
          </div>

          <nav aria-label="Mobile Navigation" className="space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="flex items-center justify-between rounded-2xl px-3.5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 hover:text-teal-700"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              onClose();
              setIsCartOpen(true);
            }}
            className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-900 transition hover:border-teal-300"
          >
            <span className="flex items-center gap-2.5">
              <ShoppingBag className="h-4 w-4 text-teal-700" />
              Booking Summary
            </span>
            <span className="rounded-full bg-teal-600 px-2.5 py-0.5 text-xs font-bold text-white">
              {totalItems}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-slate-100 p-5">
          <Button
            variant="outline"
            onClick={() => {
              onClose();
              setAuthModalMode("login");
            }}
          >
            Log in
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              onClose();
              setAuthModalMode("signup");
            }}
          >
            Sign up
          </Button>
        </div>
      </div>
    </div>
  );
}
