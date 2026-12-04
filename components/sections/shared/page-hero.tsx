import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

export function PageHero({
  crumbs,
  title,
  intro,
  children,
}: {
  crumbs: { label: string; href?: string }[];
  title: string;
  intro: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="px-2 sm:px-3">
      <div className="relative overflow-hidden rounded-[2rem] bg-kraft text-ink sm:rounded-[2.75rem]">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 size-[40rem] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.32),transparent_65%)]" />
        <svg aria-hidden viewBox="0 0 200 120" className="pointer-events-none absolute -bottom-6 right-6 hidden w-80 text-white/30 lg:block">
          <path d="M30 120 C30 10 170 10 170 120" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
        </svg>
        <Reveal className="container-site relative pb-16 pt-10 lg:pb-24 lg:pt-14">
          <nav aria-label="Breadcrumb">
            <ol className="inline-flex flex-wrap items-center gap-1.5 rounded-full bg-white/40 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {i > 0 ? <ChevronRight aria-hidden className="size-3.5" /> : null}
                  {c.href ? (
                    <Link href={c.href} className="hover:text-leaf">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-leaf-deep">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="display mt-8 max-w-5xl text-[3rem] sm:text-7xl lg:text-[5.5rem]">{title}</h1>
          <p className="measure mt-6 text-lg leading-relaxed md:text-xl">{intro}</p>
          {children}
        </Reveal>
      </div>
    </section>
  );
}
