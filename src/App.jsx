// src/App.jsx
import { useLenis }   from './hooks/useLenis'

import Cursor    from './components/Cursor/Cursor'
import Navbar    from './components/Navbar/Navbar'
import Hero      from './components/Hero/Hero'
import Services  from './components/Services/Services'
import Portfolio from './components/Portfolio/Portfolio'
import About     from './components/About/About'
import Tools     from './components/Tools/Tools'
import Marquee   from './components/Marquee/Marquee'
import Quote     from './components/Quote/Quote'
import Gallery   from './components/Gallery/Gallery'
import FAQ       from './components/FAQ/FAQ'
import CTA       from './components/CTA/CTA'
import Footer    from './components/Footer/Footer'

export default function App() {
  // Initialise Lenis smooth scroll + GSAP ticker sync.
  // lenisRef is forwarded to Navbar so it can attach scroll listeners.
  const lenisRef = useLenis()

  return (
    <>
      {/* ── Global overlays ── */}
      <Cursor />
      <Navbar lenisRef={lenisRef} />

      {/* ── Page sections ── */}
      <main>
        <Hero />
        <Services />
        <Portfolio />
        <About />
        <Tools />
        <Marquee />
        <Quote />
        <Gallery />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </>
  )
}
