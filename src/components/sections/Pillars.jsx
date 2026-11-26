import SectionHeading from '../ui/SectionHeading'
import { pillars } from '../../data/content'

export default function Pillars() {
  return (
    <section id="nosotros" className="section pl on-light" aria-labelledby="pl-title">
      <div className="container">
        <SectionHeading
          id="pl-title"
          eyebrow="Nosotros"
          title="Calidad que se percibe. Resultados que comunican."
          text="Reichs Branding Lab es un estudio de impresión y soluciones gráficas. Esto guía nuestro trabajo."
        />
        <ul className="pl__grid">
          {pillars.map((p, i) => (
            <li key={p.title} className="pl__item" data-reveal style={{ '--d': `${i * 90}ms` }}>
              <span className="pl__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="pl__title">{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
