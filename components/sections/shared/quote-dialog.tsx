"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { EnquiryForm } from "./enquiry-form";

export function QuoteDialog({
  open,
  onOpenChange,
  title,
  subject,
  summary,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subject: string;
  summary: { label: string; value: string }[];
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-forest/50 backdrop-blur-sm data-[state=open]:animate-[fade-in_0.3s_ease-out]" />
        <Dialog.Content className="fixed inset-x-2 bottom-2 z-50 max-h-[92dvh] overflow-y-auto overscroll-contain rounded-[2rem] bg-paper p-6 shadow-lift outline-none sm:inset-auto sm:left-1/2 sm:top-1/2 sm:w-[min(44rem,calc(100vw-2rem))] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:p-10 sm:data-[state=open]:animate-[pop-in_0.45s_cubic-bezier(0.22,1,0.36,1)]">
          <Dialog.Title className="display pr-10 text-4xl sm:text-5xl">{title}</Dialog.Title>
          <Dialog.Description className="mt-3 text-ink-soft">
            Check your choices, add your details and we will reply with a mock-up and a price.
          </Dialog.Description>
          <dl className="mt-6 grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
            {summary.map((s) => (
              <div key={s.label} className="rounded-2xl bg-kraft-wash px-4 py-3">
                <dt className="text-ink-soft">{s.label}</dt>
                <dd className="mt-0.5 font-semibold break-words text-ink">{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8">
            <EnquiryForm subject={subject} summary={summary} submitLabel="Send design and get a quote" onCancel={() => onOpenChange(false)} />
          </div>
          <Dialog.Close className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-kraft-wash hover:bg-kraft-soft" aria-label="Close">
            <X className="size-5" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
