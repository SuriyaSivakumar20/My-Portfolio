import { CSSProperties } from 'react';
import Section from './Section';
import Diagram, { DIAGRAMS } from './Diagram';
import { projects } from '../../data/manga';

// real screenshots of the live sites, captured Dec 2026
const SHOTS: Record<string, string> = {
  FoundersCircle: '/projects/founderscircle.jpg',
  cafequick: '/projects/cafequick.jpg',
  ctrlclub: '/projects/ctrlclub.jpg',
};

const host = (url: string) => new URL(url).host;

// each project gets its own coloured mat behind the picture
const MATS = ['--pink', '--yellow', '--green', '--orange', '--lilac'];

export default function Projects() {
  return (
    <Section id="projects" no={3} tone="blue" title="Projects" note="A few things I've built. Live ones are linked.">
      {projects.map((p, i) => (
        <article key={p.id} className="proj" data-reveal>
          <figure className="fig">
            <div className="fig__frame" style={{ '--mat': `var(${MATS[i % MATS.length]})` } as CSSProperties}>
              <span className="fig__tape" aria-hidden="true" />
              {SHOTS[p.id] ? (
                <img src={SHOTS[p.id]} alt={`Home page of ${p.title}`} loading="lazy" width={1440} height={900} />
              ) : DIAGRAMS[p.id] ? (
                <Diagram id={p.id} label={`Pipeline sketch of ${p.title}`} />
              ) : null}
            </div>
            <figcaption className="mono faint">
              fig. {i + 1} — {p.live ? `${host(p.live)}, home page` : 'how it works, sketched'}
            </figcaption>
          </figure>

          <div className="grid gap-4">
            <div>
              <span className="proj__no">
                {p.index}
                {p.date && <span className="faint"> · {p.date}</span>}
              </span>
              <h3 className="display proj__title">{p.title}</h3>
              {p.subtitle && <p className="muted">{p.subtitle}</p>}
            </div>
            {p.summary && <p>{p.summary}</p>}
            {p.bullets && (
              <ul className="ticks muted">
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            <p className="proj__stack mono muted">{p.stack.join(' · ')}</p>
            <div className="proj__links">
              {p.live && (
                <a className="link" href={p.live} target="_blank" rel="noreferrer">
                  Visit {host(p.live)} ↗
                </a>
              )}
              {p.github && (
                <a className="link" href={p.github} target="_blank" rel="noreferrer">
                  Source on GitHub ↗
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </Section>
  );
}
