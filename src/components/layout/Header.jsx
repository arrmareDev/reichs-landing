import { useEffect, useState } from 'react'
import Logo from '../ui/Logo'
import Button from '../ui/Button'
import { navLinks } from '../../data/site'
import { useScrolled } from '../../hooks/useScrolled'
import { useActiveSection } from '../../hooks/useActiveSection'

const ids = navLinks.map((l) => l.id)

export default function Header({ onMenuChange }) {
  const scrolled = useScrolled(24)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(ids)

  useEffect(() => {
    onMenuChange?.(open)
    document.documentElement.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      document.documentElement.style.overflow = ''
    }
  }, [open, onMenuChange])

  const close = () => setOpen(false)

  return (
    <>
    <header className={`hd ${scrolled || open ? 'is-solid' : ''}`}>
      <div className="container hd__bar">
        <a href="#inicio" className="hd__logo" aria-label="Reichs Branding Lab — ir al inicio" onClick={close}>
          <Logo width={118} />
        </a>

        <nav className="hd__nav" aria-label="Principal">
          <ul>
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} aria-current={active === l.id ? 'true' : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Button href="#contacto" variant="primary" className="hd__cta" arrow={false}>
          Solicitar cotización
        </Button>

        <button
          type="button"
          className="hd__toggle"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="hd__bars" aria-hidden="true" />
        </button>
      </div>
    </header>

      <div id="menu-movil" className={`mm ${open ? 'is-open' : ''}`} inert={!open}>
        <nav aria-label="Menú móvil" className="container mm__inner">
          <ul>
            {navLinks.map((l, i) => (
              <li key={l.id} style={{ '--i': i }}>
                <a href={`#${l.id}`} onClick={close} aria-current={active === l.id ? 'true' : undefined}>
                  <span className="mm__n">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <Button href="#contacto" variant="primary" onClick={close}>
            Solicitar cotización
          </Button>
        </nav>
      </div>
    </>
  )
}
