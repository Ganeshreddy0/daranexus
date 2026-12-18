"use client";

import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { FOOTER_COLUMNS, SERVICE_LOCATIONS } from "@/data/navigation";
import { useMarketplace } from "@/context/MarketplaceContext";

export function Footer() {
  const { setSelectedLocation, showToast } = useMarketplace();

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand & Contact Info */}
          <div className="lg:col-span-4">
            <a href="#" className="inline-flex items-center gap-2.5">
              <img
                src="/icons/dara-nexus-mark.svg"
                alt="Dara Nexus"
                className="h-9 w-9 rounded-xl"
              />
              <div>
                <span className="block text-lg font-extrabold tracking-tight text-white">
                  Dara <span className="text-teal-400">Nexus</span>
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Precision Home Services
                </span>
              </div>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Connecting modern households with Academy-certified technicians, spa therapists, and
              home care specialists under transparent pricing and a 90-day warranty.
            </p>

            <div className="mt-6 space-y-2.5 text-xs text-slate-400">
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-teal-400" />
                <span>concierge@daranexus.com</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-teal-400" />
                <span>+91 80 4568 9200 (7 AM – 10 PM Daily)</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-teal-400" />
                <span>100 Feet Road, Indiranagar, Bengaluru 560038</span>
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2.5">
              {[
                {
                  label: "Instagram",
                  path: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z",
                },
                {
                  label: "LinkedIn",
                  path: "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z",
                },
                {
                  label: "X",
                  path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
                },
                {
                  label: "YouTube",
                  path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
                },
              ].map(({ label, path }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  onClick={() => showToast(`Opening Dara Nexus ${label} (demo preview)`)}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-800 bg-slate-900 text-slate-400 transition hover:border-teal-500/50 hover:text-teal-300"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d={path} />
                  </svg>
                </button>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">Company</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_COLUMNS.company.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-slate-400 transition hover:text-teal-300"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Top Categories
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_COLUMNS.categories.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-slate-400 transition hover:text-teal-300"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                For Partners
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_COLUMNS.partners.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-slate-400 transition hover:text-teal-300"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <p className="text-xs font-bold uppercase tracking-wider text-white">
                  Serving Cities
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {SERVICE_LOCATIONS.map((loc) => (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => {
                        setSelectedLocation(loc);
                        showToast(`Switched active hub to ${loc.city}`);
                      }}
                      className="cursor-pointer rounded-full border border-slate-800 bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-slate-400 transition hover:border-teal-500/40 hover:text-teal-300"
                    >
                      {loc.city}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Dara Nexus Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#why-choose-us" className="hover:text-slate-300">
              Privacy Policy
            </a>
            <a href="#why-choose-us" className="hover:text-slate-300">
              Terms of Service
            </a>
            <a href="#faq" className="hover:text-slate-300">
              Warranty Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
