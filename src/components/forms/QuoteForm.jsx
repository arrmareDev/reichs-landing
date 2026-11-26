import { useEffect, useRef, useState } from 'react'
import Icon from '../ui/Icon'
import { services } from '../../data/services'
import { validateQuote } from '../../utils/validators'
import { buildQuoteMessage, buildWhatsAppUrl } from '../../utils/whatsapp'
import { sendQuoteToApi } from '../../utils/api'

const OTHER = 'Otro / No estoy seguro'
const EMPTY = { name: '', company: '', whatsapp: '', email: '', service: '', description: '', website: '' }

export default function QuoteForm({ service, onServiceChange }) {
  const [v, setV] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | done
  const [waUrl, setWaUrl] = useState('')
  const started = useRef(0)
  const doneRef = useRef(null)

  useEffect(() => {
    started.current = Date.now()
  }, [])

  // Preselección desde la sección de servicios
  useEffect(() => {
    if (service) {
      setV((p) => ({ ...p, service }))
      setErrors((p) => ({ ...p, service: undefined }))
    }
  }, [service])

  useEffect(() => {
    if (status === 'done') doneRef.current?.focus()
  }, [status])

  const set = (k) => (e) => {
    const value = e.target.value
    setV((p) => ({ ...p, [k]: value }))
    if (k === 'service') onServiceChange?.(value)
    if (touched[k]) setErrors(validateQuote({ ...v, [k]: value }))
  }
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validateQuote(v))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const errs = validateQuote(v)
    setErrors(errs)
    setTouched({ name: true, company: true, whatsapp: true, email: true, service: true, description: true })
    const keys = Object.keys(errs)
    if (keys.length) {
      requestAnimationFrame(() => document.getElementById(`f-${keys[0]}`)?.focus())
      return
    }
    // Anti-spam: campo trampa + tiempo mínimo humano. Se simula éxito sin enviar nada.
    if (v.website || Date.now() - started.current < 2500) {
      setStatus('done')
      return
    }
    const url = buildWhatsAppUrl(buildQuoteMessage(v))
    setWaUrl(url)
    setStatus('sending')
    // window.open debe ejecutarse sincrónicamente dentro del evento para no ser bloqueado.
    window.open(url, '_blank', 'noopener,noreferrer')
    sendQuoteToApi({ ...v, website: undefined, createdAt: new Date().toISOString() }) // integración futura (opcional)
    setTimeout(() => setStatus('done'), 450)
  }

  const reset = () => {
    setV(EMPTY)
    setErrors({})
    setTouched({})
    setStatus('idle')
    onServiceChange?.('')
    started.current = Date.now()
  }

  if (status === 'done') {
    return (
      <div className="qf__done" role="status" tabIndex={-1} ref={doneRef}>
        <span className="qf__check"><Icon name="arrow" size={22} /></span>
        <h3>Tu solicitud está lista.</h3>
        <p>
          Abrimos WhatsApp con tu mensaje ya redactado. Solo falta que presiones “Enviar” para que lo recibamos.
          Si no se abrió, usa el botón de abajo.
        </p>
        <div className="qf__done-actions">
          {waUrl && (
            <a className="btn btn--dark" href={waUrl} target="_blank" rel="noopener noreferrer">
              <span>Abrir WhatsApp de nuevo</span><Icon name="arrow" size={18} className="btn__arrow" />
            </a>
          )}
          <button type="button" className="link link--btn" onClick={reset}>Enviar otra solicitud</button>
        </div>
      </div>
    )
  }

  const field = (k) => ({
    id: `f-${k}`,
    name: k,
    value: v[k],
    onChange: set(k),
    onBlur: blur(k),
    'aria-invalid': errors[k] ? 'true' : undefined,
    'aria-describedby': errors[k] ? `e-${k}` : undefined,
  })
  const err = (k) => errors[k] && <p className="qf__err" id={`e-${k}`}>{errors[k]}</p>
  const errCount = Object.values(errors).filter(Boolean).length

  return (
    <form className="qf" onSubmit={onSubmit} noValidate aria-label="Solicitud de cotización">
      {errCount > 0 && Object.keys(touched).length > 0 && (
        <p className="qf__summary" role="alert">
          Revisa {errCount === 1 ? 'el campo marcado' : `los ${errCount} campos marcados`} para continuar.
        </p>
      )}

      <div className="qf__row">
        <div className="qf__f">
          <label htmlFor="f-name">Nombre completo <abbr title="obligatorio">*</abbr></label>
          <input type="text" autoComplete="name" required maxLength={80} {...field('name')} />
          {err('name')}
        </div>
        <div className="qf__f">
          <label htmlFor="f-company">Empresa <span className="qf__opt">(opcional)</span></label>
          <input type="text" autoComplete="organization" maxLength={80} {...field('company')} />
          {err('company')}
        </div>
      </div>

      <div className="qf__row">
        <div className="qf__f">
          <label htmlFor="f-whatsapp">Número de WhatsApp <abbr title="obligatorio">*</abbr></label>
          <input type="tel" inputMode="tel" autoComplete="tel" placeholder="+51 999 999 999" required maxLength={25} {...field('whatsapp')} />
          {err('whatsapp')}
        </div>
        <div className="qf__f">
          <label htmlFor="f-email">Correo electrónico <abbr title="obligatorio">*</abbr></label>
          <input type="email" inputMode="email" autoComplete="email" required maxLength={120} {...field('email')} />
          {err('email')}
        </div>
      </div>

      <div className="qf__f">
        <label htmlFor="f-service">Servicio solicitado <abbr title="obligatorio">*</abbr></label>
        <select required {...field('service')}>
          <option value="">Selecciona una opción</option>
          {services.map((s) => (
            <option key={s.id} value={s.name}>{s.name}</option>
          ))}
          <option value={OTHER}>{OTHER}</option>
        </select>
        {err('service')}
      </div>

      <div className="qf__f">
        <label htmlFor="f-description">Descripción del proyecto <abbr title="obligatorio">*</abbr></label>
        <textarea rows={5} maxLength={1000} placeholder="Qué necesitas imprimir, medidas aproximadas, cantidad y fecha en que lo requieres." required {...field('description')} />
        <div className="qf__meta">
          <span>{err('description')}</span>
          <span className="qf__count" aria-hidden="true">{v.description.length}/1000</span>
        </div>
      </div>

      {/* Campo trampa anti-spam: invisible para personas */}
      <div className="qf__hp" aria-hidden="true">
        <label htmlFor="f-website">No completar este campo</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={v.website} onChange={set('website')} />
      </div>

      <button type="submit" className="btn btn--dark qf__submit" disabled={status === 'sending'}>
        <span>{status === 'sending' ? 'Preparando tu solicitud…' : 'Enviar solicitud de cotización'}</span>
        <Icon name="arrow" size={18} className="btn__arrow" />
      </button>
      <p className="qf__legal">Al enviar, se abrirá WhatsApp con tu mensaje. Usaremos tus datos solo para responder tu solicitud.</p>
    </form>
  )
}
