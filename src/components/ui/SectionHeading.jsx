export default function SectionHeading({ id, eyebrow, title, text, tone = 'light', className = '' }) {
  return (
    <header className={`sh sh--${tone} ${className}`} data-reveal>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="sh__title">{title}</h2>
      {text && <p className="sh__text">{text}</p>}
    </header>
  )
}
