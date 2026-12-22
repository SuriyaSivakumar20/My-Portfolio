import { CSSProperties, MouseEvent } from 'react';
import { education, hero } from '../../data/site';
import { scrollToSection } from '../../lib/scroll';
import HeroScene from './HeroScene';

const go = (id: string) => (e: MouseEvent) => {
  e.preventDefault();
  scrollToSection(id);
};

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__top">
      <div className="hero__panel">
        <HeroScene />
        <img className="hero__art" src="/art/luffy-cutout.png" alt="Suriya Sivakumar wearing a Luffy sticker over his face, taking a mirror selfie" width={900} height={980} />
        <span className="meta hero__caption" aria-hidden="true">{hero.caption}</span>
      </div>
      <div className="wrap hero__body">
        <p className="eyebrow rise">{hero.eyebrow.join('  /  ')}</p>
        <h1 id="hero-title" className="h1">
          {hero.title.map((t, i) => (
            <span key={t} className="line"><span style={{ '--i': i } as CSSProperties}>{t}</span></span>
          ))}
        </h1>
        <p className="lead rise">{hero.lead}</p>
        <div className="flex flex-wrap gap-3 rise">
          <a href="#work" className="pill pill--solid" onClick={go('work')}>Explore selected work <span className="arrow" aria-hidden="true">↗</span></a>
          <a href="#contact" className="pill" onClick={go('contact')}>Contact me <span className="arrow" aria-hidden="true">↗</span></a>
        </div>
        <div id="education" className="edu rise" aria-label="Education">
          <p className="meta">Education / {education.meta.join(' / ')}</p>
          <b>{education.degree}</b>
          <p className="muted text-sm">{education.school} · {education.details.join(' · ')}</p>
        </div>
      </div>
      </div>
      <ol className="wrap pillars rise">
        {hero.pillars.map((p, i) => (
          <li key={p}><b>{String(i + 1).padStart(2, '0')}</b><span className="meta">{p}</span></li>
        ))}
      </ol>
      <div className="ticker" aria-hidden="true">
        <div className="ticker__track">
          {[0, 1].map((k) => (
            <span key={k}>{hero.ticker.map((w) => <span key={w}>{w}<i>✦</i></span>)}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
