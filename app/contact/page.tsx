import type { Metadata } from "next";
import { site, whatsappHref } from "@/content/site";
import { PageHero } from "@/components/sections/shared/page-hero";
import { EnquiryForm } from "@/components/sections/shared/enquiry-form";

export const metadata: Metadata = {
  title: "Contact and quotes",
  description: "Ask Gre'nfit for samples, bulk pricing or export details for non-woven bags, thermal rolls and bagasse tableware.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { contact } = site;
  const wa = whatsappHref();
  const details = [
    contact.address.length ? { label: "Address", value: contact.address.join(", ") } : null,
    contact.phone ? { label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` } : null,
    { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    wa ? { label: "WhatsApp", value: "Message us on WhatsApp", href: wa } : null,
    { label: "Hours", value: contact.hours },
  ].filter(Boolean) as { label: string; value: string; href?: string }[];

  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        title="Get in touch"
        intro="Ask us about custom orders, samples, bulk pricing or export shipping."
      />
      <section aria-labelledby="contact-title" className="py-20 lg:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 id="contact-title" className="display text-4xl sm:text-5xl">
              Let&apos;s talk about your order
            </h2>
            <p className="mt-5 leading-relaxed text-ink-soft">
              Whether you need a sample, a bulk quote or details about a product, send us a message and we will reply with what you need.
            </p>
            <dl className="mt-10 space-y-2">
              {details.map((d) => (
                <div key={d.label} className="rounded-2xl bg-kraft-wash/60 px-5 py-4">
                  <dt className="text-sm font-semibold text-ink-soft">{d.label}</dt>
                  <dd className="mt-1 text-ink">
                    {d.href ? (
                      <a href={d.href} className="font-semibold text-leaf underline-offset-4 hover:underline">
                        {d.value}
                      </a>
                    ) : (
                      d.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <h3 className="semi-condensed mt-10 text-lg font-bold">Ask us about</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {["Non-woven bags", "Bagasse tableware", "Thermal paper rolls"].map((x) => (
                <li key={x} className="rounded-full bg-leaf-wash px-4 py-2 text-sm font-semibold text-leaf">{x}</li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <div className="rounded-[2rem] bg-leaf-wash p-6 sm:p-10">
              <h2 className="display text-3xl sm:text-4xl">Send an enquiry</h2>
              <p className="mb-8 mt-2 text-ink-soft">Fields marked * are required.</p>
              <EnquiryForm subject="Product enquiry from the Gre'nfit website" askProduct />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
