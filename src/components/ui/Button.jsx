import Icon from './Icon'

/** Botón/enlace con variantes: primary (dorado), outline, dark, link. */
export default function Button({ href, variant = 'primary', arrow = true, children, className = '', external, ...rest }) {
  const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <a href={href} className={`btn btn--${variant} ${className}`} {...ext} {...rest}>
      <span>{children}</span>
      {arrow && <Icon name="arrow" size={18} className="btn__arrow" />}
    </a>
  )
}
