import type { ReactNode } from "react";
import type { Drawing } from "@/content/products";

/**
 * Technical line drawings of each product, in the style of a packaging spec sheet.
 * They stand in for photography until real product photos are supplied, and the
 * bag shapes double as the live mock-up in the bag designer.
 */

export type BagStyle = "wcut" | "loop" | "dcut" | "box";

type Tone = { fill: string; stroke: string; detail: string; cut: string };

const tones = {
  light: { fill: "#dcebdf", stroke: "#302521", detail: "#5e524b", cut: "#ffffff" },
  onKraft: { fill: "#f7f1e6", stroke: "#302521", detail: "#5e524b", cut: "#bea27d" },
  pulp: { fill: "#f7f1e6", stroke: "#302521", detail: "#85776d", cut: "#ffffff" },
  brand: { fill: "#007e35", stroke: "#302521", detail: "#7fbf95", cut: "#bea27d" },
} satisfies Record<string, Tone>;

export type DrawingTone = keyof typeof tones;

/** Printable panel of each bag style, in the 400×400 viewBox. */
export const printArea: Record<BagStyle, { x: number; y: number; w: number; h: number }> = {
  wcut: { x: 130, y: 205, w: 140, h: 120 },
  loop: { x: 125, y: 165, w: 150, h: 165 },
  dcut: { x: 125, y: 175, w: 150, h: 150 },
  box: { x: 110, y: 176, w: 130, h: 160 },
};

const sw = 2;

export function BagShape({
  style,
  fill,
  stroke = "#302521",
  detail = "#5e524b",
  cut = "#ffffff",
}: {
  style: BagStyle;
  fill: string;
  stroke?: string;
  detail?: string;
  cut?: string;
}) {
  const common = { stroke, strokeWidth: sw, strokeLinejoin: "round" as const };
  switch (style) {
    case "wcut":
      return (
        <g>
          <path
            d="M108 352 L108 160 L118 64 L160 64 L168 160 Q200 196 232 160 L240 64 L282 64 L292 160 L292 352 Z"
            fill={fill}
            {...common}
          />
          <path d="M122 160 L122 352 M278 160 L278 352" stroke={detail} strokeWidth={1.2} strokeDasharray="4 5" fill="none" />
          <path d="M108 344 L292 344" stroke={detail} strokeWidth={1.2} fill="none" />
        </g>
      );
    case "loop":
      return (
        <g>
          <path d="M158 132 C156 52 244 52 242 132" fill="none" stroke={stroke} strokeWidth={9} strokeLinecap="round" />
          <path d="M158 132 C156 52 244 52 242 132" fill="none" stroke={fill} strokeWidth={5} strokeLinecap="round" />
          <rect x="108" y="128" width="184" height="224" fill={fill} {...common} />
          <path d="M108 140 L292 140" stroke={detail} strokeWidth={1.2} fill="none" />
          <path d="M150 128 L150 148 L166 148 L166 128 M234 128 L234 148 L250 148 L250 128" fill="none" stroke={detail} strokeWidth={1.2} />
        </g>
      );
    case "dcut":
      return (
        <g>
          <rect x="108" y="92" width="184" height="260" fill={fill} {...common} />
          <rect x="170" y="116" width="60" height="22" rx="11" fill={cut} stroke={stroke} strokeWidth={sw} />
          <path d="M108 104 L292 104" stroke={detail} strokeWidth={1.2} fill="none" />
          <path d="M108 344 L292 344" stroke={detail} strokeWidth={1.2} fill="none" />
        </g>
      );
    case "box":
      return (
        <g>
          <path d="M250 150 L308 126 L308 326 L250 352 Z" fill={fill} {...common} />
          <path d="M250 150 L308 126 L308 326 L250 352 Z" fill="#302521" fillOpacity={0.08} />
          <path d="M279 138 L279 339" stroke={detail} strokeWidth={1.2} strokeDasharray="4 5" fill="none" />
          <path d="M140 154 C138 80 212 80 210 154" fill="none" stroke={stroke} strokeWidth={9} strokeLinecap="round" />
          <path d="M140 154 C138 80 212 80 210 154" fill="none" stroke={fill} strokeWidth={5} strokeLinecap="round" />
          <rect x="100" y="150" width="150" height="202" fill={fill} {...common} />
          <path d="M100 162 L250 162" stroke={detail} strokeWidth={1.2} fill="none" />
        </g>
      );
  }
}

