import { CSSProperties } from 'react';
import Section from './Section';
import { achievements } from '../../data/manga';

export default function Achievements() {
  return (
    <Section id="achievements" no={5} tone="lilac" title="Achievements" note="Milestones, talks and wins along the way.">
      <ul className="prints">
        {achievements.map((a, i) => (
          <li key={a.id} className="print" data-reveal style={{ '--d': `${(i % 3) * 90}ms` } as CSSProperties}>
            {i % 2 === 0 && <span className="fig__tape" aria-hidden="true" />}
            <img src={a.image} alt={a.title} loading="lazy" />
            <div className="print__body">
              <p className="mono m-0">
                <span className="print__tag">{a.meta}</span> {a.date}
              </p>
              <h3>{a.title}</h3>
              <p className="muted m-0">{a.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
