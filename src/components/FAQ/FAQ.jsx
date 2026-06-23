// src/components/FAQ/FAQ.jsx
import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './FAQ.css'

gsap.registerPlugin(ScrollTrigger)

const QUESTIONS = [
  {
    num: '01',
    q: 'What is AI art and how is it created?',
    a: 'AI art is created using machine learning models like Stable Diffusion, Midjourney, and Flux. These models are trained on vast datasets and can generate imagery from text prompts, reference images, or custom LoRA training.',
  },
  {
    num: '02',
    q: 'Can I order a custom artwork?',
    a: 'Absolutely. Custom commissions are available for portraits, book covers, brand visuals, NFTs, and more. Reach out via email or Telegram to discuss your project.',
  },
  {
    num: '03',
    q: 'How long does it take to create a piece?',
    a: 'Delivery time ranges from 24 hours for simple pieces to 1–2 weeks for complex multi-scene projects. Rush orders are available upon request.',
  },
  {
    num: '04',
    q: 'In what format will I receive the final artwork?',
    a: 'Files are delivered in high-resolution PNG or TIFF (up to 8K), print-ready PDFs, or video formats (MP4/MOV) for promo content.',
  },
  {
    num: '05',
    q: 'Can AI art be used for commercial projects?',
    a: 'Yes. Commercial licenses are provided with each order. Full rights transfer is available for an additional fee. Details discussed during the commission process.',
  },
]

function FAQItem({ num, q, a, isOpen, onToggle }) {
  const answerRef = useRef(null)

  // Animate answer height smoothly
  useEffect(() => {
    const el = answerRef.current
    if (!el) return
    if (isOpen) {
      gsap.to(el, { maxHeight: 200, opacity: 1, duration: 0.38, ease: 'power2.out' })
    } else {
      gsap.to(el, { maxHeight: 0, opacity: 0, duration: 0.3, ease: 'power2.in' })
    }
  }, [isOpen])

  return (
    <div
      className={`faq__item${isOpen ? ' faq__item--open' : ''}`}
      onClick={onToggle}
      data-cursor-scale
    >
      <span className="faq__num">{num}</span>
      <span className="faq__question">{q}</span>
      <span className="faq__toggle">{isOpen ? '↑' : '↓'}</span>
      <div className="faq__answer" ref={answerRef}>{a}</div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const sectionRef = useRef(null)
  const headingRef = useRef(null)

  const toggle = (i) => setOpenIndex(prev => prev === i ? null : i)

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

      // ── Each row slides in ────────────────────────────────────────
      gsap.fromTo(
        '.faq__item',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.faq__list',
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="faq">
      {/* ── Heading ── */}
      <div className="section-heading-wrap">
        <h2 className="section-heading" ref={headingRef}>
          <span>(FAQ)</span>
        </h2>
      </div>

      {/* ── Questions list ── */}
      <div className="faq__list">
        {QUESTIONS.map(({ num, q, a }, i) => (
          <FAQItem
            key={num}
            num={num}
            q={q}
            a={a}
            isOpen={openIndex === i}
            onToggle={() => toggle(i)}
          />
        ))}
      </div>
    </section>
  )
}
