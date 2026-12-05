"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import { Upload, X, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BagShape, printArea, type BagStyle } from "@/components/products/drawings";
import { Button } from "@/components/ui/button";
import { QuoteDialog } from "@/components/sections/shared/quote-dialog";
import { cn } from "@/lib/utils";

const styles: { id: BagStyle; label: string }[] = [
  { id: "wcut", label: "W-cut" },
  { id: "loop", label: "Loop handle" },
  { id: "dcut", label: "D-cut" },
  { id: "box", label: "Box bag" },
];

const fabrics = [
  { name: "Green", hex: "#2f8a4c" },
  { name: "White", hex: "#fbfbf8" },
  { name: "Natural", hex: "#e4d6c1" },
  { name: "Red", hex: "#c8423b" },
  { name: "Navy", hex: "#23345f" },
  { name: "Black", hex: "#262322" },
];

const inks = [
  { name: "Black", hex: "#1c1917" },
  { name: "White", hex: "#ffffff" },
  { name: "Gold", hex: "#b8913a" },
  { name: "Green", hex: "#007e35" },
  { name: "Blue", hex: "#5172ff" },
];

const fonts = [
  { id: "modern", label: "Modern", family: "var(--font-sans)", weight: 700, wdth: 100, style: "normal" },
  { id: "serif", label: "Serif", family: "Georgia, 'Times New Roman', serif", weight: 700, wdth: 100, style: "normal" },
  { id: "bold", label: "Bold", family: "var(--font-sans)", weight: 900, wdth: 62, style: "normal" },
  { id: "script", label: "Script", family: "'Brush Script MT', 'Segoe Script', cursive", weight: 400, wdth: 100, style: "italic" },
] as const;

const weights = [40, 60, 80, 100] as const;
const sizes = { S: 14, M: 19, L: 25 } as const;
type Size = keyof typeof sizes;

const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPT = ["image/png", "image/jpeg", "image/svg+xml", "image/webp"];

function Step({ n, title, children, id }: { n: number; title: string; children: ReactNode; id?: string }) {
  return (
    <fieldset className="rounded-[1.5rem] bg-paper p-5 sm:p-6">
      <legend id={id} className="float-left mb-4 flex w-full items-center gap-3">
        <span className="tabular flex size-7 items-center justify-center rounded-full bg-leaf-wash text-sm font-bold text-leaf">{n}</span>
        <span className="semi-condensed text-lg font-bold text-ink">{title}</span>
      </legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

function Segmented<T extends string | number>({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="grid w-full grid-cols-4 gap-1 rounded-[1.25rem] bg-kraft-wash p-1 sm:inline-flex sm:w-auto sm:max-w-full sm:flex-wrap sm:rounded-full">
      {options.map((o) => (
        <label
          key={String(o.value)}
          className={cn(
            "relative cursor-pointer whitespace-nowrap rounded-full px-1 py-2 text-center text-xs font-semibold transition-colors sm:px-4 sm:text-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-fit",
            value === o.value ? "text-white" : "text-ink hover:text-leaf",
          )}
        >
          {value === o.value ? (
            <motion.span layoutId={`seg-${name}`} aria-hidden className="absolute inset-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
          ) : null}
          <input
            type="radio"
            name={name}
            value={String(o.value)}
            checked={value === o.value}
            onChange={() => onChange(o.value)}
            className="sr-only"
          />
          <span className="relative">{o.label}</span>
        </label>
      ))}
    </div>
  );
}

function Swatches({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: { name: string; hex: string }[];
  value: string;
  onChange: (hex: string, label: string) => void;
}) {
  const isCustom = !options.some((o) => o.hex === value);
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {options.map((o) => (
        <label
          key={o.hex}
          title={o.name}
          className={cn(
            "relative size-10 cursor-pointer rounded-full border border-ink/15 transition-[transform,box-shadow] duration-300 hover:scale-110 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-fit",
            value === o.hex && "scale-110 ring-2 ring-forest ring-offset-2",
          )}
          style={{ background: o.hex }}
        >
          <input
            type="radio"
            name={name}
            checked={value === o.hex}
            onChange={() => onChange(o.hex, o.name)}
            className="sr-only"
          />
          <span className="sr-only">{o.name}</span>
        </label>
      ))}
      <label
        className={cn(
          "relative flex h-10 cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-paper pl-1 pr-4 text-sm font-semibold has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-fit",
          isCustom && "ring-2 ring-forest ring-offset-2",
        )}
      >
        <span className="size-8 rounded-full border border-ink/20" style={{ background: isCustom ? value : "conic-gradient(#c8423b, #b8913a, #2f8a4c, #5172ff, #23345f, #c8423b)" }} />
        Custom
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value, `Custom ${e.target.value}`)}
          className="absolute inset-0 cursor-pointer opacity-0"
          aria-label={`Custom ${name}`}
        />
      </label>
    </div>
  );
}

