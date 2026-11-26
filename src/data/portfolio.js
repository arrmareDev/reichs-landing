// Galería del portafolio. Hoy son COMPOSICIONES ILUSTRATIVAS (mockups).
// Para usar fotografías reales: guarda tus imágenes WebP en src/assets/img/ con el patrón
// <nombre>-<ancho>.webp (ej. tarjetas-600.webp y tarjetas-1000.webp), agrégalas a
// imageManifest.json y cambia el campo `image` de cada ítem. Nada más.
export const portfolio = [
  { id: 'revistas', image: 'p_magazines', category: 'Impresión editorial', title: 'Revistas', cls: 'pf--wide', alt: 'Tres revistas impresas con portadas editoriales en azul, marfil y dorado' },
  { id: 'tarjetas', image: 'p_cards', category: 'Papelería corporativa', title: 'Tarjetas de presentación', cls: 'pf--square pf--drop', alt: 'Tarjetas de presentación en marfil, azul noche y dorado' },
  { id: 'flyers', image: 'p_flyers', category: 'Impresión publicitaria', title: 'Flyers', cls: 'pf--tall', alt: 'Tres flyers impresos con tipografía editorial' },
  { id: 'catalogos', image: 'p_catalog', category: 'Impresión editorial', title: 'Catálogos', cls: 'pf--tall-lg pf--drop', alt: 'Catálogos de tapa dura en azul noche y marfil' },
  { id: 'packaging', image: 'p_packaging', category: 'Packaging', title: 'Packaging', cls: 'pf--land', alt: 'Cajas personalizadas, etiquetas y stickers con acabado dorado' },
  { id: 'papeleria', image: 'p_stationery', category: 'Papelería corporativa', title: 'Papelería empresarial', cls: 'pf--wide', alt: 'Hoja membretada, sobres y tarjetas de una papelería corporativa' },
  { id: 'publicitario', image: 'p_ads', category: 'Material publicitario', title: 'Material publicitario', cls: 'pf--square pf--drop', alt: 'Conjunto de material publicitario: flyer, libreta, etiqueta colgante y caja' },
]