function Dimension({ x1, x2, y, label, color }: { x1: number; x2: number; y: number; label: string; color: string }) {
  return (
    <g stroke={color} fill={color}>
      <path d={`M${x1} ${y - 6} L${x1} ${y + 6} M${x2} ${y - 6} L${x2} ${y + 6} M${x1} ${y} L${x2} ${y}`} strokeWidth={1} />
      <text
        x={(x1 + x2) / 2}
        y={y - 8}
        textAnchor="middle"
        stroke="none"
        fontSize="13"
        fontWeight="600"
        style={{ fontFamily: "var(--font-sans)", fontVariationSettings: '"wdth" 80' }}
      >
        {label}
      </text>
    </g>
  );
}

function Roll({ length, t, warning }: { length: number; t: Tone; warning?: boolean }) {
  const cx = 200 - length / 2;
  const right = cx + length;
  return (
    <g strokeLinejoin="round">
      {/* receipt tail */}
      <path d={`M${right - 34} 300 L${right - 34} 352 L${right + 6} 346 L${right + 6} 300`} fill="#ffffff" stroke={t.stroke} strokeWidth={sw} />
      <path d={`M${right - 26} 316 L${right - 4} 314 M${right - 26} 326 L${right - 8} 325 M${right - 26} 336 L${right - 2} 334`} stroke={t.detail} strokeWidth={1.2} />
      {/* body */}
      <path d={`M${cx} 130 L${right} 130 A40 90 0 0 1 ${right} 310 L${cx} 310`} fill="#ffffff" stroke={t.stroke} strokeWidth={sw} />
      {warning ? <path d={`M${right - 12} 133 L${right - 12} 307`} stroke="#c8423b" strokeWidth={2} /> : null}
      {/* face */}
      <ellipse cx={cx} cy={220} rx={40} ry={90} fill="#ffffff" stroke={t.stroke} strokeWidth={sw} />
      <ellipse cx={cx} cy={220} rx={30} ry={68} fill="none" stroke={t.detail} strokeWidth={1} />
      <ellipse cx={cx} cy={220} rx={20} ry={46} fill="none" stroke={t.detail} strokeWidth={1} />
      <ellipse cx={cx} cy={220} rx={11} ry={24} fill="#bea27d" stroke={t.stroke} strokeWidth={1.5} />
      <ellipse cx={cx} cy={220} rx={5} ry={11} fill={t.cut} stroke={t.stroke} strokeWidth={1} />
    </g>
  );
}

