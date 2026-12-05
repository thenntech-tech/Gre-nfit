"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { categoryLabel, gallery, galleryFilters, type GalleryFilter, type GalleryItem } from "@/content/gallery";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

const ratio: Record<GalleryItem["shape"], string> = {
  panorama: "21 / 9",
  landscape: "4 / 3",
  square: "1 / 1",
  portrait: "2 / 3",
};

const pad = (n: number) => String(n).padStart(2, "0");

export function Gallery() {
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(1);

  const items = useMemo(() => (filter === "all" ? gallery : gallery.filter((g) => g.category === filter)), [filter]);
  const count = (id: GalleryFilter) => (id === "all" ? gallery.length : gallery.filter((g) => g.category === id).length);

  const step = useCallback(
    (s: number) => {
      setDir(s);
      setOpen((i) => (i === null ? i : (i + s + items.length) % items.length));
    },
    [items.length],
  );

  return (
    <>
      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-6">
        <LayoutGroup id="gallery-filter">
          <div role="tablist" aria-label="Filter photographs" className="grid w-full grid-cols-2 gap-1 rounded-[1.5rem] bg-kraft-wash p-1.5 sm:flex sm:w-auto sm:flex-wrap sm:rounded-full">
            {galleryFilters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={cn("relative rounded-[1.1rem] px-4 py-2.5 text-sm font-semibold transition-colors sm:rounded-full sm:px-5", active ? "text-white" : "text-ink hover:text-leaf")}
                >
                  {active ? <motion.span layoutId="gallery-pill" transition={{ duration: 0.45, ease }} className="absolute inset-0 rounded-[1.1rem] bg-forest sm:rounded-full" /> : null}
                  <span className="relative">
                    {f.label}
                    <span className={cn("tabular ml-1.5 text-xs", active ? "text-white/60" : "text-ink-mute")}>{pad(count(f.id))}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
        <p className="tabular text-sm text-ink-mute" aria-live="polite">
          {pad(items.length)} photographs
        </p>
      </div>

      {/* Masonry grid: keeps each photo's proportions and leaves no gaps */}
      <ul className="mt-10 columns-2 gap-3 md:columns-3 lg:gap-4">
        <AnimatePresence initial={false}>
          {items.map((item, i) => (
            <motion.li
              key={item.src}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease }}
              style={{ aspectRatio: ratio[item.shape] }}
              className={cn("mb-3 break-inside-avoid lg:mb-4", item.shape === "panorama" && "[column-span:all]")}
            >
              <button
                type="button"
                onClick={() => {
                  setDir(1);
                  setOpen(i);
                }}
                aria-label={`Open photo: ${item.title}`}
                className={cn(
                  "group relative block h-full w-full overflow-hidden rounded-[1.25rem] ring-1 ring-ink/[0.06] sm:rounded-[1.75rem]",
                  item.fit === "contain" ? "bg-white" : "bg-kraft-wash",
                )}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className={cn(
                    "transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]",
                    item.fit === "contain" ? "object-contain p-[6%]" : "object-cover",
                  )}
                />
                {/* Caption: always visible on phones, shown on hover or focus elsewhere */}
                <span className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 opacity-100 transition-all duration-500 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100 sm:inset-x-4 sm:bottom-4">
                  <span className="min-w-0 rounded-2xl bg-white/90 px-3.5 py-2 text-left shadow-soft backdrop-blur-md">
                    <span className="block truncate text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-leaf">{categoryLabel[item.category]}</span>
                    <span className="semi-condensed block truncate text-sm font-bold text-ink sm:text-base">{item.title}</span>
                  </span>
                  <span className="hidden size-10 shrink-0 items-center justify-center rounded-full bg-white/90 text-ink shadow-soft backdrop-blur-md sm:flex">
                    <Maximize2 aria-hidden className="size-4" />
                  </span>
                </span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <Lightbox items={items} index={open} dir={dir} onClose={() => setOpen(null)} onStep={step} onPick={(i) => { setDir(i > (open ?? 0) ? 1 : -1); setOpen(i); }} />
    </>
  );
}

function Lightbox({
  items,
  index,
  dir,
  onClose,
  onStep,
  onPick,
}: {
  items: GalleryItem[];
  index: number | null;
  dir: number;
  onClose: () => void;
  onStep: (s: number) => void;
  onPick: (i: number) => void;
}) {
  const item = index === null ? null : items[index];

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, onStep]);

  return (
    <Dialog.Root open={index !== null} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#0c120f]/95 backdrop-blur-md data-[state=open]:animate-[fade-in_0.35s_ease-out]" />
        <Dialog.Content aria-describedby={undefined} className="fixed inset-0 z-50 flex flex-col text-white outline-none data-[state=open]:animate-[fade-in_0.35s_ease-out]">
          {item && index !== null ? (
            <>
              <div className="flex items-center justify-between gap-4 px-4 pt-4 sm:px-8 sm:pt-6">
                <p className="tabular text-sm font-semibold tracking-[0.14em] text-white/60">
                  <span className="text-white">{pad(index + 1)}</span> / {pad(items.length)}
                </p>
                <Dialog.Close className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20" aria-label="Close gallery">
                  <X className="size-5" />
                </Dialog.Close>
              </div>

              <div className="relative min-h-0 flex-1">
                <AnimatePresence initial={false} custom={dir} mode="popLayout">
                  <motion.div
                    key={item.src}
                    custom={dir}
                    variants={{
                      enter: (d: number) => ({ opacity: 0, x: d * 60 }),
                      center: { opacity: 1, x: 0 },
                      exit: (d: number) => ({ opacity: 0, x: d * -60 }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.5, ease }}
                    drag={items.length > 1 ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.4}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -70) onStep(1);
                      else if (info.offset.x > 70) onStep(-1);
                    }}
                    className="absolute inset-4 cursor-grab active:cursor-grabbing sm:inset-x-24 sm:inset-y-6"
                  >
                    <div className={cn("relative mx-auto h-full max-w-6xl overflow-hidden rounded-[1.5rem]", item.fit === "contain" && "bg-white")}>
                      <Image src={item.src} alt={item.alt} fill sizes="100vw" priority draggable={false} className={cn("select-none object-contain", item.fit === "contain" && "p-[4%]")} />
                    </div>
                  </motion.div>
                </AnimatePresence>

                {items.length > 1 ? (
                  <>
                    <button type="button" onClick={() => onStep(-1)} aria-label="Previous photo" className="absolute left-6 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 sm:flex">
                      <ArrowLeft className="size-5" />
                    </button>
                    <button type="button" onClick={() => onStep(1)} aria-label="Next photo" className="absolute right-6 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 sm:flex">
                      <ArrowRight className="size-5" />
                    </button>
                  </>
                ) : null}
              </div>

              <div className="flex flex-col gap-5 px-4 pb-5 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:pb-7">
                <div className="min-w-0">
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-[#7fd19c]">{categoryLabel[item.category]}</p>
                  <Dialog.Title className="semi-condensed mt-1 text-xl font-bold sm:text-2xl">{item.title}</Dialog.Title>
                  <p className="mt-1 text-sm text-white/65">{item.caption}</p>
                </div>
                {items.length > 1 ? (
                  <div className="flex shrink-0 gap-2 overflow-x-auto pb-1">
                    {items.map((t, i) => (
                      <button
                        key={t.src}
                        type="button"
                        onClick={() => onPick(i)}
                        aria-label={`Show ${t.title}`}
                        aria-current={i === index}
                        className={cn(
                          "relative size-14 shrink-0 overflow-hidden rounded-xl transition-all duration-300 sm:size-16",
                          t.fit === "contain" ? "bg-white" : "bg-white/10",
                          i === index ? "opacity-100 ring-2 ring-white ring-offset-2 ring-offset-[#0c120f]" : "opacity-45 hover:opacity-80",
                        )}
                      >
                        <Image src={t.src} alt="" fill sizes="64px" className={cn(t.fit === "contain" ? "object-contain p-1" : "object-cover")} />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
