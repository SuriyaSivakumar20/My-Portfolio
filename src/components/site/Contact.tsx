import { FormEvent, useState } from 'react';
import { contact } from '../../data/manga';
import { links, profile } from '../../data/content';
import { copyEmail } from '../../lib/toast';
import { scrollToSection } from '../../lib/scroll';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xaqqrlbb';
type Status = 'idle' | 'sending' | 'sent' | 'error' | 'invalid';

const STATUS_TEXT: Record<Status, string> = {
  idle: 'Your message goes straight to my inbox.',
  sending: 'Sending your message…',
  sent: '✓ Message sent — I will get back to you soon.',
  error: 'Something went wrong. Please email me directly instead.',
  invalid: 'Please add your name, a valid email and a message.',
};

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const filled = ['name', 'email', 'message'].every((k) => String(data.get(k) ?? '').trim());
    if (!filled || !form.checkValidity()) return setStatus('invalid');

    setStatus('sending');
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, { method: 'POST', headers: { Accept: 'application/json' }, body: data });
      if (!res.ok) return setStatus('error');
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  const busy = status === 'sending' || status === 'sent';

  return (
    <>
      <section id="contact" className="band band--pink" aria-labelledby="contact-title">
        <div className="wrap pt-[clamp(4rem,9vw,7rem)] pb-[clamp(4rem,8vw,6rem)]">
          <span className="sec__no">§ 6</span>
          <h2 id="contact-title" className="display hello mt-2" data-reveal>Say hello.</h2>

          <div className="mt-10 grid gap-14 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <div className="grid gap-8 content-start" data-reveal>
              <p className="lede">{contact.intro[0]}</p>
              <p className="text-xl m-0 [overflow-wrap:anywhere]">
                <a className="link" href={links.email}>{links.emailRaw}</a>{' '}
                <button className="mono faint underline bg-transparent border-0 cursor-pointer p-0 hover:text-[var(--blue)]" onClick={copyEmail}>
                  (copy)
                </button>
              </p>
              <dl className="spec !mt-0">
                {contact.channels.slice(1).map((c) => (
                  <div key={c.label}>
                    <dt>{c.label}</dt>
                    <dd>
                      <a className="link" href={c.href} target="_blank" rel="noreferrer">{c.value}</a>
                    </dd>
                  </div>
                ))}
                <div>
                  <dt>Open to</dt>
                  <dd>{contact.aside.join(', ')}.</dd>
                </div>
              </dl>
            </div>

            <form onSubmit={onSubmit} noValidate className="grid gap-5 content-start" data-reveal>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="field">
                  <span className="mono muted">Name</span>
                  <input name="name" autoComplete="name" placeholder="How should I address you?" required />
                </label>
                <label className="field">
                  <span className="mono muted">Email</span>
                  <input name="email" type="email" autoComplete="email" placeholder="you@company.com" required />
                </label>
              </div>
              <label className="field">
                <span className="mono muted">Subject</span>
                <input name="subject" placeholder="What is this about?" />
              </label>
              <label className="field">
                <span className="mono muted">Message</span>
                <textarea name="message" rows={6} placeholder="Tell me about the idea, the role or the collaboration…" required />
              </label>
              <div className="flex flex-wrap items-center gap-5 mt-2">
                <button className="btn" type="submit" disabled={busy} style={{ opacity: busy ? 0.6 : 1 }}>
                  {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent ✓' : contact.button}
                  {!busy && <span aria-hidden="true">→</span>}
                </button>
                <p className={`mono m-0 ${status === 'error' || status === 'invalid' ? 'font-semibold' : 'muted'}`} role="status" aria-live="polite">
                  {STATUS_TEXT[status]}
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      <footer className="band band--ink">
        <div className="footer wrap mono">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Set in Archivo &amp; IBM Plex Mono. Press <kbd>Ctrl</kbd> <kbd>K</kbd> to jump around.</span>
          <a className="link" href="#home" onClick={(e) => (e.preventDefault(), scrollToSection('home'))}>Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
