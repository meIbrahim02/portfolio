// src/components/Gallery/Gallery.jsx
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Gallery.css'

gsap.registerPlugin(ScrollTrigger)

const ITEMS = [
  {
    num: '01',
    title: 'Fractured Vision',
    img: 'https://images.unsplash.com/photo-1542596594-649edbc13630?w=800&q=80&fit=crop',
  },
  {
    num: '02',
    title: 'The Divine Consequence',
    img: 'https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=800&q=80&fit=crop',
  },
]

export default function Gallery() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Parallax scrub on each image ──────────────────────────────
      sectionRef.current.querySelectorAll('.gallery__img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.gallery__item'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <div className="gallery" ref={sectionRef}>
      {ITEMS.map(({ num, title, img }) => (
        <div className="gallery__item" key={num} data-cursor-scale>
          <img className="gallery__img" src={img} alt={title} />
          <span className="gallery__num">{num}</span>
          <span className="gallery__title">{title}</span>
        </div>
      ))}
    </div>
  )
}
