import { MouseEvent, useEffect, useState } from 'react';
import { nav } from '../../data/site';
import { scrollToSection } from '../../lib/scroll';

export default function Nav() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    nav.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <header className="nav">
      <nav className="wrap nav__inner" aria-label="Main">
        <a href="#home" className="logo" onClick={go('home')}>SURIYA SIVAKUMAR.</a>
        <div className="nav__links">
          {nav.map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={active === s.id} onClick={go(s.id)}>{s.label}</a>
          ))}
        </div>
        <span className="pill pill--ghost nav__badge"><i className="dot" />Software / Product</span>
      </nav>
    </header>
  );
}
