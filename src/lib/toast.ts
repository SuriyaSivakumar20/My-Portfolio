import { animate } from 'animejs';
import { links } from '../data/content';

export function toast(message: string) {
  const el = document.createElement('div');
  el.className = 'toast mono';
  el.setAttribute('role', 'status');
  el.textContent = message;
  document.body.appendChild(el);
  animate(el, { opacity: [0, 1], translateY: [20, 0], duration: 500, ease: 'outExpo' });
  animate(el, { opacity: 0, delay: 2200, duration: 400, onComplete: () => el.remove() });
}

export async function copyEmail() {
  try {
    await navigator.clipboard.writeText(links.emailRaw);
    toast('Email copied to clipboard');
  } catch {
    window.location.href = links.email;
  }
}
