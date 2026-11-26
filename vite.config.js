import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const NAME = 'Reichs Branding Lab'
const TITLE = 'Reichs Branding Lab | Imprenta, impresión publicitaria y diseño gráfico'
const DESC =
  'Imprenta y servicios de impresión: material publicitario, papelería corporativa, catálogos, revistas, packaging y gran formato. Solicita tu cotización.'

/**
 * SEO en build: canonical, Open Graph, Twitter Cards, JSON-LD, robots.txt y sitemap.xml.
 * Si VITE_SITE_URL está vacío NO se inventa ningún dominio: se omiten canonical, og:url,
 * imágenes sociales absolutas y sitemap.
 */
function seoPlugin(env) {
  const site = (env.VITE_SITE_URL || '').replace(/\/+$/, '')
  const abs = (p) => (site ? `${site}${p}` : '')
  return {
    name: 'reichs-seo',
    transformIndexHtml() {
      const og = [
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'es_ES' },
        { property: 'og:site_name', content: NAME },
        { property: 'og:title', content: TITLE },
        { property: 'og:description', content: DESC },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: TITLE },
        { name: 'twitter:description', content: DESC },
      ]
      if (site) {
        og.push(
          { property: 'og:url', content: abs('/') },
          { property: 'og:image', content: abs('/og-image.jpg') },
          { property: 'og:image:width', content: '1200' },
          { property: 'og:image:height', content: '630' },
          { property: 'og:image:alt', content: 'Logotipo de Reichs Branding Lab sobre piezas impresas' },
          { name: 'twitter:image', content: abs('/og-image.jpg') },
        )
      }
      const tags = og.map((attrs) => ({ tag: 'meta', attrs, injectTo: 'head' }))
      if (site) tags.push({ tag: 'link', attrs: { rel: 'canonical', href: abs('/') }, injectTo: 'head' })

      const sameAs = [env.VITE_SOCIAL_INSTAGRAM, env.VITE_SOCIAL_FACEBOOK, env.VITE_SOCIAL_TIKTOK].filter(Boolean)
      const org = {
        '@type': 'Organization',
        '@id': site ? `${site}/#organization` : undefined,
        name: NAME,
        slogan: 'Ideas que toman forma.',
        description: DESC,
        url: site || undefined,
        logo: site ? abs('/icon-512.png') : undefined,
        email: env.VITE_CONTACT_EMAIL || undefined,
        telephone: env.VITE_CONTACT_PHONE || undefined,
        sameAs: sameAs.length ? sameAs : undefined,
      }
      const graph = [org, { '@type': 'WebSite', name: NAME, url: site || undefined, inLanguage: 'es', publisher: site ? { '@id': `${site}/#organization` } : undefined }]
      tags.push({
        tag: 'script',
        attrs: { type: 'application/ld+json' },
        children: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
        injectTo: 'head',
      })
      return tags
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${abs('/sitemap.xml')}\n` : ''}`,
      })
      if (site) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${abs('/')}</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n`,
        })
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return {
    plugins: [react(), seoPlugin(env)],
    build: { target: 'es2020', cssCodeSplit: false, assetsInlineLimit: 0 },
  }
})
