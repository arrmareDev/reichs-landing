import Button from '../ui/Button'
import { site, heroProducts } from '../../data/site'
import { buildWhatsAppUrl, generalQuoteMessage } from '../../utils/whatsapp'

export default function Hero() {
  return (
    <section id="inicio" className="hero on-dark" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--gold">{site.label}</p>
          <h1 id="hero-title" className="hero__title">
            Las grandes ideas merecen una impresión <em>extraordinaria.</em>
          </h1>
          <p className="hero__lead">
            Transformamos ideas en piezas gráficas que comunican, conectan y dejan huella. Calidad, creatividad y
            atención al detalle en cada proyecto.
          </p>
          <div className="hero__actions">
            <Button href="#servicios" variant="primary">Explorar servicios</Button>
            <Button href="#contacto" variant="outline">Solicitar cotización</Button>
          </div>
        </div>

        <figure className="hero__media">
          <img
            src="/img/hero-800.webp"
            srcSet="/img/hero-480.webp 480w, /img/hero-800.webp 800w, /img/hero-1200.webp 1200w"
            sizes="(min-width: 1024px) 44vw, 92vw"
            width="1200"
            height="1500"
            alt="Composición editorial de catálogos, revistas, tarjetas corporativas, etiquetas y sobres impresos con el logotipo de Reichs Branding Lab"
            fetchPriority="high"
            decoding="async"
          />
        </figure>
      </div>

      <div className="container">
        <ul className="hero__products" aria-label="Productos que imprimimos">
          {heroProducts.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
