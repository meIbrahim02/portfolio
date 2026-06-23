// src/components/Hero/Hero.jsx
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import heroBg from '../../assets/hero_bg.jpg'
import './Hero.css'

gsap.registerPlugin(ScrollTrigger)

const HERO_IMG = heroBg

export default function Hero() {
  const sectionRef = useRef(null)
  const bgImgRef = useRef(null)
  const metaRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Title lines slide up on load ──────────────────────────────
      gsap.to('.hero__title .line__inner', {
        y: '0%',
        duration: 1.2,
        stagger: 0.12,
        ease: 'expo.out',
        delay: 0.3,

      })

      // ── Meta text fade in ─────────────────────────────────────────
      gsap.to(metaRef.current, {
        opacity: 1,
        duration: 1.4,
        delay: 1.0,
        ease: 'power2.out',
      })

      // ── Parallax background on scroll ─────────────────────────────
      gsap.to(bgImgRef.current, {
        yPercent: 22,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="hero" ref={sectionRef} id="hero">
      {/* Background image */}
      <div className="hero__bg">
        <img ref={bgImgRef} src={HERO_IMG} alt="AI Art Background" />
      </div>

      {/* Gradient overlay */}
      <div className="hero__overlay" />

      {/* Right-side meta text */}
      <div className="hero__meta" ref={metaRef}>
        <p>
          Award-winning AI artist specializing<br />
          in hyper-realistic portraits and<br />
          conceptual digital art
        </p>
        <br />
        <p>
          Based in DELHI, INDIA<br />
          Available worldwide
        </p>
      </div>

      {/* Main title */}
      <div className="hero__content">
        <h1 className="hero__title">
          {['IBRAHIM', 'SIDDIQUE'].map((word) => (
            <span key={word} className="line">
              <span className="line__inner">{word}</span>
            </span>
          ))}
        </h1>
      </div>
    </section>
  )
}
