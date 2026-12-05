"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { heroSlides } from "@/content/home";
import { categories } from "@/content/products";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const DURATION = 3000;

/**
 * Hero: a rounded kraft panel (the logo's own field) with the product photo in an
 * arch that echoes a bag's loop handle. Slides advance every 5 s with a progress bar;
 * choosing a tab restarts the timer from that slide.
 */
export function Hero() {
  const [index, setIndex] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const slide = heroSlides[index];
  const category = categories.find((c) => c.slug === slide.category)!;

  const go = useCallback((i: number) => setIndex((i + heroSlides.length) % heroSlides.length), []);

  useEffect(() => {
    const t = setTimeout(() => go(index + 1), DURATION);
    return () => clearTimeout(t);
  }, [index, go]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const map: Record<string, number> = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: heroSlides.length - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = (map[e.key] + heroSlides.length) % heroSlides.length;
    go(next);
    tabsRef.current[next]?.focus();
  };

  const words = slide.title.split(" ");

  return (
    <section aria-label="Product lines" className="px-2 pb-2 sm:px-3 sm:pb-3">
      <div
        className="relative overflow-hidden rounded-[2rem] bg-kraft text-ink sm:rounded-[2.75rem]"
      >
        {/* soft light from the top right, like light across kraft paper */}
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[42rem] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.32),transparent_65%)]" />

        <div className="container-site relative grid gap-14 pb-8 pt-12 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-10 lg:pt-20">
          <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${index}`} className="flex flex-col justify-center lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={slide.category} exit={{ opacity: 0, y: -12, transition: { duration: 0.25 } }}>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease }}
                  className="inline-flex items-center gap-2 rounded-full bg-white/45 px-4 py-1.5 text-sm font-semibold backdrop-blur-sm"
                >
                  <span aria-hidden className="size-1.5 rounded-full bg-leaf" />
                  {slide.kicker}
                </motion.p>
                <h1 className="display mt-6 text-[3.25rem] sm:text-7xl lg:text-[6rem] xl:text-[6.75rem]">
                  {words.map((w, i) => (
                    <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
                      <motion.span
                        className="inline-block"
                        initial={{ y: "105%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.8, ease, delay: 0.08 + i * 0.07 }}
                      >
                        {w}
                        {i < words.length - 1 ? " " : ""}
                      </motion.span>
                    </span>
                  ))}
                </h1>
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease, delay: 0.35 }}
                  className="measure mt-7 text-lg leading-relaxed md:text-xl"
                >
                  {slide.body}
                </motion.p>
                <motion.ul
                  initial="hidden"
                  animate="show"
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.45 } } }}
                  aria-label="Key highlights"
                  className="mt-7 flex flex-wrap gap-2"
                >
                  {slide.highlights.map((h) => (
                    <motion.li
                      key={h}
                      variants={{ hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease } } }}
                      className="rounded-full border border-ink/15 bg-white/30 px-3.5 py-1.5 text-sm font-semibold"
                    >
                      {h}
                    </motion.li>
                  ))}
                </motion.ul>
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease, delay: 0.55 }}
                  className="mt-9 flex flex-wrap gap-3"
                >
                  <Button asChild variant="ink" size="lg">
                    <Link href="/contact">
                      Request a quote <ArrowRight aria-hidden />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href={`/products/${category.slug}`}>See {category.inSentence}</Link>
                  </Button>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative flex flex-col justify-center lg:col-span-5">
            <div className="mx-auto w-full max-w-[24rem] sm:max-w-[28rem] lg:max-w-[30rem]">
            <div className="relative aspect-square w-full">
              <AnimatePresence initial={false}>
                <motion.div
                  key={slide.photo}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease }}
                  className="absolute inset-0 overflow-hidden rounded-[2rem] rounded-t-[10rem] bg-white shadow-lift"
                >
                  <Image
                    src={slide.photo}
                    alt={slide.title}
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1024px) 30rem, (min-width: 640px) 28rem, 24rem"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.dl key={slide.category} className="mt-4 grid grid-cols-2 gap-3">
                  {slide.notes.map((n, i) => (
                    <motion.div
                      key={n.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0.2 } }}
                      transition={{ duration: 0.6, ease, delay: 0.5 + i * 0.12 }}
                      className="rounded-2xl bg-white/45 px-4 py-3 backdrop-blur-sm"
                    >
                      <dt className="semi-condensed text-base font-bold leading-tight">{n.title}</dt>
                      <dd className="text-sm text-ink-soft">{n.body}</dd>
                    </motion.div>
                  ))}
                </motion.dl>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="container-site relative pb-6 pt-10 sm:pb-8 lg:pt-4">
          <div className="rounded-full bg-white/35 p-1.5 backdrop-blur-sm">
            <div role="tablist" aria-label="Choose a product line" className="grid grid-cols-3 gap-1">
              {heroSlides.map((s, i) => {
                const selected = i === index;
                return (
                  <button
                    key={s.category}
                    ref={(el) => {
                      tabsRef.current[i] = el;
                    }}
                    id={`${baseId}-tab-${i}`}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => go(i)}
                    onKeyDown={onKey}
                    className={cn(
                      "relative overflow-hidden rounded-full px-2 py-2.5 text-center text-xs font-bold transition-colors sm:py-3 sm:text-sm",
                      selected ? "text-white" : "text-ink/75 hover:bg-white/40 hover:text-ink",
                    )}
                  >
                    {selected ? (
                      <motion.span layoutId="hero-tab" aria-hidden className="absolute inset-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 380, damping: 34 }} />
                    ) : null}
                    {selected ? (
                      <motion.span
                        key={`progress-${index}`}
                        aria-hidden
                        className="absolute inset-y-0 left-0 rounded-full bg-white/15"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: DURATION / 1000, ease: "linear" }}
                      />
                    ) : null}
                    <span className="semi-condensed relative">{s.tab}</span>
                  </button>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
