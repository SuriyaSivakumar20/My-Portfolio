import { CSSProperties } from 'react';
import { achievements } from '../../data/manga';
import Head from './Head';

export default function Achievements() {
  return (
    <section id="achievements" className="sec wrap" aria-labelledby="achievements-title">
      <Head no="05" label="Achievements" title={['Milestones along the way.']} id="achievements-title" />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-12">
        {achievements.map((a, i) => (
          <li key={a.id} className="card card--lift !p-0 overflow-hidden" data-reveal style={{ '--i': i % 4 } as CSSProperties}>
            <div className="card__media !rounded-none !m-0">
              <img src={a.image} alt={a.title} loading="lazy" />
            </div>
            <div className="grid gap-2 p-5">
              <p className="meta">{a.meta} · <span className="faint">{a.date}</span></p>
              <h3 className="text-base font-semibold leading-snug m-0">{a.title}</h3>
              <p className="muted text-sm">{a.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
