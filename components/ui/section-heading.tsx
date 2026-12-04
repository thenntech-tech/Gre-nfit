import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

/** Section heading with an optional pill label naming the section. */
export function SectionHeading({
  label,
  title,
  intro,
  as: Tag = "h2",
  align = "left",
  tone = "default",
  className,
  id,
}: {
  label?: string;
  title: string;
  intro?: string;
  as?: "h1" | "h2";
  align?: "left" | "split" | "center";
  tone?: "default" | "onDark";
  className?: string;
  id?: string;
}) {
  const dark = tone === "onDark";
  return (
    <Reveal
      className={cn(
        align === "split" && "grid gap-6 md:grid-cols-12 md:items-end",
        align === "left" && "max-w-3xl",
        align === "center" && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      <div className={align === "split" ? "md:col-span-7" : undefined}>
        {label ? (
          <p
            className={cn(
              "mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold",
              dark ? "bg-white/10 text-kraft" : "bg-leaf-wash text-leaf",
            )}
          >
            <span aria-hidden className={cn("size-1.5 rounded-full", dark ? "bg-kraft" : "bg-leaf")} />
            {label}
          </p>
        ) : null}
        <Tag id={id} className={cn("display text-[2.5rem] sm:text-5xl lg:text-[3.75rem]", dark ? "text-white" : "text-ink")}>
          {title}
        </Tag>
      </div>
      {intro ? (
        <p
          className={cn(
            "text-lg leading-relaxed",
            dark ? "text-white/75" : "text-ink-soft",
            align === "split" ? "measure md:col-span-5 md:pb-1" : "mt-5",
            align === "center" && "mx-auto max-w-2xl",
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
