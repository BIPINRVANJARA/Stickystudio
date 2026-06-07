import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "slab" | "card" | "pill" | "chip" | "dark";

interface Props extends HTMLAttributes<HTMLDivElement> {
  variant?: Variant;
}

const variantClass: Record<Variant, string> = {
  slab: "glass rounded-[2rem] p-8 md:p-12",
  card: "glass rounded-2xl p-5",
  pill: "glass rounded-full px-5 py-2",
  chip: "glass rounded-full px-3 py-1 text-xs",
  dark: "glass-dark rounded-[2rem] p-8 md:p-12",
};

export const GlassPanel = forwardRef<HTMLDivElement, Props>(
  ({ variant = "slab", className, ...rest }, ref) => (
    <div ref={ref} className={cn("relative", variantClass[variant], className)} {...rest} />
  ),
);
GlassPanel.displayName = "GlassPanel";
