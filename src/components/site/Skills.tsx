import Section from './Section';
import { skillGroups } from '../../data/manga';

export default function Skills() {
  return (
    <Section id="skills" no={4} tone="ink" title="Toolbox" note="What I reach for, grouped roughly by layer.">
      <div className="tools" data-reveal>
        {skillGroups.map((g) => (
          <div key={g.id}>
            <h3>{g.title}</h3>
            <p className="faint">{g.blurb}</p>
            <ul>
              {g.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
