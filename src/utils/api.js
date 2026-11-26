import { site } from '../data/site'

/**
 * Punto de integración futura con un backend. Si VITE_QUOTE_API_URL está definido se envía
 * el JSON (sin bloquear WhatsApp). El servidor DEBE volver a validar y sanear los datos.
 */
export async function sendQuoteToApi(payload) {
  if (!site.quoteApiUrl) return { sent: false }
  try {
    const ctrl = new AbortController()
    const t = setTimeout(() => ctrl.abort(), 8000)
    const res = await fetch(site.quoteApiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl.signal,
    })
    clearTimeout(t)
    return { sent: res.ok }
  } catch {
    return { sent: false }
  }
}
