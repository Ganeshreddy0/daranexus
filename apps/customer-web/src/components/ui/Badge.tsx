import React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "default"
  | "teal"
  | "amber"
  | "slate"
  | "emerald"
  | "outline";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-slate-900 text-white",
  teal: "bg-teal-50 text-teal-800 border border-teal-200/80",
  amber: "bg-amber-50 text-amber-800 border border-amber-200/80",
  slate: "bg-slate-100 text-slate-700 border border-slate-200/80",
  emerald: "bg-emerald-600 text-white shadow-sm",
  outline: "bg-white/90 text-slate-700 border border-slate-200 backdrop-blur-sm",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-tight",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
