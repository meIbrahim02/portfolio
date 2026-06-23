// src/components/Quote/Quote.jsx
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Quote.css'

gsap.registerPlugin(ScrollTrigger)

const TEXT = 'ONE MORNING YOU WAKE UP, LOOK OUT THE WINDOW — AND EVERYTHING IS THE OTHER WAY AROUND.'

export default function Quote() {
  const sectionRef = useRef(null)
  const quoteRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const el = quoteRef.current
      if (!el) return

      // Split text into individual word <span>s
      const words = TEXT.split(' ')
      el.innerHTML = words
        .map(w => `<span class="quote__word">${w}</span>`)
        .join(' ')

      // ── Animate each word on scroll ───────────────────────────────
      gsap.fromTo(
        '.quote__word',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.04,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="quote" ref={sectionRef}>
      <p className="quote__text" ref={quoteRef} />
    </section>
  )
}
