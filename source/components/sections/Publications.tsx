import type { Content } from "@/content/types";
import Section from "../Section";
import { ExternalIcon } from "../icons";

export default function Publications({ c }: { c: Content }) {
  const p = c.publications;
  return (
    <Section id="publications" title={p.title} intro={p.intro}>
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
