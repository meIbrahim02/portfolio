// src/components/Cursor/Cursor.jsx
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './Cursor.css'

export default function Cursor() {
  const cursorRef   = useRef(null)
  const followerRef = useRef(null)

  useEffect(() => {
    const cursor   = cursorRef.current
    const follower = followerRef.current

    let mouseX = 0, mouseY = 0
    let followerX = 0, followerY = 0
    let rafId

    // ── Move cursor dot instantly ──────────────────────────────────
    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      gsap.set(cursor, { x: mouseX - 6, y: mouseY - 6 })
    }

    // ── Animate follower ring with lag ─────────────────────────────
    const animFollower = () => {
      followerX += (mouseX - followerX - 20) * 0.12
      followerY += (mouseY - followerY - 20) * 0.12
      gsap.set(follower, { x: followerX, y: followerY })
      rafId = requestAnimationFrame(animFollower)
    }

    // ── Scale cursor on interactive elements ───────────────────────
    const onEnter = () => gsap.to(cursor, { scale: 2.5, duration: 0.2 })
    const onLeave = () => gsap.to(cursor, { scale: 1,   duration: 0.2 })

    const bindHoverTargets = () => {
      document
        .querySelectorAll('a, button, [data-cursor-scale]')
        .forEach((el) => {
          el.addEventListener('mouseenter', onEnter)
          el.addEventListener('mouseleave', onLeave)
        })
    }

    document.addEventListener('mousemove', onMouseMove)
    rafId = requestAnimationFrame(animFollower)

    // Give DOM time to paint before binding hover targets
    const timer = setTimeout(bindHoverTargets, 300)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(rafId)
      clearTimeout(timer)
    }
  }, [])

  return (
    <>
      <div className="cursor"          ref={cursorRef}   />
      <div className="cursor-follower" ref={followerRef} />
    </>
  )
}
