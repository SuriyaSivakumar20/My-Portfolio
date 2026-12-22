import Lenis from 'lenis';
import { prefersReducedMotion } from './anim/reduced';

let lenis: Lenis | null = null;

/** Smooth wheel scrolling. Returns a cleanup fn. Off under reduced motion. */
export function startScroll(): () => void {
  if (prefersReducedMotion()) return () => undefined;
  lenis = new Lenis({ autoRaf: true, duration: 1.1 });
  return () => {
    lenis?.destroy();
    lenis = null;
  };
}

/** Scroll to a section id, clearing the sticky nav. */
export function scrollToSection(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  const navH = document.querySelector<HTMLElement>('.nav')?.offsetHeight ?? 68;
  if (lenis) lenis.scrollTo(el, { offset: id === 'home' ? -200 : -navH });
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}
