import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import LiquidCore from './LiquidCore'
import Orbits from './Orbits'
import Dust from './Dust'
import { store, alignProgress, easeInOutCubic, smoothstep, reducedMotion } from '../../lib/store'

// A photo-studio environment built from light panels, so reflections look real
// without downloading an HDR file.
function Studio() {
  return (
    <Environment resolution={256} frames={1}>
      <color attach="background" args={['#4a4642']} />
      <Lightformer form="rect" intensity={6} position={[0, 13, 2]} scale={[14, 4, 1]} rotation-x={Math.PI / 2} />
      <Lightformer form="rect" intensity={1.6} color="#e8e2d8" position={[0, 2, 16]} scale={[30, 10, 1]} />
      <Lightformer form="ring" intensity={3} position={[0, 0, -14]} scale={10} />
      <Lightformer form="rect" intensity={2.5} position={[-12, 6, -6]} scale={[8, 12, 1]} rotation-y={Math.PI / 3} />
      <Lightformer form="rect" intensity={4} color="#fff4ea" position={[-13, 0, 4]} scale={[3, 14, 1]} rotation-y={Math.PI / 2} />
      <Lightformer form="rect" intensity={3} color="#dfe8ff" position={[13, 1, -2]} scale={[5, 10, 1]} rotation-y={-Math.PI / 2} />
      <Lightformer form="rect" intensity={4} color="#ff5b3a" position={[0, -4, -13]} scale={[18, 1.4, 1]} />
      <Lightformer form="circle" intensity={6} position={[6, -6, 10]} scale={2} />
    </Environment>
  )
}

// Moves the whole system and the camera from "scattered orbits" to "one plane" as you scroll.
function Rig({ children }) {
  const group = useRef()
  const smooth = useRef({ p: 0, x: 0, y: 0 })
  const { camera, size, scene } = useThree()

  useFrame((state, dt) => {
    const s = smooth.current
    s.p += (alignProgress() - s.p) * Math.min(1, dt * 6)
    const a = easeInOutCubic(smoothstep(0.32, 0.9, s.p))
    const tx = store.mouseX < 0 ? 0 : store.mouseX / size.width - 0.5
    const ty = store.mouseY < 0 ? 0 : store.mouseY / size.height - 0.5
    s.x += (tx - s.x) * Math.min(1, dt * 2)
    s.y += (ty - s.y) * Math.min(1, dt * 2)

    const aspect = size.width / size.height
    const dist = aspect < 1 ? 14 * Math.pow(1.05 / aspect, 0.8) : 14
    const offX = aspect > 1.2 ? Math.min(3.4, 2 * aspect + 0.1) : 0
    const offY = aspect < 1 ? 1.5 : 0.6
    const t = reducedMotion ? 0 : state.clock.elapsedTime
    if (scene.fog) {
      scene.fog.near = dist
      scene.fog.far = dist + 16
    }

    const g = group.current
    // On wide screens the system shares the hero with the stacked name, so it is smaller and sits right.
    g.scale.setScalar(aspect > 1.2 ? (aspect < 1.5 ? 0.6 : 0.72) + 0.18 * a : 1)
    g.rotation.y = t * 0.05 + s.x * 0.45 * (1 - a * 0.5)
    g.rotation.x = s.y * 0.22 * (1 - a)
    g.position.x = offX * (1 - 0.05 * a)
    g.position.y = offY * (1 - a) + (offX ? 0 : a * 0.8)

    camera.position.set(s.x * 0.8, 0.4 + a * 8.5 - s.y * 0.5, dist * (1 - a * 0.35))
    camera.lookAt(g.position.x * 0.3, g.position.y * 0.4, 0)
  })

  return <group ref={group}>{children}</group>
}

// Stops rendering once the scene is scrolled out of view.
function useSceneVisible() {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    let id
    const tick = () => {
      const el = store.alignEl
      const end = el ? el.offsetTop + el.offsetHeight : window.innerHeight * 3
      const v = store.scrollY < end - window.innerHeight * 0.85
      setVisible((prev) => (prev === v ? prev : v))
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [])
  return visible
}

export default function Scene() {
  const visible = useSceneVisible()
  const mobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches

  return (
    <Canvas
      className="gl"
      style={{ position: 'fixed', inset: 0, visibility: visible ? 'visible' : 'hidden' }}
      frameloop={visible ? 'always' : 'never'}
      dpr={[1, mobile ? 1.5 : 2]}
      camera={{ fov: 30, near: 0.1, far: 100, position: [0, 0.4, 14] }}
      gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}
      aria-hidden="true"
    >
      <color attach="background" args={['#0c0c0b']} />
      <fog attach="fog" args={['#0c0c0b', 14, 30]} />
      <Studio />
      <directionalLight position={[3, 6, 5]} intensity={2.4} />
      <pointLight position={[-3.5, -2.5, 2]} color="#ff5b3a" intensity={30} distance={18} decay={2} />
      <Rig>
        <LiquidCore detail={mobile ? 64 : 110} />
        <Orbits segments={mobile ? 160 : 300} />
      </Rig>
      <Dust count={mobile ? 300 : 700} />
    </Canvas>
  )
}
