"use client";

import { ToggleGroup } from "radix-ui";
import { cn } from "@/lib/utils";

/** Pick exactly one of a few. Arrow keys move between options. */
export function Segmented<T extends string>({
  label,
  value,
  onChange,
  options,
  className,
}: {
  label: string;
  value: T;
  onChange: (value: T) => void;
  options: readonly { value: T; label: string }[];
  className?: string;
}) {
  return (
    <ToggleGroup.Root
      type="single"
      aria-label={label}
      value={value}
      // Radix sends "" when the active item is pressed again; one option always stays on.
      onValueChange={(next) => next && onChange(next as T)}
      className={cn("inline-flex flex-wrap gap-1 rounded-control bg-panel p-1", className)}
    >
      {options.map((option) => (
        <ToggleGroup.Item
          key={option.value}
          value={option.value}
          className="min-h-11 rounded-[4px] px-3.5 text-meta font-medium text-ink-soft transition-colors duration-fast hover:text-ink data-[state=on]:bg-primary data-[state=on]:text-on-primary sm:min-h-9"
        >
          {option.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
