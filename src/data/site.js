// Configuración del sitio. Los datos de contacto vienen de variables de entorno (.env):
// si están vacíos NO se muestran ni se inventan.
const env = import.meta.env ?? {}

export const site = {
  name: 'Reichs Branding Lab',
  label: 'REICHS BRANDING LAB · PRINT & CREATIVE STUDIO',
  tagline: 'Ideas que toman forma.',
  whatsapp: (env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, ''),
  email: env.VITE_CONTACT_EMAIL || '',
  phone: env.VITE_CONTACT_PHONE || '',
  quoteApiUrl: env.VITE_QUOTE_API_URL || '',
  socials: [
    { name: 'Instagram', url: env.VITE_SOCIAL_INSTAGRAM || '' },
    { name: 'Facebook', url: env.VITE_SOCIAL_FACEBOOK || '' },
    { name: 'TikTok', url: env.VITE_SOCIAL_TIKTOK || '' },
  ].filter((s) => s.url),
}

export const navLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'portafolio', label: 'Portafolio' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'contacto', label: 'Contacto' },
]

export const heroProducts = [
  'Catálogos',
  'Tarjetas corporativas',
  'Packaging',
  'Revistas',
  'Material publicitario',
  'Papelería empresarial',
]
