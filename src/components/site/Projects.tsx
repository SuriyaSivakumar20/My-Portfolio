import { CSSProperties } from 'react';
import { work } from '../../data/site';
import Head from './Head';

const stagger = (i: number) => ({ '--i': i % 2 } as CSSProperties);

export default function Projects() {
  return (
    <section id="work" className="sec wrap" aria-labelledby="work-title">
      <div className="split" data-reveal>
        <div><Head no="03" label="Selected work" title={work.title} id="work-title" /></div>
        <p className="muted">{work.note}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 mt-12">
        {work.projects.map((p, i) => (
          <article key={p.title} className="card card--tall card--lift" data-reveal style={stagger(i)}>
            {p.image && (
              <div className="card__media">
                <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
              </div>
            )}
            <p className="meta">{String(i + 1).padStart(2, '0')} / {p.kind}{p.date && <span className="faint"> · {p.date}</span>}</p>
            <h3 className="h3">{p.title}</h3>
            <p className="muted text-sm">{p.summary}</p>
            {p.bullets.length > 0 && (
              <ul className="ticks">
                {p.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            )}
            <p className="meta">{p.tags.join(' / ')}</p>
            <hr className="rule" />
            <div className="flex flex-wrap gap-5">
              {p.live && <a className="meta link" href={p.live} target="_blank" rel="noreferrer">Live site ↗</a>}
              {p.github && <a className="meta link" href={p.github} target="_blank" rel="noreferrer">Source code ↗</a>}
              {!p.live && !p.github && <span className="meta faint">Private build</span>}
            </div>
          </article>
        ))}
      </div>
      <hr className="rule mt-16" />
      <p className="meta mt-8">More experiments / Selected builds</p>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mt-5">
        {work.more.map((m, i) => (
          <li key={m.title} className="card card--sm card--lift" data-reveal style={{ '--i': i } as CSSProperties}>
            <b className="text-sm">{m.title}</b>
            <span className="muted text-xs">{m.note}</span>
            <span className="meta mt-1">{m.tags.join(' / ')}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
