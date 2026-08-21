import Reveal from './Reveal';

function Section({ id, eyebrow, title, lede, children, className = '' }) {
  const headingId = id ? `${id}-title` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`section ${className}`.trim()}
    >
      <div className="shell">
        <Reveal className="section__head">
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
          <h2 id={headingId}>{title}</h2>
          {lede ? <p className="lede">{lede}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

export default Section;
