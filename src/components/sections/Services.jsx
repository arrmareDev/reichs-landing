import SectionHeading from '../ui/SectionHeading'
import Img from '../ui/Img'
import Icon from '../ui/Icon'
import { services } from '../../data/services'

export default function Services({ onSelectService }) {
  return (
    <section id="servicios" className="section sv on-light" aria-labelledby="sv-title">
      <div className="container">
        <SectionHeading
          id="sv-title"
          eyebrow="Servicios"
          title="Soluciones gráficas que elevan tu marca."
          text="Cada pieza impresa es una oportunidad para comunicar mejor."
        />

        <ol className="sv__grid">
          {services.map((s, i) => (
            <li key={s.id} className="sv__item" data-reveal style={{ '--d': `${(i % 3) * 90}ms` }}>
              <article>
                <div className="sv__media">
                  <Img name={s.image} alt={s.alt} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" />
                  <span className="sv__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="sv__name">{s.name}</h3>
                <p className="sv__desc">{s.description}</p>
                <p className="sv__list">{s.items.join(' · ')}</p>
                <a href="#contacto" className="link" onClick={() => onSelectService(s.name)}>
                  Solicitar información <Icon name="arrow" size={16} className="link__arrow" />
                  <span className="sr-only"> sobre {s.name}</span>
                </a>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
