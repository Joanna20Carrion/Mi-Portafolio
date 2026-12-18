import type { Content } from "@/content/types";
import { asset } from "@/lib/asset";
import Section from "../Section";

export default function About({ c }: { c: Content }) {
  const a = c.about;
  return (
    <Section
      id="about"
      title={a.title}
      aside={
        <div className="mt-8 aspect-[3/4] w-full max-w-[16rem] overflow-hidden rounded-3xl border border-line bg-tint sm:max-w-xs">
          <img
            src={asset("/joanna-canada.jpg")}
            alt={a.photoAlt}
            width={900}
            height={1198}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
          />
        </div>
      }
    >
      <div className="space-y-5 text-pretty text-lg leading-relaxed text-ink/90 md:text-xl">
        {a.paragraphs.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>

      <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
        {a.facts.map((f) => (
          <div key={f.label} className="bg-surface p-5">
            <dt className="text-sm text-faint">{f.label}</dt>
            <dd className="mt-1 font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-12 text-sm font-medium text-muted">{a.interestsTitle}</h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {a.interests.map((i) => (
          <li key={i} className="rounded-full border border-line px-4 py-2 text-sm">
            {i}
          </li>
        ))}
      </ul>
    </Section>
  );
}
