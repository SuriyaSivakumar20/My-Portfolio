import { ReactNode } from 'react';

export type Tone = 'cream' | 'yellow' | 'blue' | 'ink' | 'pink' | 'lilac';

/** Full-bleed colour band; inside it, a sticky margin heading on the left and content on the right. */
export default function Section({ id, no, title, note, tone, children }: { id: string; no: number; title: string; note: string; tone: Tone; children: ReactNode }) {
  return (
    <section id={id} className={`band band--${tone}`} aria-labelledby={`${id}-title`}>
      <div className="sec wrap">
        <header className="sec__head">
          <span className="sec__no">§ {no}</span>
          <h2 id={`${id}-title`} className={`display sec__title${title.length > 9 ? ' sec__title--long' : ''}`}>{title}</h2>
          <p className="sec__note">{note}</p>
        </header>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
