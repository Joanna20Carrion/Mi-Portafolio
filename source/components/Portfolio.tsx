import type { Content } from "@/content/types";
import Header from "./Header";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Education from "./sections/Education";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Publications from "./sections/Publications";
import Service from "./sections/Service";
import Awards from "./sections/Awards";
import Contact from "./sections/Contact";

export default function Portfolio({ c }: { c: Content }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">
        {c.nav.skip}
      </a>
      <Header c={c} />
      <main id="main">
        <Hero c={c} />
        <About c={c} />
        <Experience c={c} />
        <Education c={c} />
        <Skills c={c} />
        <Projects c={c} />
        <Publications c={c} />
        <Service c={c} />
        <Awards c={c} />
        <Contact c={c} />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-faint sm:px-8">
          <p>© {new Date().getFullYear()} {c.footer.rights}</p>
          <a href="#top" className="hover:text-ink">{c.footer.top}</a>
        </div>
      </footer>
    </>
  );
}
