import Section from './Section';
import { about } from '../../data/manga';

// the lead sentence only; the rest of the intro predates the current role
const lede = about.intro.split('. ')[0] + '.';

export default function About() {
  return (
    <Section id="about" no={1} tone="yellow" title="About" note="The short version.">
      <p className="lede" data-reveal>{lede}</p>

      <dl className="spec" data-reveal>
        {about.blocks.map((b) => (
          <div key={b.label}>
            <dt>{b.label}</dt>
            <dd>
              <strong className="font-semibold">{b.value}</strong> <span className="faint">· {b.meta}</span>
              {b.lines.filter((l) => l !== b.value).map((l) => (
                <span key={l} className="block muted">{l}</span>
              ))}
            </dd>
          </div>
        ))}
        <div>
          <dt>Into</dt>
          <dd>{about.interests.join(', ')}.</dd>
        </div>
      </dl>
    </Section>
  );
}
