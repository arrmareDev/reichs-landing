import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource-variable/manrope/wght.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import './styles/sections.css'
import App from './App.jsx'

const el = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)
if (el.hasChildNodes()) hydrateRoot(el, app)
else createRoot(el).render(app)
