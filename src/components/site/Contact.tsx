import { contact } from '../../data/site';
import { profile } from '../../data/content';

export default function Contact() {
  return (
    <>
      <section id="contact" className="sec wrap" aria-labelledby="contact-title" data-reveal>
        <p className="eyebrow">06 / Contact</p>
        <h2 id="contact-title" className="h1 normal-case !text-[clamp(2.4rem,5.5vw,4.5rem)]">
          {contact.title.map((t) => <span key={t} className="block">{t}</span>)}
        </h2>
        <p className="muted max-w-md">{contact.body}</p>
        <div className="flex flex-wrap gap-3 mt-8">
          {contact.links.map((l) => (
            <a key={l.label} className="pill min-w-[8rem]" href={l.href} target="_blank" rel="noreferrer">
              {l.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        <p className="meta faint mt-5">{contact.handle}</p>
      </section>
      <footer className="wrap footer">
        <b className="meta text-[var(--fg)]">{profile.name}</b>
        <span className="meta faint">Built with intention / © {new Date().getFullYear()}</span>
      </footer>
    </>
  );
}
