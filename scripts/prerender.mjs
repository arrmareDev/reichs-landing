// Pre-renderiza la landing a HTML estático (mejor SEO y LCP), inlinea el CSS crítico
// y precarga las fuentes del primer viewport. React hidrata después.
import { readFile, writeFile, rm, readdir } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const root = process.cwd()
const { render } = await import(pathToFileURL(path.join(root, 'dist-server/entry-server.js')).href)
const htmlPath = path.join(root, 'dist/index.html')
let html = await readFile(htmlPath, 'utf8')
if (!html.includes('<!--app-html-->')) throw new Error('Marcador <!--app-html--> no encontrado en dist/index.html')

// 1) HTML renderizado
html = html.replace('<!--app-html-->', render())

// 2) CSS inline (evita una petición bloqueante)
html = await replaceAsync(html, /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g, async (_, href) => {
  const css = await readFile(path.join(root, 'dist', href), 'utf8')
  return `<style>${css}</style>`
})

// 3) Preload de fuentes críticas
const files = await readdir(path.join(root, 'dist/assets'))
const critical = [/^manrope-latin-wght-normal.*\.woff2$/, /^cormorant-garamond-latin-500-normal.*\.woff2$/, /^cormorant-garamond-latin-500-italic.*\.woff2$/]
const preloads = critical
  .map((re) => files.find((f) => re.test(f)))
  .filter(Boolean)
  .map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${f}" />`)
  .join('\n    ')
html = html.replace('<script>document.documentElement.classList.add', `${preloads}\n    <script>document.documentElement.classList.add`)

await writeFile(htmlPath, html)
await rm(path.join(root, 'dist-server'), { recursive: true, force: true })
console.log('✓ Prerender completado: HTML estático + CSS inline + preload de fuentes')

async function replaceAsync(str, re, fn) {
  const matches = [...str.matchAll(re)]
  const out = await Promise.all(matches.map((m) => fn(...m)))
  let i = 0
  return str.replace(re, () => out[i++])
}
