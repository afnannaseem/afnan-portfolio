import { lazy, Suspense } from 'react'
import Header from './components/Header'
import Cursor from './components/Cursor'
import Hero from './components/Hero'
import Align from './components/Align'
import Marquee from './components/Marquee'
import About from './components/About'
import Work from './components/Work'
import Approach from './components/Approach'
import Path from './components/Path'
import Toolkit from './components/Toolkit'
import Contact from './components/Contact'
import { useSmoothScroll } from './lib/useSmoothScroll'

// The 3D scene loads as its own chunk so the text paints first.
const Scene = lazy(() => import('./components/scene/Scene'))

export default function App() {
  useSmoothScroll()
  return (
    <>
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Align />
        <Marquee />
        <About />
        <Work />
        <Approach />
        <Path />
        <Toolkit />
        <Contact />
      </main>
    </>
  )
}
