import { getImage } from '../../data/imageHelpers'

export default function Img({ name, alt, sizes, eager = false, className = '' }) {
  const i = getImage(name)
  return (
    <img
      className={className}
      src={i.src}
      srcSet={i.srcSet}
      sizes={sizes}
      width={i.width}
      height={i.height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
