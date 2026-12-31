import { useEffect, useRef } from 'react'
import { cases } from '../data/content'
import { store, clamp01 } from '../lib/store'
import './Work.css'

// Vertical scroll drives a horizontal gallery on wide screens. Phones get a simple stack.
export default function Work() {
  const pinWrap = useRef()
  const track = useRef()
  const bar = useRef()

  useEffect(() => {
    const wide = () => window.innerWidth > 900
    const size = () => {
      pinWrap.current.style.height = wide()
        ? `${track.current.scrollWidth - window.innerWidth + window.innerHeight}px`
        : 'auto'
    }
    size()
    window.addEventListener('resize', size)
    let id
    const tick = () => {
      if (wide()) {
        const top = pinWrap.current.getBoundingClientRect().top + store.scrollY
        const len = pinWrap.current.offsetHeight - window.innerHeight
        const p = clamp01((store.scrollY - top) / Math.max(1, len))
        track.current.style.transform = `translate3d(${-p * (track.current.scrollWidth - window.innerWidth)}px,0,0)`
        bar.current.style.transform = `scaleX(${p})`
      } else {
        track.current.style.transform = ''
      }
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('resize', size)
    }
  }, [])

  return (
    <section id="work" className="work">
      <div className="intro">
        <h2 className="h2"><em>Selected</em> projects</h2>
        <p>
          Customer platforms, AI infrastructure and factory software. Different industries, same job: a clear plan,
          honest status and launches that stick.
        </p>
      </div>
      <div ref={pinWrap} className="hs">
        <div className="pin">
          <div ref={track} className="track">
            {cases.map((c, i) => (
              <article key={c.title} className="cs">
                <div className="vis" style={{ '--g1': c.glow[0], '--g2': c.glow[1] }}>
                  <div className="top"><span>{c.org}</span><span>{c.year}</span></div>
                  <div>
                    <div className="num">{c.num}<em>{c.unit}</em></div>
                    <div className="cap">{c.caption}</div>
                  </div>
                </div>
                <div className="txt">
                  <div>
                    <h3>{c.title}</h3>
                    <div className="role">{c.role}</div>
                  </div>
                  <div>
                    {c.body.map((p) => <p key={p}>{p}</p>)}
                    <div className="tags">{c.tags.map((t) => <span key={t}>{t}</span>)}</div>
                  </div>
                </div>
                <span className="ix">{i + 1} of {cases.length}</span>
              </article>
            ))}
          </div>
          <div className="bar"><i ref={bar} /></div>
        </div>
      </div>
    </section>
  )
}
