import { CSSProperties, FormEvent, useState } from 'react';
import { contact } from '../../data/site';
import { profile } from '../../data/content';
import { copyEmail } from '../../lib/toast';
import Icon from './Icon';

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
      <section id="contact" className="sec wrap" aria-labelledby="contact-title">
        <div className="split" >
          <div data-reveal>
            <p className="eyebrow">06 / Contact</p>
            <h2 id="contact-title" className="h1 normal-case !text-[clamp(2.4rem,5.5vw,4.5rem)]">
              {contact.title.map((t) => <span key={t} className="block">{t}</span>)}
            </h2>
            <p className="muted max-w-md mt-6">{contact.body}</p>
            <p className="mt-6 [overflow-wrap:anywhere]">
              <a className="link inline-flex items-center gap-2" href={contact.emailHref}><Icon name="Email" />{contact.email}</a>{' '}
              <button type="button" className="meta faint underline bg-transparent border-0 cursor-pointer p-0 hover:text-[var(--fg)]" onClick={copyEmail}>
                Copy
              </button>
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              {contact.links.map((l) => (
                <a key={l.label} className="pill social" href={l.href} target="_blank" rel="noreferrer">
                  <Icon name={l.label} />{l.label} <span className="arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={onSubmit} noValidate className="card !p-6 grid gap-5 content-start" data-reveal style={{ '--i': 1 } as CSSProperties}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="field">
                <span className="meta">Name</span>
                <input name="name" autoComplete="name" placeholder="How should I address you?" required />
              </label>
              <label className="field">
                <span className="meta">Email</span>
                <input name="email" type="email" autoComplete="email" placeholder="you@company.com" required />
              </label>
            </div>
            <label className="field">
              <span className="meta">Subject</span>
              <input name="subject" placeholder="What is this about?" />
            </label>
            <label className="field">
              <span className="meta">Message</span>
              <textarea name="message" rows={5} placeholder="Tell me about the idea, the role or the collaboration…" required />
            </label>
            <div className="flex flex-wrap items-center gap-4">
              <button className="pill pill--solid cursor-pointer" type="submit" disabled={busy} style={{ opacity: busy ? 0.6 : 1 }}>
                {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent ✓' : 'Send message'}
                {!busy && <span aria-hidden="true">→</span>}
              </button>
              <p className={`text-xs m-0 ${status === 'error' || status === 'invalid' ? 'text-[var(--fg)] font-semibold' : 'muted'}`} role="status" aria-live="polite">
                {STATUS_TEXT[status]}
              </p>
            </div>
          </form>
        </div>
      </section>
      <footer className="wrap footer">
        <b className="meta text-[var(--fg)]">{profile.name}</b>
        <span className="meta faint">Built with intention / © {new Date().getFullYear()}</span>
      </footer>
    </>
  );
}
