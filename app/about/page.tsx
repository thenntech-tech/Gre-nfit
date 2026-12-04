import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Compass, Eye, Gem } from "lucide-react";
import { aboutCopy } from "@/content/about";
import { stats } from "@/content/site";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaBand } from "@/components/sections/shared/cta-band";
import { Clients } from "@/components/sections/shared/clients";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/motion/count-up";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "About us",
  description: "Gre'nfit is the eco-packaging brand of Pangea International, a Rajkot manufacturer exporting non-woven bags, thermal rolls and bagasse tableware to 50+ countries.",
  alternates: { canonical: "/about" },
};

const purposeIcons = [Compass, Eye, Gem];

export default function AboutPage() {
  const figures = [stats.countries, stats.productsExported, stats.clients, stats.years];
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About us" }]}
        title="About Gre'nfit"
        intro="15+ years of excellence in sustainable packaging manufacturing and global export, from Pangea International."
      />

      <section aria-labelledby="who-title" className="py-24 lg:py-32">
        <div className="container-site grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-12">
          <Reveal className="relative lg:col-span-5">
            <div className="relative aspect-square overflow-hidden rounded-[2rem] rounded-t-[999px] bg-white shadow-lift">
              <Image src="/images/factory-showcase.jpg" alt="Gre'nfit non-woven bags, bagasse tableware and thermal rolls" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <dl className="mt-3 grid grid-cols-2 gap-3">
              {[stats.years, stats.countries].map((s, i) => (
                <div key={s.label} className={i === 0 ? "flex flex-col rounded-[1.5rem] bg-forest p-5 text-white" : "flex flex-col rounded-[1.5rem] bg-kraft p-5"}>
                  <dt className="mt-1 text-xs font-semibold opacity-80">{s.label}</dt>
                  <dd className="display tabular order-first text-4xl">
                    <CountUp value={s.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-leaf-wash px-3.5 py-1.5 text-sm font-semibold text-leaf">
              <span aria-hidden className="size-1.5 rounded-full bg-leaf" /> Who we are
            </p>
            <h2 id="who-title" className="display text-[2.5rem] sm:text-5xl lg:text-[3.75rem]">
              Building a greener tomorrow
            </h2>
            <div className="measure mt-7 space-y-5 text-lg leading-relaxed text-ink-soft">
              {aboutCopy.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <dl className="mt-10 grid gap-3 sm:grid-cols-2">
              {aboutCopy.pillars.map((p) => (
                <div key={p.title} className="rounded-3xl bg-kraft-wash/60 p-5">
                  <dt className="semi-condensed text-lg font-bold text-ink">{p.title}</dt>
                  <dd className="mt-1 text-ink-soft">{p.body}</dd>
                </div>
              ))}
            </dl>
            <Button asChild variant="ink" size="lg" className="mt-10">
              <Link href="/contact">
                Work with us <ArrowRight aria-hidden />
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="purpose-title" className="px-2 sm:px-3">
        <div className="rounded-[2rem] bg-leaf-wash py-24 sm:rounded-[2.75rem] lg:py-32">
          <div className="container-site">
            <SectionHeading id="purpose-title" label="Our purpose" title="Mission, vision and values" align="center" />
            <RevealGroup className="mt-14 grid gap-4 md:grid-cols-3">
              {aboutCopy.purpose.map((p, i) => {
                const Icon = purposeIcons[i];
                return (
                  <RevealItem as="article" key={p.title} className="rounded-[2rem] bg-paper p-8 shadow-soft transition-transform duration-500 hover:-translate-y-1.5 lg:p-10">
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-leaf text-white">
                      <Icon aria-hidden className="size-6" strokeWidth={1.75} />
                    </span>
                    <h3 className="display mt-7 text-4xl text-ink">{p.title}</h3>
                    <p className="mt-4 text-lg leading-relaxed text-ink-soft">{p.body}</p>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </div>
        </div>
      </section>

      <section aria-labelledby="numbers-title" className="px-2 py-2 sm:px-3 sm:py-3">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest py-20 text-white sm:rounded-[2.75rem] lg:py-24">
          <div aria-hidden className="pointer-events-none absolute -right-32 -top-40 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(0_126_53/0.55),transparent_65%)]" />
          <div className="container-site relative">
            <SectionHeading id="numbers-title" label="Our impact" title="Numbers that speak" tone="onDark" />
            <RevealGroup as="dl" className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {figures.map((f) => (
                <RevealItem key={f.label} className="flex flex-col rounded-[1.75rem] bg-white/[0.06] p-6 ring-1 ring-white/10 lg:p-8">
                  <dt className="mt-3 text-white/70">{f.label}</dt>
                  <dd className="display tabular order-first text-6xl text-kraft lg:text-7xl">
                    <CountUp value={f.value} />
                  </dd>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      <section aria-labelledby="why-title" className="py-24 lg:py-32">
        <div className="container-site">
          <SectionHeading id="why-title" label="Why Gre'nfit" title="Your trusted packaging partner" intro="We go beyond manufacturing to build long-term partnerships." align="split" />
          <RevealGroup as="ul" className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {aboutCopy.why.map((w) => (
              <RevealItem as="li" key={w.title} className="rounded-[1.75rem] bg-kraft-wash/60 p-7 transition-[background-color,transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:bg-paper hover:shadow-lift lg:p-8">
                <span className="flex size-10 items-center justify-center rounded-full bg-leaf text-white">
                  <Check aria-hidden className="size-5" strokeWidth={2.5} />
                </span>
                <h3 className="semi-condensed mt-5 text-xl font-bold text-ink">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{w.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaBand
        title="Ready to partner with Gre'nfit?"
        body="Tell us what you need and we will reply with options, samples and pricing."
        primary={{ label: "Contact us", href: "/contact" }}
        secondary={{ label: "View products", href: "/products" }}
      />
      <Clients />
    </>
  );
}
