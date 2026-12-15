import { MouseEvent, useEffect, useRef, useState } from 'react';
import { navSections } from '../../data/manga';
import { links, profile } from '../../data/content';
import { scrollToSection } from '../../lib/scroll';

const LABELS: Record<string, string> = { experience: 'Work', skills: 'Toolbox' };

export default function Nav({ onMenu }: { onMenu: () => void }) {
  const [active, setActive] = useState('home');
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    navSections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    const onScroll = () => bar.current!.classList.toggle('is-stuck', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <nav ref={bar} className="nav" aria-label="Main">
      <div className="wrap nav__inner">
        <a href="#home" className="wordmark" onClick={go('home')}>
          <b>{profile.name}</b>
          <span className="hidden sm:inline">Software engineer</span>
        </a>
        <div className="nav__links">
          {navSections.slice(1).map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={active === s.id} onClick={go(s.id)}>
              {LABELS[s.id] ?? s.label}
            </a>
          ))}
          <a href={links.resume} target="_blank" rel="noreferrer">Résumé ↗</a>
        </div>
        <button className="menu-btn" onClick={onMenu}>Menu</button>
      </div>
    </nav>
  );
}
