import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/content/products";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

/** All 10 catalogue products as large cards: two per row from tablet up (5 full rows), one per row on phones. */
export function Catalogue() {
  return (
    <section id="catalogue" aria-labelledby="catalogue-title" className="py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          id="catalogue-title"
          label="Product catalogue"
          title="Explore our export packaging range"
          intro="Factory-direct sustainable packaging manufactured in Rajkot, India and exported to 50+ countries worldwide."
          align="split"
        />
        <RevealGroup stagger={0.06} className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
          {products.map((p) => (
            <RevealItem key={p.slug} className="h-full">
              <ProductCard product={p} size="lg" />
            </RevealItem>
          ))}
        </RevealGroup>
        <div className="mt-12 flex justify-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/products">
              Browse by category <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
