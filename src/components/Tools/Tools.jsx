// src/components/Tools/Tools.jsx
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Tools.css'
import g01 from '../../assets/Gallery/01.jpg'
import g02 from '../../assets/Gallery/02.jpg'
import g03 from '../../assets/Gallery/03.jpg'
import g04 from '../../assets/Gallery/04.webp'
import g05 from '../../assets/Gallery/05.jpg'

gsap.registerPlugin(ScrollTrigger)

const TOOLS = [
  {
    id: '001',
    name: 'Humayun Tomb',
    img: g01,
    desc: 'named after humayun, its the iconic tourist spot',
  },
  {
    id: '003',
    name: 'Lora Training (an flux)',
    img: g02,
    desc: 'Custom LoRA training allows hyper-personalized outputs tuned to unique aesthetic styles and subject identities.',
  },
  {
    id: '004',
    name: 'Flux',
    img: g03,
    desc: 'Flux accelerates the rendering pipeline, delivering stunning high-fidelity portraits in record time.',
  },
  {
    id: '002',
    name: 'Photoshop',
    img: g04,
    desc: 'Post-processing and compositing elevate AI outputs to publication-ready masterpieces.',
  },
  {
    id: '005',
    name: 'ControlNet',
    img: g05,
    desc: 'Precise structural control over AI generation for consistent, intentional composition.',
  },
]

export default function Tools() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Heading clip reveal ───────────────────────────────────────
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

      // ── Cards cascade in ──────────────────────────────────────────
      gsap.fromTo(
        '.tools__card',
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.75,
          stagger: { each: 0.1, from: 'start' },
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.tools__grid',
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="tools">
      {/* ── Heading ── */}
      <div className="section-heading-wrap">
        <h2 className="section-heading" ref={headingRef}>
          <span>(CLICKS)</span>
        </h2>
      </div>

      {/* ── Grid ── */}
      <div className="tools__grid">
        {TOOLS.map(({ id, name, img, desc }) => (
          <div className="tools__card" key={id} data-cursor-scale>
            <div className="tools__card-header">
              <span className="tools__card-name">{name}</span>
              <span className="tools__card-num">{id}</span>
            </div>
            <img className="tools__card-img" src={img} alt={name} />
            <p className="tools__card-desc">{desc}</p>
          </div>
        ))}

        {/* ── "More tools" placeholder ── */}
        <div className="tools__card tools__card--more">
          <p>+ MORE<br />TOOLS</p>
        </div>
      </div>
    </section>
  )
}
