// src/hooks/useScrollReveal.js
import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Registers a GSAP ScrollTrigger reveal for elements matching `selector`
 * inside the given `containerRef`.
 *
 * @param {React.RefObject} containerRef  - ref wrapping the section
 * @param {string}          selector      - CSS selector for target elements
 * @param {object}          fromVars      - gsap fromTo "from" state
 * @param {object}          toVars        - gsap fromTo "to" state + scrollTrigger config
 */
export function useScrollReveal(containerRef, selector, fromVars, toVars) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(selector).forEach((el, i) => {
        gsap.fromTo(
          el,
          { ...fromVars },
          {
            ...toVars,
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
              ...(toVars.scrollTrigger || {}),
            },
          }
        )
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])
}
