/**
 * Hand-drawn style science doodles, made from simple SVG shapes.
 * They are decorative, so screen readers skip them (aria-hidden).
 * Colors come from the brand colors in config/site.ts.
 */

type DoodleProps = { className?: string };

const NAVY = "var(--brand-navy)";
const ORANGE = "var(--brand-orange)";
const SKY = "var(--brand-sky)";
const LEAF = "var(--brand-leaf)";
const CREAM = "var(--brand-cream)";

const line = {
  stroke: NAVY,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Path for a four-point sparkle centered at (cx, cy). */
function sparkPath(cx: number, cy: number, r: number) {
  return `M${cx} ${cy - r} Q${cx} ${cy} ${cx + r} ${cy} Q${cx} ${cy} ${cx} ${cy + r} Q${cx} ${cy} ${cx - r} ${cy} Q${cx} ${cy} ${cx} ${cy - r} Z`;
}

export function Atom({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
      <g {...line} strokeWidth={3}>
        <ellipse cx="32" cy="32" rx="27" ry="10" />
        <ellipse cx="32" cy="32" rx="27" ry="10" transform="rotate(60 32 32)" />
        <ellipse cx="32" cy="32" rx="27" ry="10" transform="rotate(120 32 32)" />
      </g>
      <circle cx="32" cy="32" r="5.5" fill={ORANGE} {...line} strokeWidth={2.5} />
    </svg>
  );
}

export function Spark({
  className,
  color = "orange",
}: DoodleProps & { color?: "orange" | "sky" | "leaf" }) {
  const fill = color === "sky" ? SKY : color === "leaf" ? LEAF : ORANGE;
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d={sparkPath(12, 12, 10.5)} fill={fill} {...line} strokeWidth={1.5} />
    </svg>
  );
}

export function SquiggleArrow({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden="true" fill="none">
      <g {...line} strokeWidth={3}>
        <path d="M4 40 C20 10 40 10 48 30 S74 52 86 30 S104 14 114 22" />
        <path d="M110 11.8 L114 22 L103.2 20.4" />
      </g>
    </svg>
  );
}

export function Dna({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 40 80" className={className} aria-hidden="true" fill="none">
      <g {...line} strokeWidth={2.5}>
        <path d="M13 14 H27 M11 40 H29 M13 32 H27 M13 48 H27 M13 66 H27" stroke={NAVY} />
      </g>
      <g strokeLinecap="round" strokeWidth={3.5} fill="none">
        <path d="M8 4 C8 20 32 20 32 40 S8 60 8 76" stroke={ORANGE} />
        <path d="M32 4 C32 20 8 20 8 40 S32 60 32 76" stroke={NAVY} />
      </g>
    </svg>
  );
}

export function PaperPlane({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden="true">
      <g {...line} strokeWidth={3}>
        <path d="M4 26 L60 4 L40 44 L30 30 Z" fill="#fff" />
        <path d="M30 30 L60 4" fill="none" />
      </g>
    </svg>
  );
}

export function Molecule({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <g {...line} strokeWidth={3}>
        <path d="M18 42 L42 22 L48 50" fill="none" />
        <circle cx="18" cy="42" r="9" fill={SKY} />
        <circle cx="42" cy="22" r="11" fill={ORANGE} />
        <circle cx="48" cy="50" r="7" fill={LEAF} />
      </g>
    </svg>
  );
}

export function Leaf({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g {...line} strokeWidth={3}>
        <path d="M8 40 C8 18 22 6 42 6 C42 26 30 40 8 40 Z" fill={LEAF} />
        <path d="M8 40 C18 30 26 20 34 14" fill="none" />
      </g>
    </svg>
  );
}

export function Clock({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g {...line} strokeWidth={3}>
        <circle cx="24" cy="25" r="17" fill="#fff" />
        <path d="M24 15 V25 L31 30" fill="none" />
        <path d="M18 4 H30" fill="none" />
      </g>
      <circle cx="24" cy="25" r="2.5" fill={ORANGE} />
    </svg>
  );
}

export function Heart({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M24 40 C10 30 4 22 8 14 C12 6 22 7 24 15 C26 7 36 6 40 14 C44 22 38 30 24 40 Z"
        fill={ORANGE}
        {...line}
        strokeWidth={3}
      />
      <path d="M14 15 C15 12 17 11 19 11" fill="none" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
    </svg>
  );
}

export function Rocket({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g {...line} strokeWidth={3}>
        <path d="M20 33 Q24 46 28 33 Z" fill={ORANGE} />
        <path d="M17 25 L10 34 L18 33 Z" fill={ORANGE} />
        <path d="M31 25 L38 34 L30 33 Z" fill={ORANGE} />
        <path d="M24 3 C33 10 35 22 30 33 H18 C13 22 15 10 24 3 Z" fill="#fff" />
        <circle cx="24" cy="17" r="4.5" fill={SKY} />
      </g>
    </svg>
  );
}

