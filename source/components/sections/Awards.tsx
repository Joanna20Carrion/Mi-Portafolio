import type { Content } from "@/content/types";
import Section from "../Section";

export default function Awards({ c }: { c: Content }) {
  const a = c.awards;
  return (
    <Section id="certifications" title={a.title} intro={a.intro}>
      <h3 className="text-sm font-medium text-muted">{a.honorsTitle}</h3>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {a.honors.map((h) => (
          <li key={h.title} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
            <span className={`text-sm tabular-nums ${h.year.startsWith("[") ? "text-curve" : "text-faint"}`}>{h.year}</span>
            <span>
              <span className="block text-[15px] font-medium">{h.title}</span>
              <span className="block text-sm text-muted">{h.issuer}</span>
            </span>
          </li>
        ))}
      </ul>

      <h3 className="mt-14 text-sm font-medium text-muted">{a.certsTitle}</h3>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {a.certs.map((ct) => (
          <li key={ct.title} className="rounded-xl border border-line bg-surface p-4 transition-colors hover:border-faint">
            <p className="text-[15px] font-medium leading-snug">{ct.title}</p>
            <p className="mt-1 text-sm text-muted">
              {ct.issuer}
              {ct.year && <span className="tabular-nums text-faint">, {ct.year}</span>}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
