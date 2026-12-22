import { CSSProperties } from 'react';
import { toolkit } from '../../data/site';
import Head from './Head';

export default function Skills() {
  return (
    <section id="stack" className="sec wrap" aria-labelledby="stack-title">
      <Head no="04" label="Toolkit" title={['The tools behind the work.']} id="stack-title" />
      <div className="grid gap-4 md:grid-cols-2 mt-12">
        {toolkit.map((g, gi) => (
          <div key={g.label} className="card card--lift" data-reveal style={{ '--i': gi % 2 } as CSSProperties}>
            <p className="meta">{g.label}</p>
            <ul className="flex flex-wrap gap-2 mt-3 chips">
              {g.items.map((s, i) => <li key={s} className="chip" style={{ '--c': i } as CSSProperties}>{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
