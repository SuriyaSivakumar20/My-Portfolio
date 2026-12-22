import { experience } from '../../data/site';
import Head from './Head';

export default function Experience() {
  return (
    <section id="experience" className="sec wrap" aria-labelledby="experience-title">
      <Head no="03" label="Experience" title={['The work behind the work.']} id="experience-title" />
      <ol className="timeline mt-12">
        {experience.map((x) => (
          <li key={x.company} data-reveal>
            <p className="meta">{x.role}</p>
            <h3 className="h3">{x.company}</h3>
            <p className="muted text-sm">{x.summary}</p>
            <p className="meta mt-6">{x.tags.join(' / ')}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
