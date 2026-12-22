/** Section eyebrow ("01 / SELECTED WORK") + two-line display title. */
export default function Head({ no, label, title, id }: { no: string; label: string; title: string[]; id: string }) {
  return (
    <>
      <p className="eyebrow">{no} / {label}</p>
      <h2 id={id} className="h2">
        {title.map((t) => <span key={t} className="block">{t}</span>)}
      </h2>
    </>
  );
}
