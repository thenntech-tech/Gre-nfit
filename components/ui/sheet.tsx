"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetClose = Dialog.Close;
export const SheetTitle = Dialog.Title;
export const SheetDescription = Dialog.Description;

export function SheetContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Dialog.Content>) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-forest/40 backdrop-blur-sm data-[state=open]:animate-[fade-in_0.3s_ease-out]" />
      <Dialog.Content
        className={cn(
          "fixed inset-y-2 right-2 z-50 flex w-[min(24rem,calc(100vw-1rem))] flex-col overflow-hidden rounded-[2rem] bg-paper shadow-lift outline-none data-[state=open]:animate-[sheet-in_0.45s_cubic-bezier(0.22,1,0.36,1)]",
          className,
        )}
        {...props}
      >
        {children}
        <Dialog.Close
          className="absolute right-5 top-5 inline-flex size-11 items-center justify-center rounded-full bg-kraft-wash text-ink hover:bg-kraft-soft"
          aria-label="Close menu"
        >
          <X className="size-5" />
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  );
}
