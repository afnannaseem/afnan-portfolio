import { useEffect, useRef } from 'react'
import { habits } from '../data/content'
import { reducedMotion } from '../lib/store'
import './Approach.css'

const INK = '#efebe4'
const ACC = '#ff5b3a'

// Small animated line drawings, one per habit.
const draw = [
  (g, t) => {
    for (let i = 0; i < 3; i++) {
      const y = 30 - i * 26 + Math.sin(t * 1.4 + i) * 3
      g.strokeStyle = i === 2 ? ACC : INK
      g.fillStyle = i === 2 ? 'rgba(255,91,58,.25)' : 'rgba(239,235,228,.06)'
      g.beginPath(); g.moveTo(-50, y); g.lineTo(0, y - 20); g.lineTo(50, y); g.lineTo(0, y + 20); g.closePath()
      g.fill(); g.stroke()
    }
  },
  (g, t) => {
    g.strokeStyle = INK
    g.beginPath(); g.ellipse(0, 0, 56, 24, 0, 0, Math.PI * 2); g.stroke()
    g.beginPath(); g.arc(0, 0, 16, 0, Math.PI * 2); g.stroke()
    g.fillStyle = ACC
    g.beginPath(); g.arc(Math.cos(t * 1.2) * 8, Math.sin(t * 1.2) * 5, 7, 0, Math.PI * 2); g.fill()
  },
  (g, t) => {
    for (let i = 0; i < 5; i++) {
      const h = 18 + i * 12 + Math.sin(t * 2 + i) * 5
      g.strokeStyle = i === 4 ? ACC : INK
      g.strokeRect(-55 + i * 23, 40 - h, 14, h)
    }
    g.strokeStyle = ACC; g.setLineDash([3, 5])
    g.beginPath(); g.moveTo(-60, -48); g.lineTo(60, -48); g.stroke(); g.setLineDash([])
  },
  (g, t) => {
    g.strokeStyle = INK
    for (let i = 0; i < 3; i++) {
      const s = t * (i % 2 ? -0.8 : 0.8) + i
      g.beginPath(); g.arc(0, 0, 22 + i * 16, s, s + Math.PI * 1.3); g.stroke()
    }
    g.fillStyle = ACC
    g.beginPath(); g.arc(0, 0, 7, 0, Math.PI * 2); g.fill()
  },
]

function Glyph({ index }) {
  const ref = useRef()
  useEffect(() => {
    const cv = ref.current
    const g = cv.getContext('2d')
    let id, visible = false
    const render = (now) => {
      g.clearRect(0, 0, 168, 168)
      g.save(); g.translate(84, 84); g.lineWidth = 2
      draw[index](g, reducedMotion ? 0 : now / 1000)
      g.restore()
    }
    const loop = (now) => {
      render(now)
      if (visible && !reducedMotion) id = requestAnimationFrame(loop)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(id)
      if (visible) id = requestAnimationFrame(loop)
    })
    io.observe(cv)
    render(0)
    return () => {
      io.disconnect()
      cancelAnimationFrame(id)
    }
  }, [index])
  return <canvas ref={ref} width="168" height="168" aria-hidden="true" />
}

export default function Approach() {
  return (
    <section id="approach" className="band solid approach">
      <div className="wrap grid">
        <div className="side">
          <h2 className="h2">How I run <em>a program</em></h2>
          <p>Four habits that came out of real deadlines, real customers and a few hard lessons.</p>
        </div>
        <div>
          {habits.map((h, i) => (
            <div key={h.title} className="hab">
              <Glyph index={i} />
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
