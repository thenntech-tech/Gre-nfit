import Image from "next/image";
import { Globe2 } from "lucide-react";
import { markets } from "@/content/home";
import { stats } from "@/content/site";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";

/**
 * Export markets: heading and figures, then every country as a rectangular flag in a
 * slow moving line (pauses on hover, becomes a still wrapped list for reduced motion).
 */
export function Markets() {
  const loop = [...markets, ...markets];
  return (
    <section aria-labelledby="markets-title" className="py-24 lg:py-32">
      <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
        <Reveal className="lg:col-span-7">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-leaf-wash px-3.5 py-1.5 text-sm font-semibold text-leaf">
            <Globe2 aria-hidden className="size-4" /> Global reach
          </p>
          <h2 id="markets-title" className="display text-[2.5rem] sm:text-5xl lg:text-[3.75rem]">
            We export to countries worldwide
          </h2>
          <p className="measure mt-5 text-lg leading-relaxed text-ink-soft">
            Shipped by container from Rajkot, India to retailers, distributors and food businesses across Asia, the Gulf, Africa, Europe and North America.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-5">
          <dl className="grid grid-cols-2 gap-4">
            {[stats.years, stats.countries].map((s, i) => (
              <div key={s.label} className={i === 0 ? "flex flex-col rounded-3xl bg-kraft p-6 text-ink" : "flex flex-col rounded-3xl bg-forest p-6 text-white"}>
                <dt className={i === 0 ? "mt-2 text-sm font-semibold" : "mt-2 text-sm font-semibold text-white/75"}>{s.label}</dt>
                <dd className="display tabular order-first text-6xl">
                  <CountUp value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <div className="group relative mt-14 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <ul
          aria-label="Countries we export to"
          className="flex w-max animate-marquee [animation-duration:32s] [&>li]:mr-4 group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:animate-none"
        >
          {loop.map((m, i) => (
            <li
              key={`${m.code}-${i}`}
              aria-hidden={i >= markets.length}
              title={m.name}
              className="relative aspect-[4/3] h-16 shrink-0 overflow-hidden shadow-soft ring-1 ring-ink/10 transition-transform duration-300 hover:-translate-y-1 sm:h-20 motion-reduce:mb-4 motion-reduce:[&[aria-hidden=true]]:hidden"
            >
              <Image src={`/images/flags/${m.code}.svg`} alt={i >= markets.length ? "" : m.name} fill unoptimized sizes="107px" className="object-cover" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
