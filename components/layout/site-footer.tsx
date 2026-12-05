import Image from "next/image";
import Link from "next/link";
import { categories } from "@/content/products";
import { site, whatsappHref } from "@/content/site";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Design your bag", href: "/#design-your-bag" },
  { label: "Product catalogue", href: "/products" },
  { label: "Gallery", href: "/gallery" },
  { label: "Factory tour", href: "/#factory" },
  { label: "Contact and quotes", href: "/contact" },
];

/** The footer sits on the kraft colour the logo was designed for. */
export function SiteFooter() {
  const { contact } = site;
  const wa = whatsappHref();
  return (
    <footer className="px-2 pb-2 text-ink sm:px-3 sm:pb-3">
      <div className="relative overflow-hidden rounded-[2rem] bg-kraft sm:rounded-[2.75rem]">
      <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 size-[32rem] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.28),transparent_65%)]" />
      <div className="container-site relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr] lg:gap-10 lg:py-20">
        <div>
          <Link href="/" aria-label="Gre'nfit home" className="inline-block">
            <Image src="/images/grenfit-lockup.png" alt="Gre'nfit: a small initiative towards the green world." width={1449} height={352} className="h-auto w-64" />
          </Link>
          <p className="mt-6 max-w-xs leading-relaxed">
            Sustainable packaging solutions for global business. Gre&apos;nfit is a brand of {site.parent}.
          </p>
          {site.social.length ? (
            <ul className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="inline-flex h-10 items-center rounded-full bg-white/35 px-4 transition-colors hover:bg-forest hover:text-white" rel="noopener" target="_blank">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <nav aria-labelledby="footer-quick">
          <h2 id="footer-quick" className="semi-condensed text-lg font-bold">
            Quick links
          </h2>
          <ul className="mt-4 space-y-2.5">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-leaf-deep hover:underline hover:underline-offset-4">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-products">
          <h2 id="footer-products" className="semi-condensed text-lg font-bold">
            Our products
          </h2>
          <ul className="mt-4 space-y-2.5">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/products/${c.slug}`} className="transition-colors hover:text-leaf-deep hover:underline hover:underline-offset-4">
                  {c.navLabel}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/products" className="transition-colors hover:text-leaf-deep hover:underline hover:underline-offset-4">
                All products
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="semi-condensed text-lg font-bold">Get in touch</h2>
          <address className="mt-4 space-y-3 not-italic leading-relaxed">
            {contact.address.length ? (
              <p>
                {contact.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            ) : null}
            {contact.phone ? (
              <p>
                <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-leaf-deep hover:underline hover:underline-offset-4">
                  {contact.phone}
                </a>
              </p>
            ) : null}
            <p>
              <a href={`mailto:${contact.email}`} className="transition-colors hover:text-leaf-deep hover:underline hover:underline-offset-4">
                {contact.email}
              </a>
            </p>
            {wa ? (
              <p>
                <a href={wa} className="transition-colors hover:text-leaf-deep hover:underline hover:underline-offset-4" rel="noopener" target="_blank">
                  WhatsApp us
                </a>
              </p>
            ) : null}
          </address>
        </div>
      </div>
      <div className="container-site relative pb-6">
        <div className="flex flex-col items-center gap-1.5 rounded-[1.5rem] bg-white/30 px-5 py-4 text-center text-sm leading-relaxed sm:flex-row sm:justify-between sm:rounded-full sm:px-6 sm:text-left">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p>Eco-friendly manufacturer and exporter, Rajkot, India.</p>
        </div>
      </div>
      </div>
    </footer>
  );
}
