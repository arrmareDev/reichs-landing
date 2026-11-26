import manifest from './imageManifest.json'

const urls = import.meta.glob('../assets/img/*.webp', { eager: true, query: '?url', import: 'default' })
const byFile = Object.fromEntries(Object.entries(urls).map(([p, u]) => [p.split('/').pop(), u]))

/** Devuelve src/srcSet/width/height de una imagen del manifiesto. */
export function getImage(name) {
  const m = manifest[name]
  if (!m) throw new Error(`Imagen no registrada en imageManifest.json: ${name}`)
  const widths = m.widths
  const largest = widths[widths.length - 1]
  const [rw, rh] = m.ratio
  return {
    src: byFile[`${name}-${largest}.webp`],
    srcSet: widths.map((w) => `${byFile[`${name}-${w}.webp`]} ${w}w`).join(', '),
    width: rw,
    height: rh,
  }
}
