// A tiny mutable store shared by the DOM and the 3D scene.
// It is read inside animation frames, so it is deliberately not React state.

export const store = {
  scrollY: 0,
  mouseX: -1,
  mouseY: -1,
  lenis: null,
  alignEl: null,
}

export const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const finePointer =
  typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches

export const clamp01 = (x) => Math.min(1, Math.max(0, x))

export const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a))
  return t * t * (3 - 2 * t)
}

export const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2)

// 0 at the top of the page, 1 when the "align" section has been scrolled through.
export function alignProgress() {
  const el = store.alignEl
  if (!el) return 0
  const end = el.offsetTop + el.offsetHeight - window.innerHeight
  return clamp01(store.scrollY / Math.max(1, end))
}

export function scrollToHash(hash) {
  const el = document.querySelector(hash)
  if (!el) return
  if (store.lenis) store.lenis.scrollTo(el, { duration: 1.6 })
  else el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
}
