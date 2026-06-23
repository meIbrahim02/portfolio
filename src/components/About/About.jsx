// src/components/About/About.jsx
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './About.css'
import photo01 from '../../assets/Portfolio/01.jpg'

gsap.registerPlugin(ScrollTrigger)

const PHOTO = photo01

const NAV_LEFT = ['services', 'portfolio']
const NAV_RIGHT = ['about', 'contacts']

const CONTACTS = [
  { label: 'rybyur19@gmail.com', href: 'mailto:rybyur19@gmail.com' },
  { label: 'inst@whitegrinsmile', href: '#' },
  { label: 'tg.me/@yuriyryabov', href: '#' },
  { label: 'tg.chanel@whitegrinsmile', href: '#' },
]

export default function About() {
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

      // ── Left nav col slides in ────────────────────────────────────
      gsap.fromTo(
        '.about__nav-col',
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about__grid',
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )

      // ── Right col fades up ────────────────────────────────────────
      gsap.fromTo(
        '.about__right-col',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about__grid',
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )

      // ── Contact links stagger ─────────────────────────────────────
      gsap.fromTo(
        '.about__contact-link',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.about__contacts',
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="about">
      {/* ── Heading ── */}
      <div className="section-heading-wrap">
        <h2 className="section-heading" ref={headingRef}>
          <span>(ABOUT)</span>
        </h2>
      </div>

      {/* ── Two-column layout ── */}
      <div className="about__grid">
        {/* Left: index nav */}
        <div className="about__nav-col">
          <div className="about__nav-group">
            <p className="about__nav-label">index</p>
            {NAV_LEFT.map((l) => (
              <a key={l} href={`#${l}`} className="about__nav-link">{l}</a>
            ))}
          </div>
          <div className="about__nav-group about__nav-group--spaced">
            <p className="about__nav-label">index</p>
            {NAV_RIGHT.map((l) => (
              <a key={l} href={`#${l}`} className="about__nav-link">{l}</a>
            ))}
          </div>
        </div>

        {/* Right: photo + bio */}
        <div className="about__right-col">
          <img className="about__photo" src={PHOTO} alt="Yuriy Ryabov" />
          <p className="about__bio">
            Why is Yuriy Ryabov considered a pioneer in<br />
            AI-generated art? Because he combines cutting-edge<br />
            machine learning models with artistic intuition to<br />
            produce imagery that challenges the boundary between<br />
            human and artificial creativity. Each piece tells a story.
          </p>
        </div>
      </div>

      {/* ── Contact row ── */}
      <div className="about__contacts" id="contacts">
        {CONTACTS.map(({ label, href }) => (
          <a key={label} href={href} className="about__contact-link">
            {label}
          </a>
        ))}
      </div>
    </section>
  )
}
