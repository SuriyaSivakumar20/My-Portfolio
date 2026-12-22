import { about } from '../../data/site';
import Head from './Head';

export default function About() {
  return (
    <section id="about" className="sec wrap" aria-labelledby="about-title">
      <div className="split" data-reveal>
        <div><Head no="02" label="About" title={about.title} id="about-title" /></div>
        <div>
          <p className="muted">{about.body}</p>
          <ol className="flex flex-wrap gap-3 mt-10">
            {about.verbs.map((v, i) => (
              <li key={v} className="card card--sm min-w-[7.5rem]">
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
