// src/components/Navbar/Navbar.jsx
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './Navbar.css'

const NAV_LINKS_LEFT = ['Services', 'Portfolio']
const NAV_LINKS_RIGHT = ['About', 'Contacts']

export default function Navbar({ lenisRef }) {
  const navRef = useRef(null)
  const lastScroll = useRef(0)

  useEffect(() => {
    const lenis = lenisRef?.current
    if (!lenis) return

    // ── Hide / show navbar on scroll direction ─────────────────────
    const handleScroll = ({ scroll }) => {
      const nav = navRef.current
      if (!nav) return

      if (scroll > lastScroll.current && scroll > 80) {
        gsap.to(nav, { y: -80, duration: 0.4, ease: 'power2.inOut' })
      } else {
        gsap.to(nav, { y: 0, duration: 0.4, ease: 'power2.out' })
      }
      lastScroll.current = scroll
    }

    lenis.on('scroll', handleScroll)
    return () => lenis.off('scroll', handleScroll)
  }, [lenisRef])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) lenisRef?.current?.scrollTo(el, { offset: -60 })
  }

  return (
    <nav ref={navRef} className="navbar">
      <div className="navbar__left">
        {NAV_LINKS_LEFT.map((label) => (
          <button
            key={label}
            className="navbar__link"
            onClick={() => scrollTo(label.toLowerCase())}
          >
            {label}
          </button>
        ))}
      </div>

      <span className="navbar__logo">Ibrahim Siddique</span>

      <div className="navbar__right">
        {NAV_LINKS_RIGHT.map((label) => (
          <button
            key={label}
            className="navbar__link"
            onClick={() => scrollTo(label.toLowerCase())}
          >
            {label}
          </button>
        ))}
      </div>
    </nav>
  )
}
