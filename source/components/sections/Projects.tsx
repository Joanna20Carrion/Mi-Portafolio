"use client";

import { useState } from "react";
import type { Content, ProjectCategory } from "@/content/types";
import { links } from "@/content/links";
import Section from "../Section";
import Cover from "../Cover";
import { CodeIcon, ExternalIcon, GitHubIcon } from "../icons";

type Filter = "all" | ProjectCategory;

export default function Projects({ c }: { c: Content }) {
  const p = c.projects;
  const [filter, setFilter] = useState<Filter>("all");
  const shown = p.items.filter((i) => filter === "all" || i.category === filter);
  const filters: Filter[] = ["all", "energy", "data", "ml"];

  return (
    <Section id="projects" title={p.title} intro={p.intro}>
      <div role="group" aria-label={p.title} className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const count = f === "all" ? p.items.length : p.items.filter((i) => i.category === f).length;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`h-9 rounded-full border px-4 text-sm transition-colors ${
                filter === f ? "border-ink bg-ink text-bg" : "border-line text-muted hover:border-faint hover:text-ink"
              }`}
            >
              {p.filters[f]} <span className="tabular-nums opacity-60">{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2">
        {shown.map((item) => (
          <li key={item.title}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-faint">
              <div className="aspect-[2/1] overflow-hidden border-b border-line bg-tint">
                <Cover kind={item.cover} seed={p.items.indexOf(item)} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  {item.code ? (
                    <a href={item.code} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 focus-visible:outline-none">
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                </h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{item.description}</p>
                {item.note && <p className="mt-3 text-xs text-faint">{item.note}</p>}
                <div className="mt-5 flex items-end justify-between gap-4">
                  <ul className="flex flex-wrap gap-1.5">
                    {item.tools.map((t) => (
                      <li key={t} className="rounded-md bg-tint px-2 py-1 text-xs text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <span className="relative z-10 flex shrink-0 gap-3 text-sm">
                    {item.code && (
                      <span className="inline-flex items-center gap-1.5 text-link">
                        <CodeIcon />
                        {p.code}
                      </span>
                    )}
                    {item.demo && (
                      <a href={item.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-link hover:underline">
                        {p.demo}
                        <ExternalIcon />
                      </a>
                    )}
                  </span>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <a
        href={links.github}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex items-center gap-2.5 rounded-full border border-line px-5 py-3 text-sm transition-colors hover:border-faint"
      >
        <GitHubIcon className="size-4" />
        {p.more}
      </a>
    </Section>
  );
}
