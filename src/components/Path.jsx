import { useEffect, useRef, useState } from 'react'
import { timeline, education } from '../data/content'
import './Path.css'

export default function Path() {
  const ref = useRef()
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setShown(true)
        io.disconnect()
      }
    }, { threshold: 0.25 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  const pct = (n) => `${(n / timeline.span) * 100}%`

  return (
    <section id="path" ref={ref} className={`band solid path${shown ? ' in' : ''}`}>
      <div className="wrap">
        <div className="hd">
          <h2 className="h2">Engineer to <em>project lead</em></h2>
          <p>I started by writing the code. Six months into Cowlar I was promoted to run the projects that code shipped in.</p>
        </div>
        {timeline.roles.map((r) => (
          <div key={r.role} className="row">
            <div><b>{r.org}</b><span>{r.role}</span></div>
            <div className="trk">
              <div className={`br${r.now ? ' now' : ''}`} style={{ left: pct(r.start), width: pct(r.end - r.start) }}>
                {r.label}
              </div>
            </div>
          </div>
        ))}
        <div className="ax">
          <div />
          <div>{timeline.axis.map((a) => <span key={a}>{a}</span>)}</div>
        </div>
        <div className="edu">
          {education.map((e) => (
            <div key={e.title}><b>{e.title}</b><span>{e.text}</span></div>
          ))}
        </div>
      </div>
    </section>
  )
}
