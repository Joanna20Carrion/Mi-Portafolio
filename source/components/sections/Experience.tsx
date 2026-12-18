import type { Content } from "@/content/types";
import Section from "../Section";

export default function Experience({ c }: { c: Content }) {
  const e = c.experience;
  return (
    <Section id="experience" title={e.title} intro={e.intro}>
      <ol className="relative border-l border-line">
        {e.roles.map((r) => (
          <li key={r.title + r.period} className="relative pb-12 pl-8 last:pb-0 md:pl-10">
            <span
              className={`absolute -left-[5px] top-2 size-[9px] rounded-full ring-4 ring-bg ${r.current ? "bg-curve" : "bg-faint"}`}
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-faint">
              <span className="tabular-nums">{r.period}</span>
              <span aria-hidden="true">/</span>
              <span>{r.place}</span>
              {r.current && (
                <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-medium text-curve">{e.now}</span>
              )}
            </div>
            <h3 className="mt-2 text-lg font-semibold tracking-tight md:text-xl">{r.title}</h3>
            <p className="text-muted">{r.org}</p>
            <ul className="mt-4 space-y-2">
              {r.points.map((p) => (
                <li key={p} className="relative pl-5 text-[15px] leading-relaxed text-muted before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-faint">
                  {p}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <h3 className="mt-16 text-sm font-medium text-muted">{e.leadershipTitle}</h3>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {e.leadership.map((l) => (
          <li key={l.text} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
            <span className="text-sm tabular-nums text-faint">{l.period}</span>
            <span className="text-[15px]">{l.text}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
