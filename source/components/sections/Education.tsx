import type { Content } from "@/content/types";
import Section from "../Section";

export default function Education({ c }: { c: Content }) {
  const e = c.education;
  return (
    <Section id="education" title={e.title} intro={e.intro}>
      <div className="grid gap-4">
        {e.degrees.map((d) => (
          <article key={d.title} className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-faint md:p-7">
            <p className="text-sm tabular-nums text-faint">{d.period}</p>
            <h3 className="mt-2 text-lg font-semibold tracking-tight md:text-xl">{d.title}</h3>
            <p className="text-muted">{d.school}</p>
            {d.detail && <p className="mt-4 text-[15px] leading-relaxed text-muted">{d.detail}</p>}
          </article>
        ))}
      </div>

      <h3 className="mt-14 text-sm font-medium text-muted">{e.coursesTitle}</h3>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {e.courses.map((d) => (
          <li key={d.title} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
            <span className="text-sm tabular-nums text-faint">{d.period}</span>
            <span>
              <span className="block text-[15px]">{d.title}</span>
              <span className="block text-sm text-muted">{d.school}</span>
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
