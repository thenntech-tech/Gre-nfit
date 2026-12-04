import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function CtaBand({
  title,
  body,
  primary = { label: "Request a quote", href: "/contact" },
  secondary,
}: {
  title: string;
  body: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section aria-labelledby="cta-title" className="px-2 py-2 sm:px-3 sm:py-3">
      <div className="relative overflow-hidden rounded-[2rem] bg-forest text-white sm:rounded-[2.75rem]">
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-40 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(0_126_53/0.6),transparent_65%)]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-48 left-1/4 size-[28rem] rounded-full bg-[radial-gradient(circle,rgb(190_162_125/0.25),transparent_65%)]" />
        <Reveal className="container-site relative grid gap-8 py-20 lg:grid-cols-12 lg:items-end lg:py-24">
          <div className="lg:col-span-8">
            <h2 id="cta-title" className="display text-[2.5rem] sm:text-5xl lg:text-6xl">
              {title}
            </h2>
            <p className="measure mt-4 text-lg text-white/80">{body}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Button asChild variant="onDark" size="lg">
              <Link href={primary.href}>
                {primary.label} <ArrowRight aria-hidden />
              </Link>
            </Button>
            {secondary ? (
              <Button asChild variant="outlineOnDark" size="lg">
                <Link href={secondary.href}>{secondary.label}</Link>
              </Button>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
