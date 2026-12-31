import { useEffect, useRef } from 'react'
import { store, finePointer, reducedMotion } from '../lib/store'
import './Cursor.css'

// A trailing ring and a precise dot. The ring grows over anything clickable.
export default function Cursor() {
  const ring = useRef()
  const dot = useRef()

  useEffect(() => {
    if (!finePointer || reducedMotion) return
    let x = -100, y = -100, id
    const show = (v) => {
      ring.current.style.opacity = v
      dot.current.style.opacity = v
    }
    const over = (e) => ring.current.classList.toggle('big', !!e.target.closest('a, button, .cs'))
    const enter = () => show(1)
    const leave = () => show(0)
    window.addEventListener('pointermove', enter, { passive: true })
    document.addEventListener('pointerover', over)
    document.documentElement.addEventListener('pointerleave', leave)
    const tick = () => {
      x += (store.mouseX - x) * 0.18
      y += (store.mouseY - y) * 0.18
      ring.current.style.transform = `translate(${x}px, ${y}px)`
      dot.current.style.transform = `translate(${store.mouseX}px, ${store.mouseY}px)`
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('pointermove', enter)
      document.removeEventListener('pointerover', over)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cur" aria-hidden="true" />
      <div ref={dot} className="cur-dot" aria-hidden="true" />
    </>
  )
}
