import Image from "next/image";
import { clients } from "@/content/home";
import { Reveal } from "@/components/motion/reveal";

/** Client logos in a slow marquee that pauses on hover and stays still for reduced motion. */
export function Clients() {
  const loop = [...clients, ...clients];
  return (
    <section aria-labelledby="clients-title" className="py-20 lg:py-24">
      <Reveal className="container-site text-center">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-leaf-wash px-3.5 py-1.5 text-sm font-semibold text-leaf">
          <span aria-hidden className="size-1.5 rounded-full bg-leaf" /> Our valued clients
        </p>
        <h2 id="clients-title" className="display mx-auto max-w-3xl text-4xl sm:text-5xl">
          Trusted by leading brands and global retailers
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
          Partnering with hypermarkets, supermarkets, food chains and banks across 50+ countries.
        </p>
      </Reveal>
      <div className="group relative mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <ul className="flex w-max animate-marquee [&>li]:mr-4 group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:animate-none">
          {loop.map((c, i) => (
            <li
              key={`${c.name}-${i}`}
              aria-hidden={i >= clients.length}
              className="flex h-24 w-64 shrink-0 items-center justify-center rounded-3xl bg-kraft-wash/60 px-6 motion-reduce:[&[aria-hidden=true]]:hidden"
            >
              <Image src={c.logo} alt={i >= clients.length ? "" : c.name} width={260} height={72} className="h-auto w-full max-w-[13rem]" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
