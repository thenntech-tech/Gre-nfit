import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { getCategory, getProduct, products, productsIn } from "@/content/products";
import { ProductMedia } from "@/components/products/product-media";
import { ProductCard } from "@/components/products/product-card";
import { CtaBand } from "@/components/sections/shared/cta-band";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

type Params = { category: string; slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return products.map((p) => ({ category: p.category, slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category, slug } = await params;
  const p = getProduct(category, slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.summary,
    alternates: { canonical: `/products/${p.category}/${p.slug}` },
    openGraph: { title: `${p.name} | Gre'nfit`, description: p.summary },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { category, slug } = await params;
  const p = getProduct(category, slug);
  const c = getCategory(category);
  if (!p || !c) notFound();
  const related = productsIn(c.slug).filter((r) => r.slug !== p.slug).slice(0, 3);
  const isBag = c.slug === "non-woven-bags";

  return (
    <>
      <section>
        <div className="container-site grid gap-10 py-10 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <Reveal className="lg:col-span-6">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="inline-flex flex-wrap items-center gap-1.5 rounded-full bg-kraft-wash px-4 py-2 text-sm font-semibold text-ink-soft">
                <li><Link href="/" className="hover:text-leaf">Home</Link></li>
                <li aria-hidden><ChevronRight className="size-3.5" /></li>
                <li><Link href="/products" className="hover:text-leaf">Products</Link></li>
                <li aria-hidden><ChevronRight className="size-3.5" /></li>
                <li><Link href={`/products/${c.slug}`} className="hover:text-leaf">{c.navLabel}</Link></li>
              </ol>
            </nav>
            <ProductMedia
              photo={p.photo}
              drawing={p.drawing}
              alt={p.name}
              className={p.photo ? "aspect-[4/3] overflow-hidden rounded-[2rem] bg-kraft-wash" : "aspect-square rounded-[2rem] bg-kraft-wash p-8 sm:p-12"}
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8 lg:pt-16">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-leaf px-3 py-1 text-sm font-semibold text-white">{p.badge}</span>
              <span className="rounded-full bg-leaf-wash px-3 py-1 text-sm font-semibold text-leaf">{c.name}</span>
            </div>
            <h1 className="display mt-4 text-[2.75rem] sm:text-6xl">{p.name}</h1>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">{p.summary}</p>

            <dl className="mt-8 grid grid-cols-2 gap-2">
              <div className="rounded-2xl bg-kraft-wash/70 p-4">
                <dt className="text-sm text-ink-soft">{isBag ? "Fabric weight" : "Specification"}</dt>
                <dd className="semi-condensed tabular mt-1 text-xl font-bold">{p.spec}</dd>
              </div>
              <div className="rounded-2xl bg-kraft-wash/70 p-4">
                <dt className="text-sm text-ink-soft">Customisation</dt>
                <dd className="semi-condensed mt-1 text-xl font-bold">{isBag ? "Size, colour, print" : "Size on request"}</dd>
              </div>
            </dl>

            <h2 className="semi-condensed mt-10 text-lg font-bold">Features</h2>
            <ul className="mt-3 space-y-2.5">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-leaf text-white">
                    <Check aria-hidden className="size-3.5" strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <h2 className="semi-condensed mt-8 text-lg font-bold">Used by</h2>
            <p className="mt-2 text-ink-soft">{p.uses.join(", ")}</p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/contact">
                  Get a quote <ArrowRight aria-hidden />
                </Link>
              </Button>
              {isBag ? (
                <Button asChild size="lg" variant="outline">
                  <Link href="/#design-your-bag">Design this bag</Link>
                </Button>
              ) : null}
            </div>
          </Reveal>
        </div>
      </section>

      {related.length ? (
        <section aria-labelledby="related-title" className="px-2 sm:px-3">
          <div className="rounded-[2rem] bg-leaf-wash py-20 sm:rounded-[2.75rem] lg:py-24">
          <div className="container-site">
            <h2 id="related-title" className="display text-[2.5rem] sm:text-5xl">
              More {c.inSentence}
            </h2>
            <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <RevealItem key={r.slug}>
                  <ProductCard product={r} className="bg-paper/70" />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
          </div>
        </section>
      ) : null}

      <CtaBand title={c.cta.title} body={c.cta.body} secondary={{ label: "All products", href: "/products" }} />
    </>
  );
}
