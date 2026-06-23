// src/components/Services/Services.jsx
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Services.css'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  { label: 'AI PORTRAITS', highlight: false },
  { label: 'COVERS', highlight: false },
  { label: 'FOR BOOKS', highlight: false },
  { label: 'AI PROMO VIDEO ™', highlight: true },
  { label: 'GAMES AND MOVIES', highlight: false },
  { label: 'AI ART PRINTS', highlight: false },
  { label: 'GRAPHICS FOR DIGITAL', highlight: false },
  { label: 'FLYER DESIGN', highlight: false },
  { label: 'CUSTOM NFT', highlight: false },
  { label: 'VISUAL FOR BRANDS', highlight: false },
]

const ASIDE_IMG =
  'https://images.unsplash.com/photo-1620886621755-a8d15d9e9ac5?w=400&q=80&fit=crop'

export default function Services() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Stagger each list item up on scroll ───────────────────────
      gsap.fromTo(
        '.services__item',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services__list',
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )

      // ── Aside image slides in from right ──────────────────────────
      gsap.fromTo(
        '.services__aside',
        { opacity: 0, x: 60 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services__aside',
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="services" ref={sectionRef} id="services">
      <span className="services__label">(SERVICES)</span>

      <div className="services__inner">
        <ul className="services__list">
          {SERVICES.map(({ label, highlight }) => (
            <li
              key={label}
              className={`services__item${highlight ? ' services__item--highlight' : ''}`}
            >
              {label}
            </li>
          ))}
        </ul>

        <div className="services__aside">
          <img src={ASIDE_IMG} alt="AI Robot Portrait" />
        </div>
      </div>
    </section>
  )
}
