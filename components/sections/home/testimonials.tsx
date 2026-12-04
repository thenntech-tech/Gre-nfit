"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/content/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const tones = ["bg-forest text-white", "bg-kraft text-ink", "bg-leaf-wash text-ink"];

/** Client stories in a swipeable, scroll-snapping carousel with previous/next buttons. */
export function Testimonials() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  useEffect(update, []);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 360) + 16), behavior: "smooth" });
  };

  return (
    <section aria-labelledby="stories-title" className="overflow-hidden py-24 lg:py-32">
      <div className="container-site">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="stories-title"
            label="Client stories"
            title="Trusted by businesses worldwide"
            intro="What clients across supermarkets, restaurants and retail chains say about Pangea International, the company behind Gre'nfit."
          />
          <div className="flex shrink-0 gap-2">
            {([-1, 1] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => scroll(d)}
                disabled={d === -1 ? edge.start : edge.end}
                aria-label={d === -1 ? "Previous reviews" : "Next reviews"}
                className="inline-flex size-12 items-center justify-center rounded-full bg-kraft-wash text-ink transition-[background-color,opacity,transform] duration-300 hover:bg-forest hover:text-white active:scale-95 disabled:opacity-35 disabled:hover:bg-kraft-wash disabled:hover:text-ink"
              >
                {d === -1 ? <ChevronLeft aria-hidden className="size-5" /> : <ChevronRight aria-hidden className="size-5" />}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div>
        <ul
          ref={track}
          onScroll={update}
          aria-label="Client reviews"
          className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-[max(1.25rem,calc((100vw-78rem)/2+2.5rem))] pb-4 [scroll-padding-inline:max(1.25rem,calc((100vw-78rem)/2+2.5rem))] [scrollbar-width:none] md:px-[max(2rem,calc((100vw-78rem)/2+2.5rem))] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((t, i) => (
            <li key={t.name} className={cn("flex w-[85%] shrink-0 snap-start flex-col rounded-[2rem] p-8 sm:w-[26rem] lg:p-9", tones[i % tones.length])}>
              <figure className="flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <div role="img" aria-label="Rated 5 out of 5" className={cn("flex gap-1", i % 3 === 0 ? "text-kraft" : "text-leaf")}>
                    {Array.from({ length: 5 }, (_, k) => (
                      <Star key={k} aria-hidden className="size-4 fill-current" />
                    ))}
                  </div>
                  <Quote aria-hidden className="size-8 opacity-25" />
                </div>
                <blockquote className="mb-8 mt-6 text-lg leading-relaxed">
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3">
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-12 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                      i % 3 === 0 ? "bg-white/15" : "bg-paper",
                    )}
                  >
                    {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </span>
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className={cn("block text-sm", i % 3 === 0 ? "text-white/70" : "text-ink-soft")}>
                      {t.role}, {t.company}, {t.country}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
