import { useEffect } from 'react'
import Lenis from 'lenis'
import { store, reducedMotion } from './store'

// Inertial scrolling with Lenis, falling back to native scroll for reduced motion.
export function useSmoothScroll() {
  useEffect(() => {
    const onMove = (e) => {
      store.mouseX = e.clientX
      store.mouseY = e.clientY
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    if (reducedMotion) {
      const onScroll = () => (store.scrollY = window.scrollY)
      onScroll()
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => {
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('pointermove', onMove)
      }
    }

    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true })
    store.lenis = lenis
    lenis.on('scroll', ({ scroll }) => (store.scrollY = scroll))
    let id
    const raf = (t) => {
      lenis.raf(t)
      id = requestAnimationFrame(raf)
    }
    id = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(id)
      lenis.destroy()
      store.lenis = null
      window.removeEventListener('pointermove', onMove)
    }
  }, [])
}
