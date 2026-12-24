"use client";

import { Slider as Radix } from "radix-ui";
import { cn } from "@/lib/utils";

export function Slider({ label, className, ...props }: { label: string } & Omit<Radix.SliderProps, "children">) {
  return (
    <Radix.Root className={cn("relative flex h-11 w-full touch-none items-center", className)} {...props}>
      <Radix.Track className="relative h-1.5 grow rounded-full bg-line-strong">
        <Radix.Range className="absolute h-full rounded-full bg-primary" />
      </Radix.Track>
      <Radix.Thumb aria-label={label} className="block size-6 rounded-full border-2 border-ground bg-primary shadow-sm" />
    </Radix.Root>
  );
}
