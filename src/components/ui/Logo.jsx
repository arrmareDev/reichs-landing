import goldLogo from '../../assets/brand/logo-gold-450.webp'
import goldLogoLg from '../../assets/brand/logo-gold-900.webp'
import navyLogo from '../../assets/brand/logo-navy-450.webp'
import navyLogoLg from '../../assets/brand/logo-navy-900.webp'

// Proporciones originales del logotipo: 1614 × 732 (no deformar).
const RATIO = { w: 1614, h: 732 }

export default function Logo({ tone = 'gold', width = 132, className = '', lazy = false }) {
  const sm = tone === 'gold' ? goldLogo : navyLogo
  const lg = tone === 'gold' ? goldLogoLg : navyLogoLg
  return (
    <img
      className={`logo ${className}`}
      src={sm}
      srcSet={`${sm} 450w, ${lg} 900w`}
      sizes={`${width}px`}
      width={width}
      height={Math.round((width * RATIO.h) / RATIO.w)}
      alt="Reichs Branding Lab"
      decoding="async"
      loading={lazy ? 'lazy' : undefined}
    />
  )
}
