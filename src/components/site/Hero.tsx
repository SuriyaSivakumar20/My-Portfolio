import { MouseEvent } from 'react';
import { hero } from '../../data/site';
import { scrollToSection } from '../../lib/scroll';

const go = (id: string) => (e: MouseEvent) => {
  e.preventDefault();
  scrollToSection(id);
};

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__panel" aria-hidden="true">
        <span className="hero__s">S</span>
        <span className="meta hero__caption">{hero.caption}</span>
      </div>
      <div className="wrap hero__body">
        <p className="eyebrow">{hero.eyebrow.join('  /  ')}</p>
        <h1 id="hero-title" className="h1">
          {hero.title.map((t) => <span key={t} className="block">{t}</span>)}
        </h1>
        <p className="lead">{hero.lead}</p>
        <div className="flex flex-wrap gap-3">
          <a href="#work" className="pill pill--solid" onClick={go('work')}>Explore selected work <span aria-hidden="true">↗</span></a>
          <a href="#contact" className="pill" onClick={go('contact')}>Contact me <span aria-hidden="true">↗</span></a>
        </div>
        <p className="meta">{hero.focus.join(' / ')}</p>
      </div>
      <ol className="wrap pillars">
        {hero.pillars.map((p, i) => (
          <li key={p}><b>{String(i + 1).padStart(2, '0')}</b><span className="meta">{p}</span></li>
        ))}
      </ol>
    </section>
  );
}
