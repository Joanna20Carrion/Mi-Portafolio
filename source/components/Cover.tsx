import type { CoverKind } from "@/content/types";

/**
 * Drawn cover for a project card. Abstract line art in the site palette,
 * used until real screenshots are added (set `image` on a project to replace it).
 */
export default function Cover({ kind, seed = 0 }: { kind: CoverKind; seed?: number }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, vectorEffect: "non-scaling-stroke" as const };
  const accent = { ...s, stroke: "var(--curve)", strokeWidth: 2 };

  const hot = [8, 1, 15, 4][seed % 4];
  const art: Record<CoverKind, React.ReactNode> = {
    curve: (
      <>
        <path {...s} opacity={0.35} d="M20 120 C60 118 80 96 110 92 S170 70 200 72 260 40 300 58" />
        <path {...accent} d="M20 110 C60 112 80 84 110 80 S170 60 200 64 250 30 300 44" />
        <path {...s} opacity={0.5} strokeDasharray="3 5" d="M200 20 V140" />
      </>
    ),
    chart: (
      <>
        <path {...s} opacity={0.4} d="M20 130 H300 M20 30 V130" />
        <path {...accent} d="M20 104 L60 98 L100 110 L140 70 L180 84 L220 50 L260 62 L300 40" />
        {[60, 140, 220].map((x) => (
          <circle key={x} cx={x} cy={x === 60 ? 98 : x === 140 ? 70 : 50} r="3.5" fill="var(--curve)" />
        ))}
      </>
    ),
    bars: (
      <>
        {[38, 56, 74, 92, 82, 64, 98, 110, 88, 70, 52, 44].map((h, i) => (
          <rect key={i} x={28 + i * 22} y={136 - h} width="12" height={h} rx="2" fill={i === 7 ? "var(--curve)" : "currentColor"} opacity={i === 7 ? 1 : 0.28} />
        ))}
      </>
    ),
    database: (
      <>
        {[36, 72, 108].map((y, i) => (
          <g key={y}>
            <ellipse {...(i === 0 ? accent : s)} cx="160" cy={y} rx="62" ry="14" opacity={i === 0 ? 1 : 0.6} />
            <path {...s} opacity={0.6} d={`M98 ${y} V${y + 22} M222 ${y} V${y + 22}`} />
          </g>
        ))}
        <path {...s} opacity={0.4} strokeDasharray="3 5" d="M30 72 H92 M228 72 H290" />
      </>
    ),
    network: (
      <>
        {[
          [70, 50], [110, 96], [60, 120], [160, 70], [210, 40], [240, 104], [280, 70], [180, 124],
        ].map(([x, y], i, arr) =>
          arr.slice(i + 1).filter((_, j) => (i + j) % 3 === 0).map(([x2, y2], k) => <path key={`${i}-${k}`} {...s} opacity={0.3} d={`M${x} ${y} L${x2} ${y2}`} />),
        )}
        {[
          [70, 50], [110, 96], [60, 120], [160, 70], [210, 40], [240, 104], [280, 70], [180, 124],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 3 ? 7 : 4} fill={i === 3 ? "var(--curve)" : "currentColor"} opacity={i === 3 ? 1 : 0.55} />
        ))}
      </>
    ),
    document: (
      <>
        {[0, 1, 2].map((i) => (
          <rect key={i} {...(i === 2 ? accent : s)} opacity={i === 2 ? 1 : 0.35} x={110 + i * 16} y={26 + i * 10} width="86" height="106" rx="6" fill="var(--surface)" />
        ))}
        {[56, 68, 80, 92].map((y) => (
          <path key={y} {...s} opacity={0.45} d={`M156 ${y + 20} H${y === 92 ? 190 : 214}`} />
        ))}
      </>
    ),
    dashboard: (
      <>
        <rect {...s} opacity={0.4} x="40" y="24" width="240" height="112" rx="8" />
        <rect {...s} opacity={0.4} x="54" y="38" width="64" height="30" rx="4" />
        <rect {...s} opacity={0.4} x="128" y="38" width="64" height="30" rx="4" />
        <rect {...accent} x="202" y="38" width="64" height="30" rx="4" />
        <path {...accent} d="M54 120 L90 104 L126 110 L162 88 L198 96 L234 80 L266 84" />
      </>
    ),
    grid: (
      <>
        {Array.from({ length: 18 }).map((_, i) => (
          <rect key={i} x={46 + (i % 6) * 40} y={26 + Math.floor(i / 6) * 38} width="30" height="30" rx="4" fill={i === hot ? "var(--curve)" : "currentColor"} opacity={i === hot ? 1 : 0.16 + (((i + seed) * 7) % 5) * 0.06} />
        ))}
      </>
    ),
    hand: (
      <>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} {...s} opacity={0.35} x={44 + (i % 6) * 40} y={100 + Math.floor(i / 6) * 22} width="32" height="16" rx="3" />
        ))}
        <path {...accent} d="M150 92 V46 M164 92 V36 M178 92 V42 M192 92 V54 M136 92 V66" />
        {[[150, 46], [164, 36], [178, 42], [192, 54], [136, 66]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="3.5" fill="var(--curve)" />
        ))}
      </>
    ),
    wave: (
      <>
        <path {...s} opacity={0.35} d="M20 80 H300" />
        <path
          {...accent}
          d={`M20 80 ${Array.from({ length: 56 })
            .map((_, i) => {
              const x = 20 + i * 5;
              const amp = Math.sin(i / 4) * Math.exp(-Math.pow((i - 28) / 14, 2)) * 48;
              return `L${x} ${(80 - amp).toFixed(1)}`;
            })
            .join(" ")}`}
        />
      </>
    ),
    bottles: (
      <>
        {[70, 120, 170, 220, 260].map((x, i) => (
          <path key={x} {...(i === 2 ? accent : s)} opacity={i === 2 ? 1 : 0.4} d={`M${x - 6} 40 h12 v14 c10 6 12 12 12 22 v54 h-36 v-54 c0-10 2-16 12-22 z`} />
        ))}
        <rect {...accent} x="146" y="30" width="48" height="114" rx="4" strokeDasharray="4 4" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 320 160" className="h-full w-full text-faint transition-transform duration-500 group-hover:scale-[1.04]" aria-hidden="true">
      {art[kind]}
    </svg>
  );
}
