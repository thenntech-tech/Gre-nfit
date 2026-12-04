import Image from "next/image";
import { facility } from "@/content/home";
import { SectionHeading } from "@/components/ui/section-heading";
import { CountUp } from "@/components/motion/count-up";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { FactoryTour } from "./factory-tour";

/** Manufacturing facility: plant photo, factory tour video and four plant facts. */
export function Facility() {
  return (
    <section id="factory" aria-labelledby="factory-title" className="px-2 sm:px-3">
      <div className="relative overflow-hidden rounded-[2rem] bg-forest py-24 text-white sm:rounded-[2.75rem] lg:py-32">
        <div aria-hidden className="pointer-events-none absolute -left-48 top-1/3 size-[36rem] rounded-full bg-[radial-gradient(circle,rgb(0_126_53/0.45),transparent_65%)]" />
        <div className="container-site relative">
          <SectionHeading id="factory-title" label="Manufacturing facility" title={facility.title} intro={facility.intro} align="split" tone="onDark" />

          <Reveal className="relative mt-14 overflow-hidden rounded-[2rem]">
            <div className="relative aspect-[16/10] sm:aspect-[16/9]">
              <Image
                src="/images/factory-hero.jpg"
                alt="Gre'nfit non-woven bags in several colours and styles"
                fill
                sizes="(min-width: 1280px) 1200px, 100vw"
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-t from-forest via-forest/20 to-transparent sm:block" />
            </div>
            <div className="flex flex-col gap-5 bg-forest-soft p-5 sm:absolute sm:inset-x-0 sm:bottom-0 sm:flex-row sm:items-end sm:justify-between sm:bg-transparent sm:p-8">
              <div>
                <p className="semi-condensed text-2xl font-bold">{facility.unit}</p>
                <p className="mt-1 max-w-md text-white/80">{facility.unitDetail}</p>
              </div>
              <FactoryTour videoId={facility.videoId} length={facility.videoLength} title={facility.unit} />
            </div>
          </Reveal>

          <RevealGroup as="ul" className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facility.features.map((f) => (
              <RevealItem
                as="li"
                key={f.title}
                className="rounded-[1.75rem] bg-white/[0.06] p-6 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/[0.1]"
              >
                <p className="display tabular text-4xl text-kraft lg:text-[2.75rem]">
                  <CountUp value={f.value} />
                </p>
                <h3 className="semi-condensed mt-4 text-xl font-bold">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-white/70">{f.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
