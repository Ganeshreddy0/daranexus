"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { SERVICE_LOCATIONS } from "@/data/navigation";
import { BookingCartItem, ServiceCategory, ServiceItem, ServiceLocation } from "@/types";

interface MarketplaceContextValue {
  selectedLocation: ServiceLocation;
  setSelectedLocation: (location: ServiceLocation) => void;
  isLocationModalOpen: boolean;
  setIsLocationModalOpen: (open: boolean) => void;

  searchQuery: string;
  setSearchQuery: (query: string) => void;

  activePillar: ServiceCategory["pillar"];
  setActivePillar: (pillar: ServiceCategory["pillar"]) => void;

  activeCategoryId: string;
  setActiveCategoryId: (categoryId: string) => void;

  cart: BookingCartItem[];
  addToCart: (service: ServiceItem) => void;
  decrementFromCart: (serviceId: string) => void;
  removeFromCart: (serviceId: string) => void;
  clearCart: () => void;
  getServiceQuantity: (serviceId: string) => number;
  totalItems: number;
  subtotal: number;

  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  selectedService: ServiceItem | null;
  setSelectedService: (service: ServiceItem | null) => void;

  authModalMode: "login" | "signup" | null;
  setAuthModalMode: (mode: "login" | "signup" | null) => void;

  isPartnerModalOpen: boolean;
  setIsPartnerModalOpen: (open: boolean) => void;

  toastMessage: string | null;
  showToast: (message: string) => void;

  selectCategoryAndScroll: (categoryId: string, pillar?: ServiceCategory["pillar"]) => void;
}

const MarketplaceContext = createContext<MarketplaceContextValue | undefined>(undefined);

export function MarketplaceProvider({ children }: { children: React.ReactNode }) {
  const [selectedLocation, setSelectedLocation] = useState<ServiceLocation>(SERVICE_LOCATIONS[0]);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [activePillar, setActivePillar] = useState<ServiceCategory["pillar"]>("all");
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");

  const [cart, setCart] = useState<BookingCartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [authModalMode, setAuthModalMode] = useState<"login" | "signup" | null>(null);
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (service: ServiceItem) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.service.id === service.id);
        if (existing) {
          return prev.map((item) =>
            item.service.id === service.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [...prev, { service, quantity: 1 }];
      });
      showToast(`Added "${service.title}" to your booking summary`);
    },
    [showToast]
  );

  const decrementFromCart = useCallback((serviceId: string) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.service.id === serviceId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((serviceId: string) => {
    setCart((prev) => prev.filter((item) => item.service.id !== serviceId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const getServiceQuantity = useCallback(
    (serviceId: string) => {
      return cart.find((item) => item.service.id === serviceId)?.quantity ?? 0;
    },
    [cart]
  );

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.service.price * item.quantity, 0),
    [cart]
  );

  const selectCategoryAndScroll = useCallback(
    (categoryId: string, pillar?: ServiceCategory["pillar"]) => {
      setActiveCategoryId(categoryId);
      if (pillar) {
        setActivePillar(pillar);
      }
      const target = document.getElementById("popular-services");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    []
  );

  const value = useMemo<MarketplaceContextValue>(
    () => ({
      selectedLocation,
      setSelectedLocation,
      isLocationModalOpen,
      setIsLocationModalOpen,
      searchQuery,
      setSearchQuery,
      activePillar,
      setActivePillar,
      activeCategoryId,
      setActiveCategoryId,
      cart,
      addToCart,
      decrementFromCart,
      removeFromCart,
      clearCart,
      getServiceQuantity,
      totalItems,
      subtotal,
      isCartOpen,
      setIsCartOpen,
      selectedService,
      setSelectedService,
      authModalMode,
      setAuthModalMode,
      isPartnerModalOpen,
      setIsPartnerModalOpen,
      toastMessage,
      showToast,
      selectCategoryAndScroll,
    }),
    [
      selectedLocation,
      isLocationModalOpen,
      searchQuery,
      activePillar,
      activeCategoryId,
      cart,
      addToCart,
      decrementFromCart,
      removeFromCart,
      clearCart,
      getServiceQuantity,
      totalItems,
      subtotal,
      isCartOpen,
      selectedService,
      authModalMode,
      isPartnerModalOpen,
      toastMessage,
      showToast,
      selectCategoryAndScroll,
    ]
  );

  return <MarketplaceContext.Provider value={value}>{children}</MarketplaceContext.Provider>;
}

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) {
    throw new Error("useMarketplace must be used within a MarketplaceProvider");
  }
  return ctx;
}
