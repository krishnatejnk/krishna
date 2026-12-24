"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { ThemeToggle } from "./theme-toggle";

const LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/system", label: "Design system" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const followedLink = useRef(false);
  return (
    <header className="sticky top-0 z-40 border-b bg-ground">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-lead font-semibold tracking-tight">Krishna Tej</Link>
        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden sm:flex">
            {LINKS.map(({ href, label }) => (
              <Button key={href} asChild variant="quiet" size="small" className="font-medium">
                <Link href={href}>{label}</Link>
              </Button>
            ))}
          </nav>
          <ThemeToggle />
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="quiet" size="icon" className="sm:hidden">
                <Menu aria-hidden className="size-5!" />
                <span className="sr-only">Open menu</span>
              </Button>
            </DialogTrigger>
            <DialogContent
              as="sheet"
              title="Menu"
              onCloseAutoFocus={(event) => {
                // Closing normally returns focus to the menu button. After a link, that would undo the jump.
                if (followedLink.current) event.preventDefault();
                followedLink.current = false;
              }}
            >
              <nav aria-label="Main" className="mt-4 grid">
                {LINKS.map(({ href, label }) => (
                  <DialogClose key={href} asChild>
                    <Link href={href} onClick={() => (followedLink.current = true)} className="border-b py-3.5 font-display text-title font-semibold last:border-b-0">{label}</Link>
                  </DialogClose>
                ))}
              </nav>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
