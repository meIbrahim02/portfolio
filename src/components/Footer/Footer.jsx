// src/components/Footer/Footer.jsx
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Footer.css'

gsap.registerPlugin(ScrollTrigger)

const LINKS = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'inst@whitegrinsmile', href: '#' },
  { label: 'tg.me/@yuriyryabov', href: '#' },
]

export default function Footer() {
  const footerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.footer__brand',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, footerRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer className="footer" ref={footerRef}>
      <div className="footer__brand">
        <span>WHITEGRINSMILE</span>
        <span className="footer__copy">©</span>
      </div>

      <div className="footer__links">
        <span>© 2024 Yuriy Ryabov. All rights reserved</span>
        {LINKS.map(({ label, href }) => (
          <a key={label} href={href} className="footer__link">{label}</a>
        ))}
      </div>
    </footer>
  )
}
