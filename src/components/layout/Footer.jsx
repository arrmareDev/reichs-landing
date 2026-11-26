import Logo from '../ui/Logo'
import Icon from '../ui/Icon'
import { navLinks, site } from '../../data/site'
import { services } from '../../data/services'
import { buildWhatsAppUrl, generalQuoteMessage } from '../../utils/whatsapp'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="ft">
      <div className="container">
        <div className="ft__top">
          <div className="ft__brand">
            <Logo width={150} lazy />
            <p>
              Estudio de impresión y soluciones gráficas. Convertimos ideas en piezas impresas con calidad, creatividad
              y atención al detalle.
            </p>
          </div>

          <nav aria-label="Navegación del pie de página" className="ft__col">
            <h2 className="ft__h">Navegación</h2>
            <ul>
              {navLinks.map((l) => (
                <li key={l.id}><a href={`#${l.id}`}>{l.label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="ft__col">
            <h2 className="ft__h">Servicios</h2>
            <ul>
              {services.map((s) => (
                <li key={s.id}><a href="#servicios">{s.name}</a></li>
              ))}
            </ul>
          </div>

          <div className="ft__col">
            <h2 className="ft__h">Contacto</h2>
            <ul>
              <li><a href={buildWhatsAppUrl(generalQuoteMessage)} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a></li>
              {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
              {site.phone && <li><a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`}>{site.phone}</a></li>}
              <li><a href="#contacto">Formulario de cotización</a></li>
            </ul>
            {site.socials.length > 0 && (
              <ul className="ft__social" aria-label="Redes sociales">
                {site.socials.map((s) => (
                  <li key={s.name}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} (se abre en una pestaña nueva)`}>
                      <Icon name={s.name.toLowerCase()} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <p className="ft__tag">
          REICHS BRANDING LAB <span aria-hidden="true">—</span> <em>{site.tagline}</em>
        </p>
        <div className="ft__bottom">
          <small>© {year} Reichs Branding Lab. Todos los derechos reservados.</small>
          <a href="#inicio">Volver arriba <Icon name="arrow" size={16} className="ft__up" /></a>
        </div>
      </div>
    </footer>
  )
}
