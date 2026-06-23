// src/components/Marquee/Marquee.jsx
import './Marquee.css'

const WORDS = [
  'AI ART', 'PORTRAITS', 'NEURAL NETWORKS', 'STABLE DIFFUSION',
  'CREATIVE AI', 'DIGITAL ART', 'PROMO VIDEO', 'WHITEGRINSMILE',
]

// Duplicate words so the loop is seamless
const TRACK = [...WORDS, ...WORDS]

export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee__track" aria-hidden="true">
        {TRACK.map((w, i) => (
          <span key={i} className="marquee__word">{w}</span>
        ))}
      </div>
    </div>
  )
}