function SizeToggle({ value, onChange, label }: { value: Size; onChange: (s: Size) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex shrink-0 gap-0.5 rounded-full bg-kraft-wash p-1">
      {(Object.keys(sizes) as Size[]).map((s) => (
        <button
          key={s}
          type="button"
          role="radio"
          aria-checked={value === s}
          aria-label={{ S: "Small", M: "Medium", L: "Large" }[s]}
          onClick={() => onChange(s)}
          className={cn("size-9 rounded-full text-sm font-semibold transition-colors", value === s ? "bg-forest text-white" : "text-ink hover:bg-paper")}
        >
          {s}
        </button>
      ))}
    </div>
  );
}

// line height, as a multiple of font size, and the space between line 1 and line 2
const lead = 1.12;
const gap = 8;

export function BagDesigner() {
  const [style, setStyle] = useState<BagStyle>("wcut");
  const [fabric, setFabric] = useState({ hex: fabrics[0].hex, name: fabrics[0].name });
  const [ink, setInk] = useState({ hex: inks[0].hex, name: inks[0].name });
  const [logo, setLogo] = useState<{ url: string; name: string } | null>(null);
  const [logoError, setLogoError] = useState("");
  const [line1, setLine1] = useState("Your brand");
  const [line2, setLine2] = useState("Thank you for shopping");
  const [size1, setSize1] = useState<Size>("L");
  const [size2, setSize2] = useState<Size>("S");
  const [font, setFont] = useState<(typeof fonts)[number]["id"]>("modern");
  const [gsm, setGsm] = useState<(typeof weights)[number]>(40);
  const [open, setOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const uid = useId();

  useEffect(() => () => {
    if (logo) URL.revokeObjectURL(logo.url);
  }, [logo]);

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!ACCEPT.includes(file.type)) return setLogoError("Use a PNG, JPG, SVG or WEBP file.");
    if (file.size > MAX_BYTES) return setLogoError("That file is over 5 MB. Upload a smaller version.");
    setLogoError("");
    setLogo({ url: URL.createObjectURL(file), name: file.name });
  };

  const f = fonts.find((x) => x.id === font)!;
  const area = printArea[style];
  const logoH = logo ? Math.min(area.h * 0.4, 60) : 0;

  // Lay the text out on the printable panel at the chosen sizes. Line 1 stays
  // on one row and shrinks to fit the width; line 2 wraps onto more rows, and
  // shrinks only when one word is too wide. Both shrink if the block is too tall.
  const measureRef = useRef<SVGTextElement>(null);
  const [fit, setFit] = useState<{ r1: string[]; s1: number; r2: string[]; s2: number }>({
    r1: [line1.slice(0, 22)],
    s1: sizes[size1],
    r2: [line2.slice(0, 30)],
    s2: sizes[size2],
  });
  useLayoutEffect(() => {
    const maxW = area.w * 0.86;
    const el = measureRef.current;
    const width = (str: string, size: number) => {
      if (!el) return 0;
      el.textContent = str;
      el.setAttribute("font-size", String(size));
      return el.getComputedTextLength();
    };
    // the headline stays on one row and shrinks to fit the panel width
    const single = (text: string, base: number) => {
      const t = text.trim();
      if (!t) return { rows: [] as string[], size: base };
      const w = width(t, base);
      return { rows: [t], size: w > maxW ? Math.max(6, (base * maxW) / w) : base };
    };
    const wrap = (text: string, base: number) => {
      const words = text.trim().split(/\s+/).filter(Boolean);
      if (!words.length) return { rows: [] as string[], size: base };
      const widest = Math.max(...words.map((w) => width(w, base)));
      const size = widest > maxW ? Math.max(6, (base * maxW) / widest) : base;
      const rows: string[] = [];
      let row = "";
      for (const w of words) {
        const next = row ? `${row} ${w}` : w;
        if (row && width(next, size) > maxW) {
          rows.push(row);
          row = w;
        } else row = next;
      }
      rows.push(row);
      return { rows, size };
    };
    const apply = () => {
      const a = single(line1.slice(0, 22), sizes[size1]);
      const b = wrap(line2.slice(0, 30), sizes[size2]);
      // keep the whole block inside the panel height
      const textH = a.rows.length * a.size * lead + b.rows.length * b.size * lead + (a.rows.length && b.rows.length ? gap : 0);
      const room = area.h * 0.92 - logoH - (logoH ? 14 : 0);
      const k = textH > room ? room / textH : 1;
      setFit({ r1: a.rows, s1: a.size * k, r2: b.rows, s2: b.size * k });
    };
    apply();
    // re-measure once web fonts finish loading, since widths change
    document.fonts?.ready.then(apply);
  }, [line1, line2, size1, size2, font, style, area.w, area.h, logoH]);

  // Centre the logo and text block vertically on the panel.
  const h1 = fit.r1.length * fit.s1 * lead;
  const h2 = fit.r2.length * fit.s2 * lead;
  const hasText = h1 > 0 || h2 > 0;
  const blockH = logoH + (logo && hasText ? 14 : 0) + h1 + (h1 && h2 ? gap : 0) + h2;
  const blockTop = area.y + (area.h - blockH) / 2;
  const top1 = blockTop + logoH + (logo && hasText ? 14 : 0);
  const top2 = top1 + h1 + (h1 ? gap : 0);
  const cx = area.x + area.w / 2;
  const styleLabel = styles.find((s) => s.id === style)!.label;

  const summary = [
    { label: "Style", value: styleLabel },
    { label: "Fabric", value: fabric.name },
    { label: "Weight", value: `${gsm} GSM` },
    { label: "Print colour", value: ink.name },
    { label: "Font", value: f.label },
    { label: "Text", value: [line1, line2].filter(Boolean).join(" / ") || "None" },
    { label: "Logo", value: logo ? `${logo.name} (attach it to your email)` : "None" },
  ];

  return (
    <section id="design-your-bag" aria-labelledby="designer-title" className="px-2 py-2 sm:px-3 sm:py-3">
      <div className="rounded-[2rem] bg-kraft-wash py-24 sm:rounded-[2.75rem] lg:py-32">
      <div className="container-site">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-paper px-3.5 py-1.5 text-sm font-semibold text-leaf">
              <span aria-hidden className="size-1.5 rounded-full bg-leaf" /> Bag designer
            </p>
            <h2 id="designer-title" className="display text-[2.5rem] sm:text-5xl lg:text-[3.75rem]">
              Design your bag in under a minute
            </h2>
          </div>
          <p className="measure text-lg leading-relaxed text-ink-soft md:col-span-5 md:pb-1">
            Choose a style, colours and print, then send it to us. We reply with a proper mock-up and a price.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-24">
              <figure className="relative overflow-hidden rounded-[2rem] bg-paper shadow-soft">
                <div aria-hidden className="pointer-events-none absolute inset-x-10 bottom-14 h-10 rounded-[50%] bg-ink/10 blur-xl" />
                <svg viewBox="0 0 400 400" className="relative block w-full [&_path]:transition-[fill] [&_path]:duration-500 [&_rect]:transition-[fill] [&_rect]:duration-500 [&_text]:transition-[fill] [&_text]:duration-500" role="img" aria-labelledby={`${uid}-preview`}>
                  <title id={`${uid}-preview`}>
                    {`Preview: ${styleLabel} bag in ${fabric.name.toLowerCase()} fabric with ${ink.name.toLowerCase()} print`}
                  </title>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.g
                      key={style}
                      initial={{ opacity: 0, y: 14, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.98 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformBox: "fill-box", transformOrigin: "center" }}
                    >
                      <BagShape style={style} fill={fabric.hex} />
                    </motion.g>
                  </AnimatePresence>
                  <g fill={ink.hex} style={{ fontFamily: f.family, fontWeight: f.weight, fontStyle: f.style, fontVariationSettings: `"wdth" ${f.wdth}` }} textAnchor="middle">
                    {/* invisible text used only to measure widths */}
                    <text ref={measureRef} x={cx} y={-100} visibility="hidden" aria-hidden />
                    {logo ? (
                      <image
                        href={logo.url}
                        x={area.x + area.w * 0.15}
                        y={blockTop}
                        width={area.w * 0.7}
                        height={logoH}
                        preserveAspectRatio="xMidYMid meet"
                      />
                    ) : null}
                    {[
                      { rows: fit.r1, size: fit.s1, top: top1 },
                      { rows: fit.r2, size: fit.s2, top: top2 },
                    ].map(({ rows, size, top }, i) =>
                      rows.length ? (
                        <text key={i} fontSize={size}>
                          {rows.map((row, j) => (
                            <tspan key={j} x={cx} y={top + size * (lead * j + 0.86)}>
                              {row}
                            </tspan>
                          ))}
                        </text>
                      ) : null,
                    )}
                  </g>
                </svg>
                <figcaption className="relative flex flex-wrap items-center justify-between gap-2 px-6 pb-5 text-sm text-ink-soft">
                  <span className="rounded-full bg-leaf-wash px-3 py-1 font-semibold text-leaf">
                    {styleLabel}, {gsm} GSM
                  </span>
                  <span>Illustration only. Your quote includes a proper mock-up.</span>
                </figcaption>
              </figure>
            </div>
          </div>

          <form
            className="space-y-3 lg:col-span-6"
            onSubmit={(e) => {
              e.preventDefault();
              setOpen(true);
            }}
          >
            <Step n={1} title="Style">
              <Segmented name="style" value={style} onChange={setStyle} options={styles.map((s) => ({ value: s.id, label: s.label }))} />
            </Step>
            <Step n={2} title="Fabric colour">
              <Swatches name="fabric colour" options={fabrics} value={fabric.hex} onChange={(hex, name) => setFabric({ hex, name })} />
            </Step>
            <Step n={3} title="Print colour">
              <Swatches name="print colour" options={inks} value={ink.hex} onChange={(hex, name) => setInk({ hex, name })} />
            </Step>
            <Step n={4} title="Your logo">
              {logo ? (
                <div className="flex items-center justify-between gap-4 rounded-2xl bg-leaf-wash p-3 pl-4">
                  <span className="truncate text-sm font-semibold">{logo.name}</span>
                  <button
                    type="button"
                    onClick={() => setLogo(null)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1.5 text-sm font-semibold text-ink hover:bg-kraft-wash"
                  >
                    <X aria-hidden className="size-4" /> Remove logo
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="flex w-full items-center gap-4 rounded-2xl border-2 border-dashed border-line-strong bg-kraft-wash/40 p-5 text-left transition-colors hover:border-leaf hover:bg-leaf-wash"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-paper text-leaf shadow-soft">
                    <Upload aria-hidden className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">Upload your logo (optional)</span>
                    <span className="block text-sm text-ink-soft">PNG, JPG, SVG or WEBP, up to 5 MB</span>
                  </span>
                </button>
              )}
              <input ref={fileRef} type="file" accept={ACCEPT.join(",")} onChange={onFile} className="sr-only" tabIndex={-1} aria-hidden />
              {logoError ? (
                <p role="alert" className="mt-2 text-sm font-semibold text-[#b3261e]">
                  {logoError}
                </p>
              ) : null}
            </Step>
            <Step n={5} title="Print text">
              <div className="space-y-3">
                {[
                  { label: "Line 1", value: line1, set: setLine1, size: size1, setSize: setSize1, max: 22 },
                  { label: "Line 2", value: line2, set: setLine2, size: size2, setSize: setSize2, max: 30 },
                ].map((l) => (
                  <div key={l.label} className="flex items-center gap-3">
                    <label className="flex-1">
                      <span className="sr-only">{l.label}</span>
                      <input
                        type="text"
                        value={l.value}
                        maxLength={l.max}
                        placeholder={l.label}
                        onChange={(e) => l.set(e.target.value)}
                        className="h-11 w-full rounded-full border border-line bg-kraft-wash/40 px-4 text-ink placeholder:text-ink-mute transition-colors focus:border-leaf focus:bg-paper"
                      />
                    </label>
                    <SizeToggle value={l.size} onChange={l.setSize} label={`${l.label} size`} />
                  </div>
                ))}
              </div>
            </Step>
            <Step n={6} title="Font">
              <Segmented name="font" value={font} onChange={setFont} options={fonts.map((x) => ({ value: x.id, label: x.label }))} />
            </Step>
            <Step n={7} title="Fabric weight">
              <Segmented name="weight" value={gsm} onChange={setGsm} options={weights.map((w) => ({ value: w, label: `${w} GSM` }))} />
            </Step>
            <div className="pt-3">
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Request this design <ArrowRight aria-hidden />
              </Button>
            </div>
          </form>
        </div>
      </div>
      </div>
      <QuoteDialog
        open={open}
        onOpenChange={setOpen}
        title="Request this bag design"
        subject={`Bag design request: ${styleLabel}, ${gsm} GSM`}
        summary={summary}
      />
    </section>
  );
}
