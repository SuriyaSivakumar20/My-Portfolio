import { useEffect, useRef } from 'react';
import { animate, createDrawable } from 'animejs';
import { profile, links } from '../../data/content';
import { timeline } from '../../data/manga';
import { prefersReducedMotion } from '../../lib/anim/reduced';

const [now, before] = timeline;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const ring = useRef<SVGPathElement>(null);
  const poster = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // next frame, so the highlighter transition actually runs
    const id = requestAnimationFrame(() => root.current!.classList.add('is-in'));
    if (!prefersReducedMotion()) {
      animate(createDrawable(ring.current!), { draw: ['0 0', '0 1'], duration: 1100, delay: 900, ease: 'inOutQuad' });
      // the poster drops onto the page like a print being pinned
      animate(poster.current!, { opacity: [0, 1], translateY: [-40, 0], rotate: [-8, 0], duration: 1300, delay: 200, ease: 'outElastic(1, .75)' });
    }
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <header id="home" ref={root} className="hero band band--cream">
      <div className="wrap hero__inner">
        <div className="hero__text">
          <p className="hero__hello">Hello — I'm {profile.name}, a software engineer.</p>
          <h1 className="display hero__title">
            I don't just write code <span className="mark">I build solutions</span>,I turn complex problems into practical{' '}
            <span className="circled">
              scalable products
              <svg viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true">
                <path ref={ring} d="M22 18 C 70 4, 230 2, 284 22 C 304 32, 296 62, 240 72 C 170 82, 60 80, 18 64 C -4 54, 2 26, 44 14 C 70 8, 96 7, 120 8" />
              </svg>
            </span>
          </h1>
        </div>

        <figure className="hero__poster">
          <div ref={poster}>
            <div className="fig__frame">
              <span className="fig__tape" aria-hidden="true" />
              <img src="/art/hero-poster.jpg" alt={`Illustrated portrait of ${profile.name}`} width={1400} height={788} fetchPriority="high" />
            </div>
          </div>
        </figure>

        <dl className="hero__meta">
          <div>
            <dt className="mono faint">Now</dt>
            <dd>{now.role}, {now.company} <span className="faint">({now.date.split(' — ')[0]} – )</span></dd>
          </div>
          <div>
            <dt className="mono faint">Before</dt>
            <dd>{before.role}, {before.company}</dd>
          </div>
          <div>
            <dt className="mono faint">Elsewhere</dt>
            <dd className="flex flex-wrap gap-x-4">
              <a className="link" href={links.resume} target="_blank" rel="noreferrer">Résumé (PDF)</a>
              <a className="link" href={links.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="link" href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </dd>
          </div>
        </dl>
      </div>
    </header>
  );
}
