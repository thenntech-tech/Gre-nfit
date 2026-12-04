import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { aboutPoints } from "@/content/home";
import { stats } from "@/content/site";
import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";

export function AboutSplit() {
  const figures = [
    { value: stats.years.value, label: "Years manufacturing" },
    { value: stats.countries.value, label: "Export destinations" },
    { value: stats.bags.value, label: stats.bags.label },
    { value: stats.quality.value, label: stats.quality.label },
  ];
  return (
    <section aria-labelledby="about-title" className="px-2 sm:px-3">
      <div className="rounded-[2rem] bg-leaf-wash py-24 sm:rounded-[2.75rem] lg:py-32">
        <div className="container-site grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-12">
          <Reveal className="relative lg:col-span-5">
            <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-white shadow-lift">
              <Image src="/images/factory-showcase.jpg" alt="Gre'nfit bags, bagasse tableware and thermal rolls" fill sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover" />
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-3">
              {figures.map((f, i) => (
                <div key={f.label} className={i === 0 ? "flex flex-col rounded-[1.5rem] bg-forest p-5 text-white" : "flex flex-col rounded-[1.5rem] bg-paper p-5"}>
                  <dt className={i === 0 ? "mt-1 text-xs font-semibold text-white/75" : "mt-1 text-xs font-semibold text-ink-soft"}>{f.label}</dt>
                  <dd className="display tabular order-first text-4xl">
                    <CountUp value={f.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-paper px-3.5 py-1.5 text-sm font-semibold text-leaf">
              <span aria-hidden className="size-1.5 rounded-full bg-leaf" /> Gre&apos;nfit by Pangea International
            </p>
            <h2 id="about-title" className="display text-[2.5rem] sm:text-5xl lg:text-[3.75rem]">
              Exporting eco-packaging to 50+ countries worldwide
            </h2>
            <div className="measure mt-7 space-y-5 text-lg leading-relaxed text-ink-soft">
              <p>
                Gre&apos;nfit is the eco-packaging brand of Pangea International. We combine automated machinery with certified sustainable materials to make non-woven bags, sugarcane bagasse tableware and POS thermal rolls for businesses around the world.
              </p>
              <p>
                Our production lines in Rajkot, Gujarat use 100% virgin polypropylene and clean agricultural sugarcane pulp. Every order meets international standards for tensile strength, food safety and precision slitting.
              </p>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {aboutPoints.map((p) => (
                <li key={p} className="flex gap-3 rounded-2xl bg-paper/80 p-4 text-[0.9375rem] text-ink">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                    <Check aria-hidden className="size-3.5" strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild variant="ink" size="lg">
                <Link href="/about">
                  Learn more about us <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">Request a factory audit</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
