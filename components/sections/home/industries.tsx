import Link from "next/link";
import { CakeSlice, Pill, Shirt, ShoppingCart, Ticket, Wrench } from "lucide-react";
import { industries } from "@/content/home";
import { products, productHref } from "@/content/products";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";

const icons = { cake: CakeSlice, shirt: Shirt, cart: ShoppingCart, pill: Pill, wrench: Wrench, ticket: Ticket };

export function Industries() {
  return (
    <section aria-labelledby="industries-title" className="py-24 lg:py-32">
      <div className="container-site">
        <SectionHeading
          id="industries-title"
          label="By industry"
          title="Bags engineered for the way you use them"
          intro="Fabric strength, handles, ultrasonic seals and flexo inks are matched to your exact commercial use."
          align="split"
        />
        <RevealGroup as="ul" className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => {
            const product = products.find((p) => p.slug === ind.product)!;
            const Icon = icons[ind.icon];
            return (
              <RevealItem
                as="li"
                key={ind.title}
                className="group relative flex flex-col rounded-[1.75rem] bg-kraft-wash/60 p-7 transition-[background-color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:bg-paper hover:shadow-lift lg:p-8"
              >
                <span className="flex size-14 items-center justify-center rounded-2xl bg-paper text-leaf shadow-soft transition-colors duration-500 group-hover:bg-leaf group-hover:text-white">
                  <Icon aria-hidden className="size-6" strokeWidth={1.75} />
                </span>
                <h3 className="semi-condensed mt-6 text-2xl font-bold leading-tight text-ink">{ind.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{ind.body}</p>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {ind.points.map((pt) => (
                    <li key={pt} className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink ring-1 ring-ink/10 group-hover:bg-leaf-wash">
                      {pt}
                    </li>
                  ))}
                </ul>
                <Link
                  href={productHref(product)}
                  className="mt-auto pt-7 text-sm font-semibold text-leaf after:absolute after:inset-0 after:rounded-[1.75rem] group-hover:underline group-hover:underline-offset-4"
                >
                  View specifications<span className="sr-only"> for {ind.title.toLowerCase()}</span>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
