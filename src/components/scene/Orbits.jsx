import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { alignProgress, easeInOutCubic, smoothstep, reducedMotion } from '../../lib/store'

// Five workstreams: each ring starts on its own tilt and settles into one plane as you scroll.
const RINGS = [
  { r: 2.05, tube: 0.018, tx: 1.0, tz: 0.3, speed: 0.36 },
  { r: 2.6, tube: 0.012, tx: -0.6, tz: 0.9, speed: -0.26, accent: true },
  { r: 3.15, tube: 0.02, tx: 0.4, tz: -1.1, speed: 0.2 },
  { r: 3.7, tube: 0.01, tx: -1.2, tz: 0.5, speed: -0.14 },
  { r: 4.25, tube: 0.014, tx: 0.75, tz: 1.25, speed: 0.1 },
]

function Ring({ cfg, index, segments }) {
  const pivot = useRef()
  const spin = useRef()
  const grow = useRef(0)

  useFrame((state, dt) => {
    const a = easeInOutCubic(smoothstep(0.32, 0.9, alignProgress()))
    const started = state.clock.elapsedTime > 0.3 + index * 0.16
    grow.current = Math.min(1, grow.current + dt * (reducedMotion ? 99 : 0.8) * (started ? 1 : 0))
    const g = 1 - Math.pow(1 - grow.current, 4)
    pivot.current.scale.setScalar(0.5 + 0.5 * g)
    pivot.current.rotation.x = Math.PI / 2 + cfg.tx * (1 - a)
    pivot.current.rotation.z = cfg.tz * (1 - a)
    if (!reducedMotion) spin.current.rotation.z += cfg.speed * dt * (1 - a * 0.6)
  })

  return (
    <group ref={pivot}>
      <group ref={spin} rotation={[0, 0, index * 1.4]}>
        <mesh>
          <torusGeometry args={[cfg.r, cfg.tube, 20, segments]} />
          <meshPhysicalMaterial color="#f2efe9" metalness={1} roughness={0.12} clearcoat={1} clearcoatRoughness={0.05} />
        </mesh>
        <mesh position={[cfg.r, 0, 0]}>
          <sphereGeometry args={[cfg.accent ? 0.14 : 0.1, 48, 48]} />
          {cfg.accent ? (
            <meshPhysicalMaterial color="#ff5b3a" metalness={0.2} roughness={0.25} clearcoat={1} emissive="#ff3b1a" emissiveIntensity={0.35} />
          ) : (
            <meshPhysicalMaterial color="#f2efe9" metalness={1} roughness={0.12} clearcoat={1} />
          )}
        </mesh>
      </group>
    </group>
  )
}

export default function Orbits({ segments = 300 }) {
  return RINGS.map((cfg, i) => <Ring key={i} cfg={cfg} index={i} segments={segments} />)
}
