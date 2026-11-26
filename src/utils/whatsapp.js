import { site } from '../data/site'

const clean = (s, max) => String(s ?? '').replace(/[\u0000-\u001F\u007F]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max)

export function buildWhatsAppUrl(text) {
  const base = site.whatsapp ? `https://wa.me/${site.whatsapp}` : 'https://wa.me/'
  return `${base}?text=${encodeURIComponent(text)}`
}

export const generalQuoteMessage = 'Hola, quisiera solicitar una cotización en Reichs Branding Lab. ¿Me pueden ayudar?'

export function buildQuoteMessage(data) {
  const company = clean(data.company, 80)
  const lines = [
    `Hola, soy ${clean(data.name, 80)}${company ? ` de ${company}` : ''}.`,
    'Quisiera solicitar una cotización en Reichs Branding Lab.',
    '',
    `*Servicio:* ${clean(data.service, 80)}`,
    `*Proyecto:* ${String(data.description ?? '').replace(/\r/g, '').trim().slice(0, 1000)}`,
    '',
    `*WhatsApp:* ${clean(data.whatsapp, 25)}`,
    `*Correo:* ${clean(data.email, 120)}`,
  ]
  return lines.join('\n')
}
