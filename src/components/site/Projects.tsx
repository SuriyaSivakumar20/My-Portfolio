import { work } from '../../data/site';
import Head from './Head';

export default function Projects() {
  return (
    <section id="work" className="sec wrap" aria-labelledby="work-title">
      <div className="split" data-reveal>
        <div><Head no="01" label="Selected work" title={work.title} id="work-title" /></div>
        <p className="muted">{work.note}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 mt-12">
        {work.projects.map((p, i) => (
          <article key={p.title} className="card card--tall" data-reveal>
            <p className="meta">{String(i + 1).padStart(2, '0')} / {p.kind}</p>
            <h3 className="h3">{p.title}</h3>
            <p className="muted text-sm">{p.summary}</p>
            <p className="meta">{p.tags.join(' / ')}</p>
            <hr className="rule" />
            {p.href ? (
              <a className="meta link" href={p.href} target="_blank" rel="noreferrer">Explore project ↗</a>
            ) : (
              <span className="meta faint">Details soon</span>
            )}
          </article>
        ))}
      </div>
      <hr className="rule mt-16" />
      <p className="meta mt-8">More experiments / Selected builds</p>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mt-5">
        {work.more.map((m) => (
          <li key={m.title} className="card card--sm">
            <b className="text-sm">{m.title}</b>
            <span className="meta">{m.tags.join(' / ')}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
