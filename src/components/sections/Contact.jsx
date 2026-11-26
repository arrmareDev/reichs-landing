import SectionHeading from '../ui/SectionHeading'
import Icon from '../ui/Icon'
import QuoteForm from '../forms/QuoteForm'
import { site } from '../../data/site'

export default function Contact({ service, onServiceChange }) {
  return (
    <section id="contacto" className="section ct on-light" aria-labelledby="ct-title">
      <div className="container ct__grid">
        <div className="ct__info">
          <SectionHeading
            id="ct-title"
            eyebrow="Contacto y cotizaciones"
            title="Cuéntanos tu proyecto."
            text="Completa el formulario y se abrirá WhatsApp con tu solicitud ya redactada, lista para enviar."
          />
          <ul className="ct__list" data-reveal>
            <li>
              <span className="ct__k">Respuesta</span>
              <span>Te atendemos de forma personalizada por WhatsApp.</span>
            </li>
            {site.email && (
              <li>
                <span className="ct__k">Correo</span>
                <a href={`mailto:${site.email}`}><Icon name="mail" size={16} /> {site.email}</a>
              </li>
            )}
            {site.phone && (
              <li>
                <span className="ct__k">Teléfono</span>
                <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`}><Icon name="phone" size={16} /> {site.phone}</a>
              </li>
            )}
          </ul>
        </div>
        <div className="ct__form" data-reveal>
          <QuoteForm service={service} onServiceChange={onServiceChange} />
        </div>
      </div>
    </section>
  )
}
