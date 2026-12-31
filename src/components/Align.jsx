import { useEffect, useRef, useState } from 'react'
import { store, alignProgress } from '../lib/store'
import './Align.css'

// A tall, transparent section. While it scrolls past, the 3D orbits settle into one plane.
export default function Align() {
  const ref = useRef()
  const [inView, setInView] = useState(false)

  useEffect(() => {
    store.alignEl = ref.current
    let id
    const tick = () => {
      const v = alignProgress() > 0.5
      setInView((prev) => (prev === v ? prev : v))
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(id)
      store.alignEl = null
    }
  }, [])

  return (
    <section ref={ref} className={`align${inView ? ' in' : ''}`} aria-label="Alignment">
      <div className="stick wrap">
        <h2>
          <span className="ln"><span>Many orbits.</span></span>
          <span className="ln"><span><em>One plan.</em></span></span>
        </h2>
        <p>
          Engineering, customers, delivery partners, leadership and QA all start on their own paths. My job is
          putting them on one plane, sequenced and visible, without slowing anyone down.
        </p>
      </div>
    </section>
  )
}
