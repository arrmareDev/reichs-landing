import { useCallback, useState } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import WhatsAppFloat from './components/layout/WhatsAppFloat'
import Hero from './components/sections/Hero'
import Services from './components/sections/Services'
import Portfolio from './components/sections/Portfolio'
import Pillars from './components/sections/Pillars'
import Process from './components/sections/Process'
import CtaBand from './components/sections/CtaBand'
import Contact from './components/sections/Contact'
import { useReveal } from './hooks/useReveal'

export default function App() {
  const [service, setService] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const onMenu = useCallback((o) => setMenuOpen(o), [])
  useReveal()

  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <Header onMenuChange={onMenu} />
      <main id="contenido">
        <Hero />
        <Services onSelectService={setService} />
        <Portfolio />
        <Pillars />
        <Process />
        <CtaBand />
        <Contact service={service} onServiceChange={setService} />
      </main>
      <Footer />
      <WhatsAppFloat hidden={menuOpen} />
    </>
  )
}
