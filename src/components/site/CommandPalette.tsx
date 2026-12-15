import { KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react';
import { animate } from 'animejs';
import { sectionIndex } from '../../data/manga';
import { links } from '../../data/content';
import { scrollToSection } from '../../lib/scroll';
import { copyEmail } from '../../lib/toast';

type Cmd = { label: string; hint: string; run: () => void };

const open = (url: string) => window.open(url, '_blank', 'noopener,noreferrer');

// same names the nav and section headings use
const RENAME: Record<string, string> = { Experience: 'Work', Skills: 'Toolbox' };

const COMMANDS: Cmd[] = [
  // hints match the section numbers (About = 01); Home has none
  ...sectionIndex.map((s, i) => ({
    label: `Go to ${RENAME[s.name] ?? s.name}`,
    hint: i ? String(i).padStart(2, '0') : '↑',
    run: () => scrollToSection(s.id),
  })),
  { label: 'Copy email address', hint: 'Copy', run: copyEmail },
  { label: 'Write me an email', hint: 'Mail', run: () => (window.location.href = links.email) },
  { label: 'Open résumé (PDF)', hint: 'PDF', run: () => open(links.resume) },
  { label: 'GitHub', hint: '↗', run: () => open(links.github) },
  { label: 'LinkedIn', hint: '↗', run: () => open(links.linkedin) },
  { label: 'Instagram', hint: '↗', run: () => open(links.instagram) },
];

export default function CommandPalette({ isOpen, setOpen }: { isOpen: boolean; setOpen: (v: boolean) => void }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);

  const list = useMemo(() => COMMANDS.filter((c) => c.label.toLowerCase().includes(q.trim().toLowerCase())), [q]);

  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(!isOpen);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, setOpen]);

  useEffect(() => {
    if (!isOpen) return;
    opener.current = document.activeElement;
    setQ('');
    setSel(0);
    animate(panel.current!, { opacity: [0, 1], scale: [0.96, 1], translateY: [-12, 0], duration: 450, ease: 'outExpo' });
    return () => (opener.current as HTMLElement | null)?.focus?.();
  }, [isOpen]);

  if (!isOpen) return null;

  const run = (c?: Cmd) => {
    if (!c) return;
    setOpen(false);
    c.run();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') setOpen(false);
    else if (e.key === 'Enter') run(list[sel]);
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      setSel((s) => (s + step + list.length) % Math.max(list.length, 1));
    }
  };

  return (
    <div className="cmdk-backdrop" data-lenis-prevent onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div ref={panel} className="cmdk" role="dialog" aria-modal="true" aria-label="Command menu" onKeyDown={onKeyDown}>
        <input
          autoFocus
          value={q}
          onChange={(e) => (setQ(e.target.value), setSel(0))}
          placeholder="Where to? Type a command…"
          role="combobox"
          aria-expanded="true"
          aria-controls="cmdk-list"
          aria-activedescendant={list[sel] ? `cmdk-${sel}` : undefined}
        />
        <ul id="cmdk-list" role="listbox">
          {list.map((c, i) => (
            <li
              key={c.label}
              id={`cmdk-${i}`}
              role="option"
              aria-selected={i === sel}
              onMouseEnter={() => setSel(i)}
              onClick={() => run(c)}
            >
              <span>{c.label}</span>
              <span className="mono faint">{c.hint}</span>
            </li>
          ))}
          {!list.length && <li className="faint">Nothing matches “{q}”.</li>}
        </ul>
        <div className="cmdk__foot mono">
          <span>↑↓ Navigate</span>
          <span>↵ Open</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
