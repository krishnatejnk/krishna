import { cva, type VariantProps } from "class-variance-authority";
import { AlertTriangle, Check, X } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const badge = cva("inline-flex items-center gap-1.5 rounded-control px-2 py-0.5 text-meta font-medium [&_svg]:size-3.5", {
  variants: {
    tone: {
      neutral: "bg-panel text-ink-soft",
      good: "bg-good-tint text-good",
      warn: "bg-warn-tint text-warn",
      bad: "bg-bad-tint text-bad",
    },
  },
  defaultVariants: { tone: "neutral" },
});

// Status never relies on colour alone: each tone brings its own icon.
const ICONS = { neutral: null, good: Check, warn: AlertTriangle, bad: X };

export function Badge({ tone, className, children, ...props }: ComponentProps<"span"> & VariantProps<typeof badge>) {
  const Icon = ICONS[tone ?? "neutral"];
  return (
    <span className={cn(badge({ tone }), className)} {...props}>
      {Icon ? <Icon aria-hidden /> : null}
      {children}
    </span>
  );
}
