import type { Content } from "@/content/types";
import Section from "../Section";
import { ExternalIcon } from "../icons";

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
              {r.proofs && r.proofs.length > 0 && (
                <span className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  {r.proofs.map((pf) => (
                    <a
                      key={pf.url}
                      href={pf.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-link underline decoration-line underline-offset-4 hover:decoration-current"
                    >
                      {v.proofLabel} {pf.label}
                      <ExternalIcon className="size-3.5" />
                    </a>
                  ))}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
