import { education } from '../../data/site';

export default function Education() {
  return (
    <section id="education" className="sec wrap" aria-labelledby="education-title" data-reveal>
      <p className="eyebrow">05 / Education</p>
      <h2 id="education-title" className="h3 !text-[clamp(1.4rem,2.4vw,2rem)]">{education.degree}</h2>
      <p className="muted text-sm">{education.school}</p>
      <p className="meta">{education.meta.join(' / ')}</p>
    </section>
  );
}
