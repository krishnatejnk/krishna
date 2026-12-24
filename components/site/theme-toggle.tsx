"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing can block storage. The theme still changes for this visit.
    }
  };
  // Both icons render and CSS picks one, so the server never has to guess the theme.
  return (
    <Button variant="quiet" size="icon" onClick={toggle}>
      <Moon aria-hidden className="size-5! dark:hidden" />
      <Sun aria-hidden className="hidden size-5! dark:block" />
      <span className="sr-only">Switch between light and dark</span>
    </Button>
  );
}
