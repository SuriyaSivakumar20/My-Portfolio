import { experience } from '../../data/site';
import Head from './Head';

export default function Experience() {
  return (
    <section id="experience" className="sec wrap" aria-labelledby="experience-title">
      <Head no="02" label="Experience" title={['The work behind the work.']} id="experience-title" />
      <ol className="timeline mt-12">
        {experience.map((x) => (
          <li key={x.id} data-reveal>
            <p className="meta">{x.role}{x.current && <span className="now">Now</span>}</p>
            <h3 className="h3">{x.company}</h3>
            <p className="meta faint">{x.date} · {x.place}</p>
            <p className="muted text-sm max-w-3xl">{x.summary}</p>
            <ul className="ticks max-w-3xl">
              {x.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
            <ul className="flex flex-wrap gap-2 mt-2">
              {x.tags.map((t) => <li key={t} className="chip">{t}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
