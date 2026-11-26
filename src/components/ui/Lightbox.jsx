import { useEffect, useRef } from 'react'
import Icon from './Icon'
import { getImage } from '../../data/imageHelpers'

/** Lightbox accesible basado en <dialog> (foco atrapado, Esc, flechas). */
export default function Lightbox({ items, index, onClose, onChange }) {
  const ref = useRef(null)
  const open = index !== null
  const item = open ? items[index] : null

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      document.documentElement.style.overflow = 'hidden'
    }
    if (!open && d.open) d.close()
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const go = (dir) => onChange((index + dir + items.length) % items.length)
  const onKey = (e) => {
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }
  const img = item ? getImage(item.image) : null

  return (
    <dialog
      ref={ref}
      className="lb"
      aria-label="Vista ampliada del portafolio"
      onClose={() => {
        document.documentElement.style.overflow = ''
        onClose()
      }}
      onKeyDown={onKey}
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      {item && (
        <div className="lb__inner">
          <button type="button" className="lb__btn lb__close" onClick={() => ref.current.close()} aria-label="Cerrar">
            <Icon name="close" />
          </button>
          <figure className="lb__fig">
            <img src={img.src} srcSet={img.srcSet} sizes="92vw" width={img.width} height={img.height} alt={item.alt} />
            <figcaption>
              <span className="eyebrow">{item.category}</span>
              <span className="lb__title">{item.title}</span>
              <span className="lb__count" aria-live="polite">{index + 1} / {items.length}</span>
            </figcaption>
          </figure>
          <button type="button" className="lb__btn lb__prev" onClick={() => go(-1)} aria-label="Imagen anterior">
            <Icon name="chevL" />
          </button>
          <button type="button" className="lb__btn lb__next" onClick={() => go(1)} aria-label="Imagen siguiente">
            <Icon name="chevR" />
          </button>
        </div>
      )}
    </dialog>
  )
}