function shape(kind: Drawing, t: Tone): ReactNode {
  switch (kind) {
    case "loop":
    case "dcut":
    case "wcut":
    case "box":
      return <BagShape style={kind} fill={t.fill} stroke={t.stroke} detail={t.detail} cut={t.cut} />;
    case "laminated":
      return (
        <g>
          <path d="M162 128 C160 40 240 40 238 128" fill="none" stroke={t.stroke} strokeWidth={4} strokeLinecap="round" />
          <path d="M162 128 C160 40 240 40 238 128" fill="none" stroke={t.detail} strokeWidth={1} strokeDasharray="3 4" />
          <rect x="116" y="122" width="168" height="230" fill={t.fill} stroke={t.stroke} strokeWidth={sw} />
          <path d="M116 122 L190 122 L116 230 Z" fill="#ffffff" fillOpacity={0.55} />
          <path d="M156 122 L156 140 L168 140 L168 122 M232 122 L232 140 L244 140 L244 122" fill="none" stroke={t.stroke} strokeWidth={1.2} />
          <rect x="124" y="130" width="152" height="214" fill="none" stroke={t.detail} strokeWidth={1} strokeDasharray="3 4" />
        </g>
      );
    case "roll-57":
      return <Roll length={96} t={t} />;
    case "roll-80":
      return <Roll length={150} t={t} warning />;
    case "tray":
      return (
        <g strokeLinejoin="round">
          <rect x="84" y="112" width="232" height="200" rx="26" fill={t.fill} stroke={t.stroke} strokeWidth={sw} />
          <rect x="100" y="128" width="96" height="74" rx="14" fill="none" stroke={t.stroke} strokeWidth={1.5} />
          <rect x="204" y="128" width="96" height="74" rx="14" fill="none" stroke={t.stroke} strokeWidth={1.5} />
          <rect x="100" y="210" width="200" height="86" rx="14" fill="none" stroke={t.stroke} strokeWidth={1.5} />
          <rect x="92" y="120" width="216" height="184" rx="20" fill="none" stroke={t.detail} strokeWidth={1} strokeDasharray="3 4" />
        </g>
      );
    case "plate":
      return (
        <g>
          <circle cx="200" cy="212" r="122" fill={t.fill} stroke={t.stroke} strokeWidth={sw} />
          <circle cx="200" cy="212" r="94" fill="none" stroke={t.stroke} strokeWidth={1.5} />
          <circle cx="200" cy="212" r="108" fill="none" stroke={t.detail} strokeWidth={1} strokeDasharray="3 4" />
        </g>
      );
    case "clamshell":
      return (
        <g strokeLinejoin="round">
          {/* lid, open */}
          <path d="M112 196 L132 104 L292 104 L288 196 Z" fill={t.fill} stroke={t.stroke} strokeWidth={sw} />
          <path d="M140 116 L284 116 L281 184 L124 184 Z" fill="none" stroke={t.detail} strokeWidth={1} strokeDasharray="3 4" />
          <path d="M196 104 L196 92 L216 92 L216 104" fill={t.fill} stroke={t.stroke} strokeWidth={1.5} />
          {/* base */}
          <path d="M100 206 L300 206 L282 318 L118 318 Z" fill={t.fill} stroke={t.stroke} strokeWidth={sw} />
          <path d="M100 206 L300 206" stroke={t.stroke} strokeWidth={3} />
          <path d="M114 222 L286 222 L272 306 L128 306 Z" fill="none" stroke={t.detail} strokeWidth={1} strokeDasharray="3 4" />
          <path d="M112 196 L100 206" stroke={t.stroke} strokeWidth={sw} />
          <path d="M288 196 L300 206" stroke={t.stroke} strokeWidth={sw} />
        </g>
      );
  }
}

const dims: Record<Drawing, { x1: number; x2: number }> = {
  loop: { x1: 108, x2: 292 },
  dcut: { x1: 108, x2: 292 },
  wcut: { x1: 108, x2: 292 },
  box: { x1: 100, x2: 308 },
  laminated: { x1: 116, x2: 284 },
  "roll-57": { x1: 152, x2: 248 },
  "roll-80": { x1: 125, x2: 275 },
  tray: { x1: 84, x2: 316 },
  plate: { x1: 78, x2: 322 },
  clamshell: { x1: 100, x2: 300 },
};

export function ProductDrawing({
  kind,
  label,
  tone = "light",
  title,
  className,
}: {
  kind: Drawing;
  label?: string;
  tone?: DrawingTone;
  title: string;
  className?: string;
}) {
  const isPulp = kind === "tray" || kind === "plate" || kind === "clamshell";
  const t = isPulp ? (tone === "light" ? tones.pulp : tones.onKraft) : tones[tone];
  const d = dims[kind];
  return (
    <svg viewBox={label ? "0 0 400 400" : "60 45 280 320"} role="img" aria-label={title} className={className}>
      {shape(kind, t)}
      {label ? <Dimension x1={d.x1} x2={d.x2} y={378} label={label} color={t.detail} /> : null}
    </svg>
  );
}
