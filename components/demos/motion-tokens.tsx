"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const TOKENS = [
  { name: "fast", ms: 120, className: "duration-fast", use: "Hover, press and leaving" },
  { name: "base", ms: 220, className: "duration-base", use: "Dialogs and small moves" },
  { name: "slow", ms: 420, className: "duration-slow", use: "Sheets and new content" },
];

export function MotionTokens() {
  const [moved, setMoved] = useState(false);
  return (
    <div>
      <ul className="grid gap-5">
        {TOKENS.map(({ name, ms, className, use }) => (
          <li key={name}>
            <p><span className="font-medium">{name}</span> <span className="text-meta text-ink-soft">{ms} ms. {use}</span></p>
            <div className="mt-2 h-8 rounded-control bg-panel">
              {/* The full-width wrapper moves, so the travel stays a cheap transform at any size. */}
              <div className={cn("h-full w-[calc(100%-2rem)] transition-transform ease-move", className, moved && "translate-x-full")}>
                <div className="size-8 rounded-control bg-primary" />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <Button variant="outline" size="small" className="mt-6" onClick={() => setMoved((value) => !value)}>Move them</Button>
    </div>
  );
}
