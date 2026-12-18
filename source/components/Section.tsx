export default function Section({
  id,
  title,
  intro,
  aside,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12 lg:gap-12">
        <header className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight md:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-3 max-w-xs text-pretty text-muted">{intro}</p>}
          {aside}
        </header>
        <div className="min-w-0 lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}
