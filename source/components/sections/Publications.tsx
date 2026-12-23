import type { Content } from "@/content/types";
import Section from "../Section";
import { links } from "@/content/links";
import { ExternalIcon, ScholarIcon } from "../icons";

export default function Publications({ c }: { c: Content }) {
  const p = c.publications;
  return (
    <Section
      id="publications"
      title={p.title}
      intro={p.intro}
      aside={
        <a
          href={links.scholar}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium transition-colors hover:border-faint hover:text-link"
        >
          <ScholarIcon className="size-4" />
          {p.scholar}
        </a>
      }
    >
      {p.submitted.length > 0 && (
        <div className="mb-10">
          <h3 className="text-sm font-medium text-muted">{p.submittedLabel}</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {p.submitted.map((s) => (
              <li key={s.text} className="grid gap-2 py-6 sm:grid-cols-[5rem_1fr] sm:gap-6">
                <span className="text-sm tabular-nums text-faint">{s.year}</span>
                <span>
                  <span className="block text-pretty font-medium leading-snug">{s.text}</span>
                  <span className="mt-1.5 block text-sm text-muted">{s.venue}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {p.funding.length > 0 && (
        <div className="mb-10">
          <h3 className="text-sm font-medium text-muted">{p.fundingLabel}</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {p.funding.map((f) => (
              <li key={f.title}>
                <a
                  href={f.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-2 py-6 sm:grid-cols-[5rem_1fr_auto] sm:gap-6"
                >
                  <span className="text-sm tabular-nums text-faint">{f.period}</span>
                  <span>
                    <span className="block text-pretty font-medium leading-snug transition-colors group-hover:text-link">{f.title}</span>
                    <span className="mt-1.5 block text-sm text-muted">{f.detail}</span>
                  </span>
                  <ExternalIcon className="hidden size-4 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-link sm:block" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <ol className="divide-y divide-line border-y border-line">
        {p.items.map((i) => (
          <li key={i.url}>
            <a
              href={i.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-2 py-6 sm:grid-cols-[5rem_1fr_auto] sm:gap-6"
            >
              <span className="text-sm tabular-nums text-faint">{i.year}</span>
              <span>
                <span className="block text-pretty font-medium leading-snug transition-colors group-hover:text-link">{i.title}</span>
                <span className="mt-1.5 block text-sm text-muted">{i.venue}</span>
              </span>
              <ExternalIcon className="hidden size-4 text-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-link sm:block" />
            </a>
          </li>
        ))}
      </ol>

      <a
        href={p.press.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-10 flex items-center justify-between gap-6 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-faint"
      >
        <span>
          <span className="block text-sm text-faint">{p.pressLabel}</span>
          <span className="mt-1 block font-medium">{p.press.title}</span>
          <span className="block text-sm text-muted">{p.press.outlet}</span>
        </span>
        <ExternalIcon className="size-5 shrink-0 text-faint transition-colors group-hover:text-link" />
      </a>
    </Section>
  );
}
