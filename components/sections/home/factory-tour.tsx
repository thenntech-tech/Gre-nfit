"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Play, X } from "lucide-react";

/** Opens the factory tour video. The YouTube player loads only when the dialog opens. */
export function FactoryTour({ videoId, length, title }: { videoId: string; length: string; title: string }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="group/tour inline-flex h-14 shrink-0 items-center gap-3 self-start rounded-full bg-white pl-2 pr-6 font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5 sm:self-auto">
        <span className="relative flex size-10 items-center justify-center rounded-full bg-leaf text-white">
          <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-leaf/40 motion-reduce:hidden" />
          <Play aria-hidden className="size-3.5 fill-current" />
        </span>
        Watch the factory tour
        <span className="tabular text-sm font-medium text-ink-soft">{length}</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-forest/90 backdrop-blur-sm data-[state=open]:animate-[fade-in_0.3s_ease-out]" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[min(64rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 outline-none data-[state=open]:animate-[pop-in_0.45s_cubic-bezier(0.22,1,0.36,1)]">
          <div className="mb-3 flex items-center justify-between gap-4 text-white">
            <Dialog.Title className="semi-condensed text-lg font-bold">{title}</Dialog.Title>
            <Dialog.Close className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close video">
              <X className="size-5" />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">Factory tour video, {length} minutes</Dialog.Description>
          <div className="relative aspect-video overflow-hidden rounded-[1.5rem] bg-black shadow-lift">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
