import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { productHref, type Product } from "@/content/products";
import { cn } from "@/lib/utils";
import { ProductMedia } from "./product-media";

/** Catalogue card: a fixed 4:3 photo frame on top, text below, link pinned to the bottom. */
export function ProductCard({
  product,
  size = "md",
  headingLevel = "h3",
  className,
}: {
  product: Product;
  /** "lg" is the large catalogue card: bigger photo, text set in two columns on wider screens. */
  size?: "md" | "lg";
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const lg = size === "lg";
  const H = headingLevel;
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-[1.75rem] bg-kraft-wash/60 p-2 transition-[background-color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:bg-paper hover:shadow-lift has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-fit",
        className,
      )}
    >
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-[1.35rem] bg-paper">
        <ProductMedia
          photo={product.photo}
          drawing={product.drawing}
          alt={product.name}
          sizes={lg ? "(min-width: 1280px) 36rem, (min-width: 768px) 48vw, 100vw" : "(min-width: 1280px) 18rem, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"}
          className="absolute inset-0 p-6"
        />
        <span className={cn("absolute left-3 top-3 flex flex-wrap gap-1.5", lg && "sm:left-4 sm:top-4")}>
          <span className="rounded-full bg-leaf px-2.5 py-1 text-xs font-semibold text-white">{product.badge}</span>
          <span className="tabular rounded-full bg-kraft-wash px-2.5 py-1 text-xs font-semibold text-ink">{product.spec}</span>
        </span>
        <span
          aria-hidden
          className="absolute bottom-3 right-3 flex size-10 translate-y-2 items-center justify-center rounded-full bg-forest text-white opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <div className={cn("flex flex-1 flex-col px-4 pb-4 pt-5", lg && "lg:grid lg:grid-cols-[1.15fr_1fr] lg:gap-x-8 lg:px-5 lg:pb-5 lg:pt-6")}>
        <div>
        <H className={cn("semi-condensed font-bold leading-tight text-ink", lg ? "text-2xl" : "text-xl")}>
          <Link href={productHref(product)} className="after:absolute after:inset-0 after:rounded-[1.75rem] focus-visible:outline-none">
            {product.name}
          </Link>
        </H>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">{product.summary}</p>
        </div>
        <div className="flex flex-1 flex-col">
        <ul className={cn("mt-5 flex flex-wrap gap-1.5", lg && "lg:mt-1")}>
          {product.features.map((f) => (
            <li key={f} className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink ring-1 ring-ink/10 group-hover:bg-leaf-wash">
              {f}
            </li>
          ))}
        </ul>
        <span className="mt-auto pt-6 text-sm font-semibold text-leaf">View specifications</span>
        </div>
      </div>
    </article>
  );
}
