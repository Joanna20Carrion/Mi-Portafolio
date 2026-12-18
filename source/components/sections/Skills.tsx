import type { Content } from "@/content/types";
import Section from "../Section";

export default function Skills({ c }: { c: Content }) {
  const s = c.skills;
  return (
    <Section id="skills" title={s.title} intro={s.intro}>
      <div className="grid gap-4 sm:grid-cols-2">
        {s.groups.map((g, i) => (
          <article
            key={g.name}
            className={`group rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-faint ${
              i === s.groups.length - 1 && s.groups.length % 2 === 1 ? "sm:col-span-2" : ""
            }`}
          >
            <h3 className="font-semibold tracking-tight">{g.name}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((it) => (
                <li key={it} className="rounded-lg bg-tint px-3 py-1.5 text-sm text-ink/90 transition-colors group-hover:text-ink">
                  {it}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
