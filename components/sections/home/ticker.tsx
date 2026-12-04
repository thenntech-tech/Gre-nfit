import { tickerItems } from "@/content/home";

/** A slow band of what Gre'nfit supplies. Pauses on hover; static for reduced motion. */
export function Ticker() {
  const items = [...tickerItems, ...tickerItems];
  return (
    <div className="px-2 sm:px-3">
    <div className="group relative overflow-hidden rounded-full bg-forest py-4 text-white">
      <ul
        aria-label="What we supply"
        className="flex w-max animate-ticker [&>li]:mr-10 group-hover:[animation-play-state:paused] motion-reduce:animate-none"
      >
        {items.map((item, i) => (
          <li
            key={`${item}-${i}`}
            aria-hidden={i >= tickerItems.length}
            className="semi-condensed flex items-center gap-10 whitespace-nowrap text-lg font-semibold"
          >
            {item}
            <span aria-hidden className="size-2 rotate-45 rounded-[2px] bg-kraft" />
          </li>
        ))}
      </ul>
    </div>
    </div>
  );
}
