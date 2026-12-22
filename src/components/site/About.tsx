import { CSSProperties } from 'react';
import { about } from '../../data/site';
import Head from './Head';

export default function About() {
  return (
    <section id="about" className="sec wrap" aria-labelledby="about-title">
      <div className="split" data-reveal>
        <div><Head no="01" label="About" title={about.title} id="about-title" /></div>
        <div className="grid gap-5">
          <p className="muted">{about.body}</p>
          <p className="muted">{about.more}</p>
          <ul className="flex flex-wrap gap-2">
            {about.interests.map((x) => <li key={x} className="chip">{x}</li>)}
          </ul>
          <ol className="flex flex-wrap gap-3 mt-5">
            {about.verbs.map((v, i) => (
              <li key={v} className="card card--sm card--lift min-w-[7.5rem]" data-reveal style={{ '--i': i } as CSSProperties}>
                <span className="meta">{String(i + 1).padStart(2, '0')}</span>
                <b className="meta text-[var(--fg)]">{v}</b>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
