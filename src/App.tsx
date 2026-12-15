import { useEffect, useState } from 'react';
import Nav from './components/site/Nav';
import Hero from './components/site/Hero';
import About from './components/site/About';
import Experience from './components/site/Experience';
import Projects from './components/site/Projects';
import Skills from './components/site/Skills';
import Achievements from './components/site/Achievements';
import Contact from './components/site/Contact';
import CommandPalette from './components/site/CommandPalette';
import { startScroll } from './lib/scroll';
import { projects, sectionIndex } from './data/manga';
import { siteMeta } from './data/content';

/** Old hash-less URLs (/about, /projects …) still land on the right section. */
const PATH_TO_SECTION: Record<string, string> = Object.fromEntries(
  sectionIndex.map((s) => [`/${s.id === 'home' ? '' : s.id}`, s.id]),
);

export default function App() {
  const [menu, setMenu] = useState(false);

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
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const target = PATH_TO_SECTION[window.location.pathname.replace(/\/+$/, '') || '/'];
    if (!target || target === 'home') return;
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
      itemListElement: projects.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'CreativeWork',
          name: p.title,
          description: p.summary ?? p.subtitle,
          keywords: p.stack.join(', '),
          ...(p.live ? { url: p.live } : {}),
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
      <Nav onMenu={() => setMenu(true)} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <CommandPalette isOpen={menu} setOpen={setMenu} />
    </>
  );
}
