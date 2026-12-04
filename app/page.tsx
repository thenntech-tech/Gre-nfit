import { Hero } from "@/components/sections/home/hero";
import { Ticker } from "@/components/sections/home/ticker";
import { Markets } from "@/components/sections/home/markets";
import { AboutSplit } from "@/components/sections/home/about-split";
import { Catalogue } from "@/components/sections/home/catalogue";
import { Facility } from "@/components/sections/home/facility";
import { BagDesigner } from "@/components/sections/home/bag-designer";
import { Industries } from "@/components/sections/home/industries";
import { Testimonials } from "@/components/sections/home/testimonials";
import { Clients } from "@/components/sections/shared/clients";
import { site } from "@/content/site";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: `${site.url}/images/grenfit-logo-original.jpeg`,
    description: site.description,
    email: site.contact.email,
    telephone: site.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.contact.address.slice(0, 2).join(", "),
      addressLocality: "Rajkot",
      addressRegion: "Gujarat",
      postalCode: "360007",
      addressCountry: "IN",
    },
    parentOrganization: { "@type": "Organization", name: site.parent, url: "https://pangeainternationals.com/" },
    sameAs: site.social.map((s) => s.href),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Ticker />
      <Markets />
      <AboutSplit />
      <Catalogue />
      <Facility />
      <BagDesigner />
      <Industries />
      <Testimonials />
      <Clients />
    </>
  );
}
