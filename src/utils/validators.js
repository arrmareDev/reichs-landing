const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateQuote(v) {
  const e = {}
  const name = v.name.trim()
  if (!name) e.name = 'Escribe tu nombre completo.'
  else if (name.length < 3 || !/\s|\p{L}{3,}/u.test(name)) e.name = 'Ingresa un nombre válido.'
  const digits = v.whatsapp.replace(/[\s()+\-.]/g, '')
  if (!digits) e.whatsapp = 'Escribe tu número de WhatsApp.'
  else if (!/^\d{7,15}$/.test(digits)) e.whatsapp = 'Usa solo números (de 7 a 15 dígitos), con código de país si es posible.'
  if (!v.email.trim()) e.email = 'Escribe tu correo electrónico.'
  else if (!EMAIL.test(v.email.trim())) e.email = 'Ingresa un correo válido, por ejemplo nombre@empresa.com.'
  if (!v.service) e.service = 'Selecciona el servicio que necesitas.'
  const d = v.description.trim()
  if (!d) e.description = 'Cuéntanos brevemente tu proyecto.'
  else if (d.length < 10) e.description = 'Agrega un poco más de detalle (mínimo 10 caracteres).'
  else if (d.length > 1000) e.description = 'Máximo 1000 caracteres.'
  if (v.company.length > 80) e.company = 'Máximo 80 caracteres.'
  return e
}
