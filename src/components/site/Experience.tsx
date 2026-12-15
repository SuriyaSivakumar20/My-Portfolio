import Section from './Section';
import { timeline } from '../../data/manga';

export default function Experience() {
  return (
    <Section id="experience" no={2} tone="cream" title="Work" note="Newest first. Open a row for the details.">
      <div className="xp" data-reveal>
        {timeline.map((t, i) => (
          <details key={t.id} open={i < 2}>
            <summary>
              <span className="xp__date mono faint">{t.date}</span>
              <span className="xp__role">
                {t.role} <span className="xp__co">at {t.company}</span>
                {t.current && <span className="tag">now</span>}
              </span>
              <span className="xp__toggle" aria-hidden="true">+</span>
            </summary>
            <div className="xp__body">
              <p className="muted">{t.summary}</p>
              {t.bullets.length > 0 && (
                <ul className="ticks">
                  {t.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              <p className="mono faint">
                {t.place} · {t.tags.join(', ')}
              </p>
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
