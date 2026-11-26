import SectionHeading from '../ui/SectionHeading'
import { steps } from '../../data/content'

export default function Process() {
  return (
    <section id="proceso" className="section pr on-light-2" aria-labelledby="pr-title">
      <div className="container">
        <SectionHeading id="pr-title" eyebrow="Proceso de trabajo" title="De la idea al resultado final." />
        <ol className="pr__list">
          {steps.map((s, i) => (
            <li key={s.n} className="pr__item" data-reveal style={{ '--d': `${i * 110}ms` }}>
              <span className="pr__n" aria-hidden="true">{s.n}</span>
              <h3 className="pr__title"><span className="sr-only">Paso {i + 1}: </span>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
