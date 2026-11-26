import Button from '../ui/Button'
import { buildWhatsAppUrl, generalQuoteMessage } from '../../utils/whatsapp'
import iconGold from '../../assets/brand/icon-gold.webp'

export default function CtaBand() {
  return (
    <section id="cotizar" className="cta on-dark" aria-labelledby="cta-title">
      <img className="cta__mark" src={iconGold} alt="" width="300" height="227" loading="lazy" decoding="async" />
      <div className="container cta__inner" data-reveal>
        <p className="eyebrow eyebrow--gold">Cotización</p>
        <h2 id="cta-title" className="cta__title">Tu próximo proyecto comienza <em>aquí.</em></h2>
        <p className="cta__text">
          Cuéntanos qué necesitas y preparemos juntos una solución gráfica a la altura de tu marca.
        </p>
        <div className="cta__actions">
          <Button href={buildWhatsAppUrl(generalQuoteMessage)} variant="primary" external>
            Solicitar cotización por WhatsApp
          </Button>
          <Button href="#contacto" variant="outline">Contactar con nosotros</Button>
        </div>
      </div>
    </section>
  )
}
