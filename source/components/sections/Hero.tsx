import type { Content } from "@/content/types";
import { links } from "@/content/links";
import { asset } from "@/lib/asset";
import LoadCurve from "../LoadCurve";
import { DownloadIcon } from "../icons";

export default function Hero({ c }: { c: Content }) {
  const h = c.hero;
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="rise flex items-center gap-2.5 text-sm text-muted" style={{ animationDelay: "0.05s" }}>
              <span className="size-1.5 rounded-full bg-curve" aria-hidden="true" />
              {h.role}
            </p>
            <h1
              className="rise mt-6 text-[clamp(3rem,9vw,6.25rem)] font-semibold leading-[0.92] tracking-[-0.045em]"
              style={{ animationDelay: "0.15s" }}
            >
              {h.name}
            </h1>
            <p className="rise mt-8 max-w-xl text-balance text-xl leading-snug tracking-tight md:text-2xl" style={{ animationDelay: "0.3s" }}>
              {h.statement}
            </p>
            <p className="rise mt-5 max-w-xl text-pretty leading-relaxed text-muted" style={{ animationDelay: "0.4s" }}>
              {h.intro}
            </p>
            <div className="rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: "0.5s" }}>
              <a
                href="#projects"
                className="inline-flex h-12 items-center rounded-full bg-accent px-6 text-[15px] font-medium text-accent-ink transition-[filter,transform] hover:brightness-105 active:scale-[0.98]"
              >
                {h.primary}
              </a>
              <a
                href={asset(links.cv)}
                download
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-[15px] font-medium transition-colors hover:border-faint"
              >
                <DownloadIcon />
                {h.cv}
              </a>
            </div>
          </div>

          <div className="rise lg:col-span-5" style={{ animationDelay: "0.25s" }}>
            <div className="relative aspect-[4/5] w-full max-w-[18rem] sm:max-w-sm lg:mx-auto overflow-hidden rounded-[28px] border border-line bg-tint lg:max-w-none">
              <img
                src={asset("/joanna-carrion.jpg")}
                alt={h.photoAlt}
                width={1000}
                height={1000}
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover object-[50%_20%]"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 lg:mt-20">
          <LoadCurve caption={h.curveCaption} nowLabel={h.nowLabel} />
        </div>
      </div>
      <div className="h-16 md:h-24" />
    </section>
  );
}
