// src/components/Portfolio/Portfolio.jsx
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Portfolio.css'

import img1 from '../../assets/Portfolio/01.jpg'
import img2 from '../../assets/Portfolio/02.jpg'
import img3 from '../../assets/Portfolio/03.jpg'
import img4 from '../../assets/Portfolio/04.jpg'

gsap.registerPlugin(ScrollTrigger)

const ITEMS = [
  {
    id: '001',
    label: 'The Essence of Purity',
    img: img1,
  },
  {
    id: '002',
    label: 'Synthesis of Aesthetics',
    img: img2,
  },
  {
    id: '003',
    label: 'Digital Reverie',
    img: img3,
  },
  {
    id: '004',
    label: 'Neural Bloom',
    img: img4,
  },
]

export default function Portfolio() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Section heading clip-path reveal ─────────────────────────
      gsap.fromTo(
        headingRef.current,
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 1.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )

      // ── Cards scale + fade in ─────────────────────────────────────
      gsap.fromTo(
        '.portfolio__item',
        { opacity: 0, scale: 0.93 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: { each: 0.1, from: 'start' },
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.portfolio__grid',
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="portfolio">
      {/* Heading */}
      <div className="section-heading-wrap">
        <h2 className="section-heading" ref={headingRef}>
          <span>(MY PORTFOLIO)</span>
        </h2>
      </div>

      {/* Grid */}
      <div className="portfolio__grid">
        {ITEMS.map(({ id, label, img }) => (
          <div className="portfolio__item" key={id} data-cursor-scale>
            <img src={img} alt={label} />
            <span className="portfolio__item-label">{label}</span>
            <span className="portfolio__item-num">{id}</span>
          </div>
        ))}
      </div>

      {/* Navigation arrows */}
      <div className="portfolio__nav">
        <button className="portfolio__nav-btn" aria-label="Previous">&#8249;</button>
        <button className="portfolio__nav-btn" aria-label="Next">&#8250;</button>
      </div>
    </section>
  )
}
