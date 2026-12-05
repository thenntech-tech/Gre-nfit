import type { Metadata } from "next";
import { PageHero } from "@/components/sections/shared/page-hero";
import { CtaBand } from "@/components/sections/shared/cta-band";
import { Gallery } from "@/components/gallery/gallery";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs of Gre'nfit non-woven bags, POS thermal paper rolls and sugarcane bagasse tableware by Pangea International.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
        title="Gallery"
        intro="A closer look at what we make: non-woven bags, thermal paper rolls and sugarcane bagasse tableware."
      />
      <section aria-label="Photographs" className="py-16 lg:py-24">
        <Reveal className="container-site">
          <Gallery />
        </Reveal>
      </section>
      <CtaBand
        title="Like what you see?"
        body="Tell us the product, size and quantity and we will reply with samples, a mock-up and a price."
        secondary={{ label: "Browse products", href: "/products" }}
      />
    </>
  );
}
