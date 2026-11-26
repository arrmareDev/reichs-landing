# Reichs Branding Lab — Landing page

Landing profesional en **React 19 + Vite**, con HTML pre-renderizado (SEO/LCP), CSS propio (sin frameworks),
tipografías autoalojadas (Cormorant Garamond + Manrope) y JavaScript mínimo (sin librerías de animación).

## Comandos

```bash
npm install        # una sola vez
npm run dev        # desarrollo en http://localhost:5173
npm run build      # genera /dist listo para subir (HTML pre-renderizado + sitemap/robots)
npm run preview    # prueba local del build en http://localhost:4173
```

## Datos reales (lo primero que debes completar)

Copia `.env.example` a `.env` y completa **solo** lo que sea real. Lo que quede vacío no se muestra en la web.

| Variable | Qué activa |
| --- | --- |
| `VITE_WHATSAPP_NUMBER` | Número de WhatsApp (formato internacional, solo dígitos). Sin él, los botones abren WhatsApp para elegir contacto. |
| `VITE_SITE_URL` | Dominio final: activa canonical, Open Graph con imagen, `sitemap.xml` y datos estructurados completos. |
| `VITE_CONTACT_EMAIL` / `VITE_CONTACT_PHONE` | Muestra correo/teléfono en Contacto y pie de página. |
| `VITE_SOCIAL_*` | Muestra los iconos de redes en el pie de página. |
| `VITE_QUOTE_API_URL` | Integración futura: cada cotización se envía además por `POST` JSON a tu API (el servidor debe validar y sanear). |

> Después de editar `.env` ejecuta de nuevo `npm run build`.

## Contenido editable

- `src/data/services.js` — servicios (propuesta inicial; ajústala a los servicios reales).
- `src/data/portfolio.js` — galería. Hoy son **composiciones ilustrativas**; para fotos reales guarda WebP en
  `src/assets/img/<nombre>-<ancho>.webp`, regístralas en `src/data/imageManifest.json` y cambia `image`.
- `src/data/content.js` — pilares y pasos del proceso.
- `src/data/site.js` — etiquetas, navegación y datos de contacto.
- `src/styles/tokens.css` — paleta y tipografías de marca.

## Estructura

```
src/
├── assets/        brand/ (logotipo e ícono) · img/ (mockups WebP responsive)
├── components/    layout/ · sections/ · ui/ · forms/
├── data/          contenido editable + manifiesto de imágenes
├── hooks/         useReveal · useScrolled · useActiveSection
├── styles/        tokens · base · components · sections
├── utils/         whatsapp · validators · api
├── App.jsx · main.jsx · entry-server.jsx
public/            favicon, og-image, imágenes del hero
scripts/prerender.mjs
```

## Formulario de cotización

Valida en el navegador (nombre, WhatsApp, correo, servicio, descripción), incluye campo trampa y tiempo mínimo
anti-spam, y abre WhatsApp con un mensaje estructurado. Si más adelante existe backend, define
`VITE_QUOTE_API_URL` y vuelve a validar los datos en el servidor.

## Publicación

Sube el contenido de `dist/` a cualquier hosting estático (Netlify, Vercel, Cloudflare Pages, cPanel, Nginx).
Es un sitio de una sola página: no requiere reglas de reescritura.
