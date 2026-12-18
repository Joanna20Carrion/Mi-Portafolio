"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Illustrative daily electricity demand curve (not real data).
 * A dot marks the current hour in Lima.
 */
const HOURLY = [0.6, 0.56, 0.53, 0.51, 0.51, 0.54, 0.62, 0.71, 0.79, 0.84, 0.87, 0.88, 0.87, 0.85, 0.85, 0.86, 0.87, 0.9, 0.97, 1, 0.98, 0.92, 0.81, 0.69, 0.6];
const W = 1200;
const H = 220;
const TOP = 28;
const BOTTOM = 178;

const pts = HOURLY.map((v, i) => [(i / 24) * W, BOTTOM - ((v - 0.45) / 0.55) * (BOTTOM - TOP)] as const);

function catmullRom(points: readonly (readonly [number, number])[]) {
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1].toFixed(1)}`;
  }
  return d;
}

const LINE = catmullRom(pts);
const AREA = `${LINE} L${W},${H} L0,${H} Z`;
const TICKS = [0, 3, 6, 9, 12, 15, 18, 21, 24];

export default function LoadCurve({ caption, nowLabel }: { caption: string; nowLabel: string }) {
  const pathRef = useRef<SVGPathElement>(null);
  const [now, setNow] = useState<{ x: number; y: number; time: string } | null>(null);

  useEffect(() => {
    const place = () => {
      const path = pathRef.current;
      if (!path) return;
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "America/Lima", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
      const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
      const targetX = ((h + m / 60) / 24) * W;
      // Binary search along the path for the point with the target x.
      let lo = 0;
      let hi = path.getTotalLength();
      for (let i = 0; i < 30; i++) {
        const mid = (lo + hi) / 2;
        if (path.getPointAtLength(mid).x < targetX) lo = mid;
        else hi = mid;
      }
      const p = path.getPointAtLength(lo);
      setNow({ x: p.x, y: p.y, time: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}` });
    };
    place();
    const id = window.setInterval(place, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <figure>
      <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-36 w-full overflow-visible sm:h-48 lg:h-56" aria-hidden="true">
        <defs>
          <linearGradient id="curve-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--curve)" stopOpacity="0.16" />
            <stop offset="100%" stopColor="var(--curve)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[TOP, (TOP + BOTTOM) / 2, BOTTOM].map((y) => (
          <line key={y} x1="0" x2={W} y1={y} y2={y} stroke="var(--line)" strokeDasharray="2 6" vectorEffect="non-scaling-stroke" />
        ))}
        <path d={AREA} fill="url(#curve-fill)" className="curve-area" />
        <path
          ref={pathRef}
          d={LINE}
          pathLength={1}
          fill="none"
          stroke="var(--curve)"
          strokeWidth="2.25"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="curve-path"
        />
      </svg>

      {now && (
        <div
          className="curve-dot pointer-events-none absolute"
          style={{ left: `${(now.x / W) * 100}%`, top: `${(now.y / H) * 100}%` }}
        >
          <span className="absolute -left-[5px] -top-[5px] block size-2.5 rounded-full bg-curve" />
          <span className="curve-pulse absolute -left-[5px] -top-[5px] block size-2.5 rounded-full bg-curve" />
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-surface px-2.5 py-1 text-xs text-muted shadow-sm">
            {nowLabel} <span className="font-medium tabular-nums text-ink">{now.time}</span>
          </span>
        </div>
      )}
      </div>

      <div className="relative mt-3 h-4 text-[11px] tabular-nums text-faint">
        {TICKS.map((t) => (
          <span
            key={t}
            className={`absolute -translate-x-1/2 first:translate-x-0 last:-translate-x-full ${t % 6 === 0 ? "" : "hidden sm:inline"}`}
            style={{ left: `${(t / 24) * 100}%` }}
          >
            {String(t).padStart(2, "0")}:00
          </span>
        ))}
      </div>
      <figcaption className="mt-4 text-xs text-faint">{caption}</figcaption>
    </figure>
  );
}
