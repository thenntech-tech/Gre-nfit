"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { motion } from "framer-motion";
import { nav } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetClose, SheetDescription } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function ActivePill() {
  return (
    <motion.span
      layoutId="nav-active"
      aria-hidden
      className="absolute inset-0 rounded-full bg-forest"
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
    />
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-[background-color,box-shadow] duration-500",
        scrolled ? "bg-paper/85 shadow-[0_8px_30px_-18px_rgb(48_37_33/0.35)] backdrop-blur-xl" : "bg-paper",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="container-site flex h-20 items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label="Gre'nfit home">
          <Image src="/images/grenfit-wordmark.png" alt="Gre'nfit" width={1090} height={233} priority className="h-6 w-auto md:h-7" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full bg-kraft-wash/70 p-1.5">
            {nav.map((item) => {
              const active = isActive(pathname, item.href);
              if ("children" in item) {
                return (
                  <li key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex h-10 items-center gap-1 rounded-full px-4 text-[0.9375rem] font-medium transition-colors",
                        active ? "text-white" : "text-ink hover:text-leaf",
                      )}
                    >
                      {active ? <ActivePill /> : null}
                      <span className="relative">{item.label}</span>
                      <ChevronDown aria-hidden className="relative size-3.5 transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" />
                    </Link>
                    <div className="invisible absolute left-1/2 top-full -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                      <ul className="w-64 rounded-3xl bg-paper p-2 shadow-lift ring-1 ring-ink/5">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              aria-current={pathname === child.href ? "page" : undefined}
                              className={cn(
                                "block rounded-2xl px-4 py-3 text-[0.9375rem] font-medium transition-colors hover:bg-leaf-wash hover:text-leaf",
                                pathname === child.href ? "text-leaf" : "text-ink",
                              )}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              }
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex h-10 items-center rounded-full px-4 text-[0.9375rem] font-medium transition-colors",
                      active ? "text-white" : "text-ink hover:text-leaf",
                    )}
                  >
                    {active ? <ActivePill /> : null}
                    <span className="relative">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/contact">Request a quote</Link>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                className="inline-flex size-11 items-center justify-center rounded-full bg-kraft-wash text-ink transition-colors hover:bg-kraft-soft lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site pages</SheetDescription>
              <div className="flex h-20 items-center px-6">
                <Image src="/images/grenfit-wordmark.png" alt="Gre'nfit" width={1090} height={233} className="h-6 w-auto" />
              </div>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-6 py-6">
                <ul className="space-y-1">
                  {nav.map((item) => (
                    <li key={item.href}>
                      <SheetClose asChild>
                        <Link
                          href={item.href}
                          aria-current={isActive(pathname, item.href) ? "page" : undefined}
                          className={cn(
                            "display block py-2 text-4xl",
                            isActive(pathname, item.href) ? "text-leaf" : "text-ink",
                          )}
                        >
                          {item.label}
                        </Link>
                      </SheetClose>
                      {"children" in item ? (
                        <ul className="mb-3 ml-1 space-y-1 border-l border-line pl-4">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <SheetClose asChild>
                                <Link href={child.href} className="block py-1.5 text-ink-soft hover:text-leaf">
                                  {child.label}
                                </Link>
                              </SheetClose>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="border-t border-line p-6">
                <SheetClose asChild>
                  <Button asChild className="w-full">
                    <Link href="/contact">Request a quote</Link>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
