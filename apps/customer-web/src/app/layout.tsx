import type { Metadata } from "next";
import { MarketplaceProvider } from "@/context/MarketplaceContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dara Nexus | Precision Home Care, Repairs & Wellness Marketplace",
  description:
    "Book Academy-certified home cleaning, salon & spa, AC servicing, plumbing, and smart home upgrades with transparent pricing and a 90-day warranty.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-white text-slate-900">
        <MarketplaceProvider>{children}</MarketplaceProvider>
      </body>
    </html>
  );
}
