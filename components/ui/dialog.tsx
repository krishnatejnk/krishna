"use client";

import { X } from "lucide-react";
import { Dialog as Radix } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const Dialog = Radix.Root;
export const DialogTrigger = Radix.Trigger;
export const DialogClose = Radix.Close;

type ContentProps = ComponentProps<typeof Radix.Content> & {
  /** `dialog` sits in the middle; `sheet` drops from the top edge. */
  as?: "dialog" | "sheet";
  title: string;
  description?: string;
};

export function DialogContent({ as = "dialog", title, description, className, children, ...props }: ContentProps) {
  return (
    <Radix.Portal>
      <Radix.Overlay className="fixed inset-0 z-50 grid overflow-y-auto bg-scrim data-[state=closed]:animate-overlay-out data-[state=open]:animate-overlay-in">
        <Radix.Content
          {...(description ? {} : { "aria-describedby": undefined })}
          className={cn(
            "relative bg-raised text-ink outline-none",
            as === "dialog" &&
              "m-auto w-[min(100%-2rem,32rem)] rounded-panel p-6 data-[state=closed]:animate-dialog-out data-[state=open]:animate-dialog-in",
            as === "sheet" &&
              "w-full self-start px-5 pt-3 pb-8 data-[state=closed]:animate-sheet-out data-[state=open]:animate-sheet-in",
            className,
          )}
          {...props}
        >
          <div className="flex items-start justify-between gap-4">
            <Radix.Title className="pt-1.5 text-title">{title}</Radix.Title>
            <Radix.Close className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-control hover:bg-panel">
              <X aria-hidden className="size-5" />
              <span className="sr-only">Close</span>
            </Radix.Close>
          </div>
          {description ? <Radix.Description className="mt-1 text-ink-soft">{description}</Radix.Description> : null}
          {children}
        </Radix.Content>
      </Radix.Overlay>
    </Radix.Portal>
  );
}
