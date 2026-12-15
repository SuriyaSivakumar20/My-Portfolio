import { useEffect, useRef } from 'react';
import { animate, createDrawable, stagger } from 'animejs';
import { prefersReducedMotion } from '../../lib/anim/reduced';

/* Pipeline sketches for projects with no live site. Nodes come straight from each project's bullets. */
type Node = { x: number; y: number; lines: [string, string?]; accent?: boolean };
type Edge = [number, number, number, number];
type Spec = { nodes: Node[]; edges: Edge[]; note: { x: number; y: number; text: string } };

const W = 135;
const H = 64;

export const DIAGRAMS: Record<string, Spec> = {
  phishing: {
    nodes: [
      { x: 20, y: 188, lines: ['email /', 'message'] },
      { x: 175, y: 188, lines: ['clean +', 'tokenise'] },
      { x: 330, y: 188, lines: ['NLP model', '(TensorFlow)'] },
      { x: 485, y: 188, lines: ['phishing', 'or safe?'], accent: true },
    ],
    edges: [
      [155, 220, 175, 220],
      [310, 220, 330, 220],
      [465, 220, 485, 220],
    ],
    note: { x: 330, y: 172, text: '↓ 96% accuracy' },
  },
  'resume-screener': {
    nodes: [
      { x: 20, y: 75, lines: ['resumes', '(raw text)'] },
      { x: 175, y: 75, lines: ['Pandas', 'clean-up'] },
      { x: 330, y: 75, lines: ['BERT', 'embeddings'] },
      { x: 485, y: 75, lines: ['scikit-learn', 'ranking'] },
      { x: 330, y: 227, lines: ['job', 'description'] },
      { x: 485, y: 227, lines: ['ranked', 'shortlist'], accent: true },
    ],
    edges: [
      [155, 107, 175, 107],
      [310, 107, 330, 107],
      [465, 107, 485, 107],
      [397, 227, 397, 139],
      [552, 139, 552, 227],
    ],
    note: { x: 485, y: 321, text: '↑ by skill-match %' },
  },
};

// arrowhead pointing along the edge's direction
const head = ([x1, y1, x2, y2]: Edge) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p = (d: number) => `${x2 - 8 * Math.cos(a + d)} ${y2 - 8 * Math.sin(a + d)}`;
  return `M${p(0.5)} L${x2} ${y2} L${p(-0.5)}`;
};

export default function Diagram({ id, label }: { id: string; label: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const spec = DIAGRAMS[id];

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lines = createDrawable(svg.current!.querySelectorAll('.d-line'), 0, 0);
    const texts = svg.current!.querySelectorAll('text');
    texts.forEach((t) => (t.style.opacity = '0'));
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        animate(lines, { draw: ['0 0', '0 1'], duration: 900, delay: stagger(110), ease: 'inOutQuad' });
        animate(texts, { opacity: 1, duration: 500, delay: stagger(70, { start: 400 }) });
      },
      { threshold: 0.4 },
    );
    io.observe(svg.current!);
    return () => io.disconnect();
  }, []);

  return (
    <svg ref={svg} className="diagram" viewBox="0 0 640 400" role="img" aria-label={label}>
      {Array.from({ length: 31 }, (_, i) => (
        <line key={`v${i}`} className="d-grid" x1={i * 21} y1={0} x2={i * 21} y2={400} />
      ))}
      {Array.from({ length: 20 }, (_, i) => (
        <line key={`h${i}`} className="d-grid" x1={0} y1={i * 21} x2={640} y2={i * 21} />
      ))}
      {spec.nodes.map((n) => (
        <g key={n.lines.join()}>
          <rect className={`d-line${n.accent ? ' d-accent' : ''}`} x={n.x} y={n.y} width={W} height={H} rx={3} />
          {n.lines.map((l, i) => (
            <text key={l} x={n.x + 12} y={n.y + 27 + i * 19}>{l}</text>
          ))}
        </g>
      ))}
      {spec.edges.map((e) => (
        <g key={e.join()}>
          <path className="d-line" d={`M${e[0]} ${e[1]} L${e[2]} ${e[3]}`} />
          <path className="d-line" d={head(e)} />
        </g>
      ))}
      <text className="d-note" x={spec.note.x} y={spec.note.y}>{spec.note.text}</text>
    </svg>
  );
}
