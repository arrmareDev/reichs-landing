import { useState } from 'react'
import SectionHeading from '../ui/SectionHeading'
import Img from '../ui/Img'
import Icon from '../ui/Icon'
import Lightbox from '../ui/Lightbox'
import { portfolio } from '../../data/portfolio'

export default function Portfolio() {
  const [index, setIndex] = useState(null)
  return (
    <section id="portafolio" className="section pf on-dark" aria-labelledby="pf-title">
      <div className="container">
        <SectionHeading
          id="pf-title"
          tone="dark"
          eyebrow="Portafolio"
          title="El detalle marca la diferencia."
          text="Descubre cómo convertimos conceptos en piezas gráficas con personalidad."
        />
        <p className="pf__note" data-reveal>Composiciones ilustrativas de referencia del tipo de piezas que producimos.</p>

        <ul className="pf__grid">
          {portfolio.map((p, i) => (
            <li key={p.id} className={`pf__item ${p.cls}`} data-reveal style={{ '--d': `${(i % 3) * 80}ms` }}>
              <button
                type="button"
                className="pf__btn"
                onClick={() => setIndex(i)}
                aria-haspopup="dialog"
                aria-label={`Ampliar: ${p.title}`}
              >
                <Img name={p.image} alt={p.alt} sizes="(min-width: 1024px) 40vw, 92vw" />
                <span className="pf__cap">
                  <span className="pf__cat">{p.category}</span>
                  <span className="pf__title">{p.title}</span>
                  <Icon name="expand" size={18} className="pf__icon" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <Lightbox items={portfolio} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </section>
  )
}
