import type { Content } from "@/content/types";
import Section from "../Section";

export default function Service({ c }: { c: Content }) {
  const v = c.service;
  return (
    <Section id="service" title={v.title} intro={v.intro}>
      <h3 className="text-sm font-medium text-muted">{v.reviewTitle}</h3>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {v.reviews.map((r) => (
          <li key={r.venue} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <span className="text-sm tabular-nums text-faint">{r.years}</span>
            <span>
              <span className="block text-[15px] font-medium">{r.venue}</span>
              <span className="block text-sm text-muted">{r.role}</span>
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
