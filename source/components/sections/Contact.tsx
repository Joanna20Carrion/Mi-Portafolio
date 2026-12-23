import type { Content } from "@/content/types";
import { links } from "@/content/links";
import { asset } from "@/lib/asset";
import CopyEmail from "../CopyEmail";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, ScholarIcon } from "../icons";

export default function Contact({ c }: { c: Content }) {
  const k = c.contact;
  const items = [
    { href: links.linkedin, label: k.linkedin, sub: "in/joanna-carrion-perez", icon: <LinkedInIcon /> },
    { href: links.github, label: k.github, sub: "Joanna20Carrion", icon: <GitHubIcon /> },
    { href: links.scholar, label: k.scholar, sub: "scholar.google.com", icon: <ScholarIcon /> },
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
        <h2 id="contact-title" className="text-[clamp(2.75rem,8vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
          {k.title}
        </h2>
        <p className="mt-6 max-w-xl text-pretty text-lg text-muted">{k.text}</p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${links.email}`}
            className="group inline-flex items-center gap-3 text-xl font-medium tracking-tight underline decoration-line decoration-2 underline-offset-8 transition-colors hover:decoration-curve md:text-3xl"
          >
            <MailIcon className="size-6 text-curve" />
            {links.email}
          </a>
          <CopyEmail email={links.email} lang={c.lang} />
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((i) => (
            <a
              key={i.href}
              href={i.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-faint"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-tint text-ink">{i.icon}</span>
              <span>
                <span className="block font-medium">{i.label}</span>
                <span className="block text-sm text-muted">{i.sub}</span>
              </span>
            </a>
          ))}
          <a
            href={asset(links.cv)}
            download
            className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-faint"
          >
            <span className="grid size-11 place-items-center rounded-xl bg-accent text-accent-ink">
              <DownloadIcon className="size-5" />
            </span>
            <span>
              <span className="block font-medium">{k.cv}</span>
              <span className="block text-sm text-muted">PDF</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
