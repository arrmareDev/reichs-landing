import { useEffect, useState } from 'react'
import { WhatsAppGlyph } from '../ui/Icon'
import { buildWhatsAppUrl, generalQuoteMessage } from '../../utils/whatsapp'

/** Botón flotante: aparece tras el hero y se oculta con el menú móvil abierto. */
export default function WhatsAppFloat({ hidden }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 560)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <a
      href={buildWhatsAppUrl(generalQuoteMessage)}
      className={`wa ${show && !hidden ? 'is-on' : ''}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp (se abre en una pestaña nueva)"
      tabIndex={show && !hidden ? 0 : -1}
    >
      <WhatsAppGlyph />
      <span className="wa__label">WhatsApp</span>
    </a>
  )
}