export function GameController({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 96 64" className={className} aria-hidden="true">
      <g {...line} strokeWidth={3}>
        <path
          d="M22 12 H74 C87 12 93 25 92 39 C91 53 80 58 71 50 L63 42 H33 L25 50 C16 58 5 53 4 39 C3 25 9 12 22 12 Z"
          fill="#fff"
        />
        <path d="M25 22 V36 M18 29 H32" fill="none" strokeWidth={4} />
        <circle cx="66" cy="24" r="4.5" fill={ORANGE} />
        <circle cx="76" cy="32" r="4.5" fill={SKY} />
        <circle cx="66" cy="38" r="4.5" fill={LEAF} />
      </g>
    </svg>
  );
}

export function MapPin({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
      <ellipse cx="30" cy="55" rx="15" ry="4.5" fill={SKY} {...line} strokeWidth={2.5} />
      <path
        d="M30 55 C21 44 12 35 12 24 A18 18 0 0 1 48 24 C48 35 39 44 30 55 Z"
        fill={ORANGE}
        {...line}
        strokeWidth={3}
      />
      <circle cx="30" cy="24" r="7" fill={CREAM} {...line} strokeWidth={3} />
      <path d={sparkPath(54, 10, 7)} fill={LEAF} {...line} strokeWidth={1.5} />
    </svg>
  );
}

/** Big illustration for the home page: the Park the Car challenge, plus an atom and a paper plane. */
export function HeroArt({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 480 340" className={className} aria-hidden="true" fill="none">
      {/* paper plane and its dotted trail */}
      <path
        d="M18 150 C28 122 44 108 64 104"
        stroke={NAVY}
        strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray="1 11"
      />
      <g {...line} strokeWidth={4}>
        <path d="M70 104 L150 64 L118 120 L104 100 Z" fill="#fff" />
        <path d="M104 100 L150 64" />
      </g>

      {/* atom */}
      <g {...line} strokeWidth={4}>
        <ellipse cx="356" cy="92" rx="52" ry="18" />
        <ellipse cx="356" cy="92" rx="52" ry="18" transform="rotate(60 356 92)" />
        <ellipse cx="356" cy="92" rx="52" ry="18" transform="rotate(120 356 92)" />
      </g>
      <g {...line} strokeWidth={3}>
        <circle cx="356" cy="92" r="9" fill={ORANGE} />
        <circle cx="408" cy="92" r="6" fill={SKY} />
        <circle cx="330" cy="47" r="6" fill={LEAF} />
        <circle cx="330" cy="137" r="6" fill={ORANGE} />
      </g>

      {/* sparkles and dots */}
      <path d={sparkPath(214, 64, 16)} fill={ORANGE} {...line} strokeWidth={2.5} />
      <path d={sparkPath(452, 160, 10)} fill={SKY} {...line} strokeWidth={2.5} />
      <path d={sparkPath(190, 168, 9)} fill={LEAF} {...line} strokeWidth={2.5} />
      <circle cx="262" cy="150" r="5" fill={SKY} stroke={NAVY} strokeWidth={2.5} />
      <circle cx="150" cy="30" r="4" fill={LEAF} stroke={NAVY} strokeWidth={2.5} />

      {/* ramp */}
      <path
        d="M44 300 L244 300 L44 196 Z"
        fill={ORANGE}
        fillOpacity={0.3}
        {...line}
        strokeWidth={4}
      />
      <path d="M64 290 L64 272 M84 290 L84 282" {...line} strokeWidth={3} />

      {/* motion lines */}
      <path d="M256 266 H280 M248 278 H280 M260 290 H280" {...line} strokeWidth={4} />

      {/* toy car */}
      <g transform="translate(292 252)">
        <path d="M14 10 L26 -8 H50 L64 10" fill="#fff" {...line} strokeWidth={4} />
        <path d="M38 -8 V10" {...line} strokeWidth={3} />
        <rect x="0" y="10" width="80" height="28" rx="10" fill={ORANGE} {...line} strokeWidth={4} />
        <circle cx="18" cy="40" r="9" fill={NAVY} />
        <circle cx="62" cy="40" r="9" fill={NAVY} />
        <circle cx="18" cy="40" r="3" fill={CREAM} />
        <circle cx="62" cy="40" r="3" fill={CREAM} />
      </g>

      {/* distance to the line */}
      <path
        d="M382 236 H414 M382 236 l7 -6 M382 236 l7 6 M414 236 l-7 -6 M414 236 l-7 6"
        {...line}
        strokeWidth={3}
      />

      {/* finish flag */}
      <path d="M424 300 V188" {...line} strokeWidth={4} />
      <path d="M424 188 L460 200 L424 212 Z" fill={LEAF} {...line} strokeWidth={3} />

      {/* ground */}
      <path d="M20 300 H460" {...line} strokeWidth={4} />
    </svg>
  );
}
