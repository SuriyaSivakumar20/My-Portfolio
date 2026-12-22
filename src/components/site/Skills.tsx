import { toolkit } from '../../data/site';
import Head from './Head';

export default function Skills() {
  return (
    <section id="stack" className="sec wrap" aria-labelledby="stack-title">
      <Head no="04" label="Toolkit" title={['The tools behind the work.']} id="stack-title" />
      <div className="grid gap-4 md:grid-cols-2 mt-12">
        {toolkit.map((g) => (
          <div key={g.label} className="card" data-reveal>
            <p className="meta">{g.label}</p>
            <ul className="flex flex-wrap gap-2 mt-3">
              {g.items.map((s) => <li key={s} className="chip">{s}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
