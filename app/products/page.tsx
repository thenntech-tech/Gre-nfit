import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { categories, productsIn, productHref } from "@/content/products";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaBand } from "@/components/sections/shared/cta-band";
import { Clients } from "@/components/sections/shared/clients";
import { ProductMedia } from "@/components/products/product-media";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our products",
  description: "Custom printed non-woven bags, POS thermal paper rolls and sugarcane bagasse tableware from Gre'nfit by Pangea International.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
        title="Our product range"
        intro="Three product lines for retail counters and food businesses, each made to order and ready for bulk or export shipping."
      />
      <div className="space-y-2 py-2 sm:space-y-3 sm:py-3">
        {categories.map((c, i) => {
          const items = productsIn(c.slug);
          const flip = i % 2 === 1;
          return (
            <section key={c.slug} aria-labelledby={`${c.slug}-title`} className="px-2 sm:px-3">
              <div className={cn("rounded-[2rem] py-20 sm:rounded-[2.75rem] lg:py-24", flip ? "bg-leaf-wash" : "bg-paper")}>
                <div className="container-site grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
                  <Reveal className={cn("lg:col-span-6", flip && "lg:order-last lg:col-start-7")}>
                    <div className="relative mx-auto aspect-square w-full max-w-[34rem] overflow-hidden rounded-[2rem] bg-white shadow-lift">
                      <ProductMedia photo={c.photo} drawing={c.drawing} alt={c.name} className="absolute inset-0 p-10" sizes="(min-width: 1024px) 50vw, 100vw" />
                      <span className="tabular absolute left-5 top-5 rounded-full bg-forest px-3.5 py-1.5 text-sm font-semibold text-white">Product line {c.number}</span>
                    </div>
                  </Reveal>
                  <Reveal delay={0.1} className={cn("lg:col-span-5", flip ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-8")}>
                    <h2 id={`${c.slug}-title`} className="display text-[2.5rem] sm:text-5xl lg:text-6xl">
                      {c.name}
                    </h2>
                    <div className="mt-6 space-y-4 leading-relaxed text-ink-soft">
                      {c.intro.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                    <h3 className="semi-condensed mt-8 text-lg font-bold text-ink">In this range</h3>
                    <ul className="mt-3 space-y-2">
                      {items.map((p) => (
                        <li key={p.slug}>
                          <Link
                            href={productHref(p)}
                            className="group flex items-center justify-between gap-4 rounded-2xl bg-kraft-wash/60 px-4 py-3 text-ink transition-colors hover:bg-forest hover:text-white"
                          >
                            <span className="font-semibold">{p.name}</span>
                            <span className="flex shrink-0 items-center gap-2 text-sm text-ink-mute group-hover:text-white/75">
                              <span className="tabular">{p.spec}</span>
                              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Button asChild variant="ink" size="lg">
                        <Link href={`/products/${c.slug}`}>
                          Full details <ArrowRight aria-hidden />
                        </Link>
                      </Button>
                      <Button asChild variant="outline" size="lg">
                        <Link href="/contact">Get a quote</Link>
                      </Button>
                    </div>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>
      <CtaBand
        title="Need a custom order or bulk quote?"
        body="Tell us the product, size and quantity, and we will reply with pricing and lead times."
        secondary={{ label: "Design a bag", href: "/#design-your-bag" }}
      />
      <Clients />
    </>
  );
}
