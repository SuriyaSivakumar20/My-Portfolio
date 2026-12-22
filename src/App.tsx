import { useEffect } from 'react';
import Nav from './components/site/Nav';
import Hero from './components/site/Hero';
import About from './components/site/About';
import Experience from './components/site/Experience';
import Projects from './components/site/Projects';
import Skills from './components/site/Skills';
import Achievements from './components/site/Achievements';
import Contact from './components/site/Contact';
import { startScroll } from './lib/scroll';
import { nav, work } from './data/site';
import { siteMeta } from './data/content';

/** Old hash-less URLs (/about, /projects …) still land on the right section. */
const PATH_TO_SECTION: Record<string, string> = Object.fromEntries(
  [...nav.map((s) => [`/${s.id}`, s.id]), ['/projects', 'work'], ['/skills', 'stack']],
);

export default function App() {
  useEffect(() => startScroll(), []);

  /* one observer fades every [data-reveal] block in once */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    document.querySelectorAll('[data-reveal], .sec').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const target = PATH_TO_SECTION[window.location.pathname.replace(/\/+$/, '') || '/'];
    if (!target) return;
    const id = window.setTimeout(() => document.getElementById(target)?.scrollIntoView({ block: 'start' }), 60);
    return () => window.clearTimeout(id);
  }, []);

  /* structured data for the projects */
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Projects by Suriya Sivakumar',
      description: siteMeta.description,
      itemListElement: work.projects.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'CreativeWork',
          name: p.title,
          description: p.summary,
          keywords: p.tags.join(', '),
          ...(p.live ?? p.github ? { url: p.live ?? p.github } : {}),
          author: { '@type': 'Person', '@id': 'https://suriyasivakumar20.vercel.app/#person' },
        },
      })),
    });
    document.head.appendChild(script);
    return () => script.remove();
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
    </>
  );
}
