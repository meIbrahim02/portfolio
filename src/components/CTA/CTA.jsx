// src/components/CTA/CTA.jsx
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './CTA.css'

gsap.registerPlugin(ScrollTrigger)

const EMBED_IMG =
  'https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=300&q=80&fit=crop'

export default function CTA() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Title splits and slides up ────────────────────────────────
      gsap.fromTo(
        '.cta__word',
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )

      // ── Embedded image pops in ────────────────────────────────────
      gsap.fromTo(
        '.cta__embed',
        { opacity: 0, scale: 0.8, rotate: -5 },
        {
          opacity: 1,
          scale: 1,
          rotate: 0,
          duration: 0.9,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="cta" ref={sectionRef} id="cta">
      <div className="cta__title">
        <span className="cta__word">LET'S</span>{' '}
        <span className="cta__word">WORK</span>{' '}
        <img className="cta__embed" src={EMBED_IMG} alt="" aria-hidden="true" />{' '}
        <span className="cta__word">TOGETHER</span>
      </div>
    </section>
  )
}
