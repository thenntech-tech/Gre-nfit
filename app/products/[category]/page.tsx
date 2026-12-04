import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { categories, getCategory, productsIn } from "@/content/products";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaBand } from "@/components/sections/shared/cta-band";
import { Clients } from "@/components/sections/shared/clients";
import { SpecTable } from "@/components/products/spec-table";
import { ProductCard } from "@/components/products/product-card";
import { ProductMedia } from "@/components/products/product-media";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

type Params = { category: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const c = getCategory((await params).category);
  if (!c) return {};
  return {
    title: c.name,
    description: c.heroLine,
    alternates: { canonical: `/products/${c.slug}` },
    openGraph: { title: `${c.name} | Gre'nfit`, description: c.heroLine },
  };
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const c = getCategory((await params).category);
  if (!c) notFound();
  const items = productsIn(c.slug);
  const others = categories.filter((o) => o.slug !== c.slug);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: c.navLabel }]}
        title={c.name}
        intro={c.heroLine}
      >
        <ul aria-label="Variants" className="mt-10 flex flex-wrap gap-2">
          {c.variants.map((v) => (
            <li key={v} className="rounded-full bg-white/45 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
              {v}
            </li>
          ))}
        </ul>
      </PageHero>

      <section aria-labelledby="overview-title" className="py-24 lg:py-32">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-12">
          <Reveal className="lg:col-span-6">
            <div className="relative mx-auto aspect-square w-full max-w-[34rem] overflow-hidden rounded-[2rem] bg-white shadow-lift">
              <ProductMedia photo={c.photo} drawing={c.drawing} alt={c.name} className="absolute inset-0 p-10" sizes="(min-width: 1024px) 50vw, 100vw" priority />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
            <h2 id="overview-title" className="display text-[2.5rem] sm:text-5xl">
              About our {c.inSentence}
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
              {c.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/contact">
                  Get a custom quote <ArrowRight aria-hidden />
                </Link>
              </Button>
              {c.slug === "non-woven-bags" ? (
                <Button asChild variant="outline" size="lg">
                  <Link href="/#design-your-bag">Design your bag</Link>
                </Button>
              ) : null}
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="range-title" className="px-2 sm:px-3">
        <div className="rounded-[2rem] bg-leaf-wash py-24 sm:rounded-[2.75rem] lg:py-28">
          <div className="container-site">
            <SectionHeading id="range-title" label="The range" title={`All ${c.inSentence}`} intro="Choose a product to see its full specifications." align="split" />
            <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => (
                <RevealItem key={p.slug}>
                  <ProductCard product={p} className="bg-paper/70" />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      <section aria-labelledby="why-title" className="py-24 lg:py-32">
        <div className="container-site">
          <SectionHeading id="why-title" title={`Why choose our ${c.inSentence}`} align="center" />
          <RevealGroup as="ul" className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.why.map((w) => (
              <RevealItem as="li" key={w.title} className="rounded-[1.75rem] bg-kraft-wash/60 p-7 transition-[background-color,transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:bg-paper hover:shadow-lift">
                <span className="flex size-10 items-center justify-center rounded-full bg-leaf text-white">
                  <Check aria-hidden className="size-5" strokeWidth={2.5} />
                </span>
                <h3 className="semi-condensed mt-5 text-xl font-bold">{w.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{w.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section aria-labelledby="spec-title" className="pb-24 lg:pb-32">
        <div className="container-site">
          <SectionHeading id="spec-title" label="Specifications" title={c.table.caption} />
          <Reveal>
            <SpecTable table={c.table} className="mt-12" />
          </Reveal>
        </div>
      </section>

      <CtaBand title={c.cta.title} body={c.cta.body} secondary={{ label: `See ${others[0].inSentence}`, href: `/products/${others[0].slug}` }} />
      <Clients />
    </>
  );
}
