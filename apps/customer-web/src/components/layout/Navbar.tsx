"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Menu,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Trash2,
} from "lucide-react";
import { NAV_LINKS } from "@/data/navigation";
import { useMarketplace } from "@/context/MarketplaceContext";
import { LocationSelector } from "@/components/common/LocationSelector";
import { SearchBar } from "@/components/common/SearchBar";
import { Button } from "@/components/common/Button";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { formatCurrency } from "@/lib/utils";

export function Navbar() {
  const {
    totalItems,
    subtotal,
    cart,
    addToCart,
    decrementFromCart,
    removeFromCart,
    clearCart,
    isCartOpen,
    setIsCartOpen,
    selectedService,
    setSelectedService,
    authModalMode,
    setAuthModalMode,
    selectedLocation,
    toastMessage,
    showToast,
  } = useMarketplace();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState("Today, 4:00 PM");
  const [promoApplied, setPromoApplied] = useState(false);
  const [authPhoneOrEmail, setAuthPhoneOrEmail] = useState("");
  const [authFullName, setAuthFullName] = useState("");

  const discountAmount = promoApplied ? Math.min(Math.round(subtotal * 0.25), 350) : 0;
  const finalTotal = Math.max(subtotal - discountAmount, 0);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <a href="#" className="flex shrink-0 items-center gap-2.5">
            <img
              src="/icons/dara-nexus-mark.svg"
              alt="Dara Nexus logo"
              className="h-9 w-9 rounded-xl shadow-sm"
            />
            <div className="leading-none">
              <span className="block text-lg font-extrabold tracking-tight text-slate-900">
                Dara <span className="text-teal-700">Nexus</span>
              </span>
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400 sm:block">
                Verified Home Care
              </span>
            </div>
          </a>

          {/* Desktop Location + Search */}
          <div className="hidden flex-1 items-center gap-3 lg:flex lg:max-w-2xl">
            <LocationSelector />
            <SearchBar variant="navbar" className="flex-1" />
          </div>

          {/* Desktop Nav Links & Actions */}
          <div className="hidden items-center gap-2 xl:gap-4 lg:flex">
            <nav aria-label="Primary Navigation" className="hidden items-center gap-5 xl:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold text-slate-600 transition hover:text-teal-700"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open booking summary"
              className="relative inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 text-sm font-semibold text-slate-800 transition hover:border-teal-300 hover:bg-teal-50/40"
            >
              <ShoppingBag className="h-4 w-4 text-teal-700" />
              <span className="hidden sm:inline">Bookings</span>
              {totalItems > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-teal-600 px-1.5 text-[11px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </button>

            <Button
              variant="ghost"
              size="sm"
              className="text-sm font-semibold"
              onClick={() => setAuthModalMode("login")}
            >
              Log in
            </Button>
            <Button
              variant="secondary"
              size="sm"
              className="h-10 px-4 text-sm"
              onClick={() => setAuthModalMode("signup")}
            >
              Sign up
            </Button>
          </div>

          {/* Mobile / Tablet Quick Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open booking summary"
              className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800"
            >
              <ShoppingBag className="h-4 w-4 text-teal-700" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-teal-600 px-1 text-[10px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* Service Quick-View Detail Modal */}
      <Modal
        isOpen={Boolean(selectedService)}
        onClose={() => setSelectedService(null)}
        maxWidthClassName="max-w-2xl"
      >
        {selectedService && (
          <div className="space-y-5">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-slate-100">
              <img
                src={selectedService.image}
                alt={selectedService.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute left-4 top-4 flex items-center gap-2">
                {selectedService.badge && <Badge variant="emerald">{selectedService.badge}</Badge>}
                <Badge variant="outline">
                  <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
                  {selectedService.rating} ({selectedService.reviewCount})
                </Badge>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                {selectedService.categoryName}
              </p>
              <h3 className="mt-1 text-2xl font-extrabold text-slate-900">
                {selectedService.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {selectedService.description}
              </p>
            </div>

            <div className="grid gap-2.5 rounded-2xl border border-slate-100 bg-slate-50 p-4 sm:grid-cols-2">
              {selectedService.highlights.map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" />
                  <span>{item}</span>
                </div>
              ))}
              <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <Clock className="h-4 w-4 shrink-0 text-teal-600" />
                <span>Estimated duration: {selectedService.duration}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <ShieldCheck className="h-4 w-4 shrink-0 text-teal-600" />
                <span>{selectedService.warranty}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
              <div>
                <span className="text-xs text-slate-500">Transparent fixed price</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-900">
                    {formatCurrency(selectedService.price)}
                  </span>
                  {selectedService.originalPrice && (
                    <span className="text-sm text-slate-400 line-through">
                      {formatCurrency(selectedService.originalPrice)}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  onClick={() => setSelectedService(null)}
                >
                  Close
                </Button>
                <Button
                  variant="primary"
                  onClick={() => {
                    addToCart(selectedService);
                    setSelectedService(null);
                    setIsCartOpen(true);
                  }}
                >
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Booking Summary Drawer / Modal */}
      <Modal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        title="Your Booking Summary"
        subtitle={`Serving ${selectedLocation.area}, ${selectedLocation.city} • Est. arrival ${selectedLocation.etaMinutes} mins`}
        maxWidthClassName="max-w-lg"
      >
        {cart.length === 0 ? (
          <div className="py-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h4 className="mt-4 text-base font-bold text-slate-900">Your booking bag is empty</h4>
            <p className="mt-1 text-sm text-slate-500">
              Add any service card to preview transparent pricing and slot scheduling.
            </p>
            <Button
              variant="primary"
              className="mt-5"
              onClick={() => setIsCartOpen(false)}
            >
              Browse Services
            </Button>
          </div>
        ) : (
          <div className="space-y-5">
            <ul className="divide-y divide-slate-100">
              {cart.map(({ service, quantity }) => (
                <li key={service.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-12 w-12 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-900">{service.title}</p>
                      <p className="text-xs text-slate-500">
                        {formatCurrency(service.price)} • {service.duration}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <div className="inline-flex h-8 items-center rounded-lg border border-slate-200 bg-slate-50">
                      <button
                        type="button"
                        onClick={() => decrementFromCart(service.id)}
                        aria-label="Decrease"
                        className="flex h-full w-7 cursor-pointer items-center justify-center text-slate-600 hover:text-slate-900"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-2 text-xs font-bold text-slate-900">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => addToCart(service)}
                        aria-label="Increase"
                        className="flex h-full w-7 cursor-pointer items-center justify-center text-slate-600 hover:text-slate-900"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(service.id)}
                      aria-label="Remove item"
                      className="cursor-pointer p-1.5 text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                Preferred Arrival Window
              </p>
              <div className="grid grid-cols-3 gap-2">
                {["In 25 mins", "Today, 4:00 PM", "Tomorrow, 10 AM"].map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`cursor-pointer rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
                      selectedSlot === slot
                        ? "border-teal-600 bg-teal-50 text-teal-800"
                        : "border-slate-200 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-dashed border-teal-300 bg-teal-50/50 px-4 py-2.5">
              <div>
                <p className="text-xs font-bold text-teal-900">First-booking offer: DARA25</p>
                <p className="text-[11px] text-teal-700">Save 25% up to ₹350</p>
              </div>
              <button
                type="button"
                onClick={() => setPromoApplied((prev) => !prev)}
                className="cursor-pointer rounded-full bg-teal-600 px-3 py-1 text-xs font-bold text-white hover:bg-teal-700"
              >
                {promoApplied ? "Applied" : "Apply"}
              </button>
            </div>

            <div className="space-y-1.5 border-t border-slate-100 pt-3 text-sm">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between font-medium text-emerald-700">
                  <span>Promo (DARA25)</span>
                  <span>-{formatCurrency(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-extrabold text-slate-900">
                <span>Total Due (Pay after service)</span>
                <span>{formatCurrency(finalTotal)}</span>
              </div>
            </div>

            <Button
              variant="primary"
              fullWidth
              size="lg"
              onClick={() => {
                clearCart();
                setPromoApplied(false);
                setIsCartOpen(false);
                showToast(`Demo booking confirmed for ${selectedSlot} in ${selectedLocation.city}!`);
              }}
            >
              Confirm Demo Booking • {formatCurrency(finalTotal)}
            </Button>
          </div>
        )}
      </Modal>

      {/* Demo Login / Sign Up Modal */}
      <Modal
        isOpen={Boolean(authModalMode)}
        onClose={() => setAuthModalMode(null)}
        title={authModalMode === "signup" ? "Create your Dara Nexus account" : "Welcome back"}
        subtitle="Frontend preview mode — instant local sign-in with zero backend required."
        maxWidthClassName="max-w-md"
      >
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const label =
              authModalMode === "signup"
                ? `Welcome to Dara Nexus${authFullName ? `, ${authFullName}` : ""}!`
                : "Signed in to Dara Nexus preview!";
            setAuthModalMode(null);
            setAuthFullName("");
            setAuthPhoneOrEmail("");
            showToast(label);
          }}
        >
          {authModalMode === "signup" && (
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Full Name
              </label>
              <input
                type="text"
                required
                value={authFullName}
                onChange={(e) => setAuthFullName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-4 focus:ring-teal-500/10"
              />
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
              Email or Mobile Number
            </label>
            <input
              type="text"
              required
              value={authPhoneOrEmail}
              onChange={(e) => setAuthPhoneOrEmail(e.target.value)}
              placeholder="name@example.com or +91 98765 43210"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:outline-none focus:ring-4 focus:ring-teal-500/10"
            />
          </div>

          <Button type="submit" variant="primary" fullWidth size="lg">
            {authModalMode === "signup" ? "Create Free Account" : "Continue to Dara Nexus"}
          </Button>

          <p className="text-center text-xs text-slate-500">
            {authModalMode === "signup" ? "Already have an account?" : "New to Dara Nexus?"}{" "}
            <button
              type="button"
              onClick={() =>
                setAuthModalMode(authModalMode === "signup" ? "login" : "signup")
              }
              className="cursor-pointer font-bold text-teal-700 hover:underline"
            >
              {authModalMode === "signup" ? "Log in" : "Sign up"}
            </button>
          </p>
        </form>
      </Modal>

      {/* Global Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-2.5 rounded-2xl border border-teal-500/30 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-2xl"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
